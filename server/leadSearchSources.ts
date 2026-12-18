import { getDataSource, getPrimaryDataSource, getSecondaryDataSource, getTertiaryDataSource } from './dataSource.ts';
import type { LeadShard } from './leadSearch.ts';

const sources = {
  1: getPrimaryDataSource,
  2: getSecondaryDataSource,
  3: getTertiaryDataSource,
  4: getDataSource
};

export async function getSearchShard(shard: LeadShard) {
  if (!Object.hasOwn(sources, shard)) throw new Error('Unknown lead search shard.');
  const source = await sources[shard]();
  if (!source) throw new Error(`Lead search shard ${shard} is unavailable.`);
  return source;
}

export function shardsToIndex(): LeadShard[] {
  const raw = (process.env.TYPESENSE_LEAD_SHARDS || '1,2,3,4').split(',').map((item) => item.trim());
  if (raw.some((item) => !['1', '2', '3', '4'].includes(item))) throw new Error('Invalid TYPESENSE_LEAD_SHARDS.');
  // Import lower priority records first so duplicate IDs keep the Lead Finder shard priority.
  return ([4, 1, 3, 2] as const).filter((shard) => raw.includes(String(shard)));
}
