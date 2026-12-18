import { createHash, randomBytes } from 'node:crypto';
import { getDataSource } from './dataSource.ts';

const configuredKey = process.env.JWT_SECRET;
const retiredKeyHash = '609457a6433fd478b921c7f20fe3c3b970eed8f3eccf5ac336ef5cf7f7330606';
const environmentKey = configuredKey && configuredKey !== 'your_jwt_secret_key_here' &&
  createHash('sha256').update(configuredKey).digest('hex') !== retiredKeyHash ? configuredKey : undefined;

let storedKey: Promise<Buffer> | undefined;

async function readOrCreateSigningKey() {
  const db = await getDataSource();
  await db.query(`
    CREATE TABLE IF NOT EXISTS auth_signing_keys (
      id TINYINT UNSIGNED NOT NULL PRIMARY KEY,
      signing_key BINARY(32) NOT NULL
    ) ENGINE=InnoDB
  `);
  const selectKey = 'SELECT signing_key FROM auth_signing_keys WHERE id = 1';
  let [entry] = await db.query(selectKey);
  if (!entry) {
    // Multiple app instances can initialize at once. The first insert is the source of truth.
    await db.query(`
      INSERT INTO auth_signing_keys (id, signing_key) VALUES (1, ?)
      ON DUPLICATE KEY UPDATE id = id
    `, [randomBytes(32)]);
    [entry] = await db.query(selectKey);
  }
  const key: unknown = entry?.signing_key;
  if (!Buffer.isBuffer(key) || key.length !== 32) throw new Error('Signing key could not be loaded.');
  return key;
}

export async function getSessionSigningKey() {
  if (environmentKey) return environmentKey;
  storedKey ??= readOrCreateSigningKey().catch((error) => {
    storedKey = undefined;
    throw error;
  });
  return storedKey;
}
