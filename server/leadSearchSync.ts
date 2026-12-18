import { createHash, randomUUID } from 'node:crypto';
import type { EntityManager } from 'typeorm';
import { getDataSource } from './dataSource.ts';
import {
  createLeadCollection, indexSelect, leadSearchAlias, leadSearchConfigured, makeTypesenseClient,
  searchDocumentId, toSearchDocument
} from './leadSearch.ts';
import { getSearchShard, shardsToIndex } from './leadSearchSources.ts';

const IMPORT_SIZE = 1000;

export async function queueLeadIndexChanges(manager: EntityManager, ids: string[]) {
  if (!leadSearchConfigured() || !ids.length || !shardsToIndex().includes(4)) return;
  const revision = randomUUID();
  const values = ids.map(() => '(?, ?)').join(', ');
  await manager.query(
    `INSERT INTO lead_search_changes (lead_id, revision) VALUES ${values}
     ON DUPLICATE KEY UPDATE revision = ?, queued_at = CURRENT_TIMESTAMP(6)`,
    [...ids.flatMap((id) => [id, revision]), revision]
  );
}

async function withIndexLock(run: (verifyLock: () => Promise<void>) => Promise<void>) {
  const db = await getDataSource();
  const runner = db.createQueryRunner();
  const key = 'lead_search_' + createHash('sha256').update(leadSearchAlias()).digest('hex').slice(0, 32);
  try {
    await runner.connect();
    const [row] = await runner.query('SELECT GET_LOCK(?, 0) AS acquired', [key]);
    if (Number(row.acquired) !== 1) return false;
    try {
      await run(async () => {
        const [owner] = await runner.query('SELECT IS_USED_LOCK(?) = CONNECTION_ID() AS held', [key]);
        if (Number(owner.held) !== 1) throw new Error('The lead index lock was lost.');
      });
      return true;
    } finally {
      await runner.query('SELECT RELEASE_LOCK(?)', [key]);
    }
  } finally {
    await runner.release();
  }
}

type IndexDocument = ReturnType<typeof toSearchDocument>;

export async function rebuildLeadIndex() {
  const apiKey = process.env.TYPESENSE_INDEX_API_KEY;
  if (!apiKey) throw new Error('Set TYPESENSE_INDEX_API_KEY before indexing.');
  const client = makeTypesenseClient(apiKey, 120);
  const alias = leadSearchAlias();
  const locked = await withIndexLock(async (verifyLock) => {
    const shards = await Promise.all(shardsToIndex().map(async (shard) => ({
      shard, source: await getSearchShard(shard)
    })));
    const name = `${alias}_${Date.now()}`;
    await client.collections().create(createLeadCollection(name));
    const collection = client.collections<IndexDocument>(name);
    let total = 0;
    for (const { shard, source } of shards) {
      let lastId = '';
      let imported = 0;
      while (true) {
        const rows: Record<string, unknown>[] = await source.query(
          `SELECT ${indexSelect} FROM leads WHERE id > ? ORDER BY id LIMIT ?`, [lastId, IMPORT_SIZE]
        );
        if (!rows.length) break;
        await collection.documents().import(rows.map((row) => toSearchDocument(row, shard)), { action: 'upsert' });
        lastId = String(rows[rows.length - 1].id);
        imported += rows.length;
        if (imported % 20_000 === 0) await verifyLock();
        if (imported % 100_000 === 0) console.log(`Indexed ${imported} leads from shard ${shard}.`);
      }
      total += imported;
      console.log(`Indexed shard ${shard}: ${imported} rows.`);
    }
    if (!total) throw new Error('No leads found. Existing search alias was preserved.');
    const { num_documents: documents } = await collection.retrieve();
    if (!documents || documents > total) throw new Error('Unexpected Typesense index size.');
    await verifyLock();
    await client.aliases().upsert(alias, { collection_name: name });
    console.log(`Published ${name} to ${alias} with ${documents} unique leads.`);
  });
  if (!locked) throw new Error('Another lead index operation is running. Retry once it finishes.');
}

export async function syncLeadIndexChanges() {
  const apiKey = process.env.TYPESENSE_INDEX_API_KEY;
  if (!leadSearchConfigured() || !apiKey || !shardsToIndex().includes(4)) return;
  const db = await getDataSource();
  const collection = makeTypesenseClient(apiKey, 20).collections<IndexDocument>(leadSearchAlias());
  await withIndexLock(async () => {
    for (let batch = 0; batch < 4; batch++) {
      const changes: { lead_id: string; revision: string }[] = await db.query(
        'SELECT lead_id, revision FROM lead_search_changes ORDER BY queued_at, lead_id LIMIT 250'
      );
      if (!changes.length) return;
      const ids = changes.map((item) => item.lead_id);
      const groups = await Promise.all(shardsToIndex().map(async (shard) => {
        const source = await getSearchShard(shard);
        const rows: Record<string, unknown>[] = await source.query(
          `SELECT ${indexSelect} FROM leads WHERE id IN (?)`, [ids]
        );
        return rows.map((row) => toSearchDocument(row, shard));
      }));
      const indexed = new Map(groups.flat().map((document) => [document.leadId, document]));
      const upserts = [...indexed.values()];
      if (upserts.length) await collection.documents().import(upserts, { action: 'upsert' });
      const removed = ids.filter((id) => !indexed.has(id)).map(searchDocumentId);
      if (removed.length) await collection.documents().delete({ filter_by: 'id:=[' + removed.join(',') + ']' });
      // A concurrent write replaces the revision and stays queued for the next pass.
      const tuples = changes.map(() => '(?, ?)').join(', ');
      await db.query(
        `DELETE FROM lead_search_changes WHERE (lead_id, revision) IN (${tuples})`,
        changes.flatMap(({ lead_id, revision }) => [lead_id, revision])
      );
    }
  });
}

export function startLeadIndexSync() {
  if (!leadSearchConfigured() || !process.env.TYPESENSE_INDEX_API_KEY) return;
  let running = false;
  const run = async () => {
    if (running) return;
    running = true;
    try {
      await syncLeadIndexChanges();
    } catch (error) {
      const status = (error as { httpStatus?: number })?.httpStatus;
      console.warn('Typesense lead index sync could not complete. Pending changes will retry.', status ?? '');
    } finally {
      running = false;
    }
  };
  void run();
  setInterval(run, 15_000);
}
