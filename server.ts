import 'reflect-metadata';
import { fileURLToPath } from 'node:url';
import { createApp } from './server/app.ts';
import { initDatabaseSchema } from './server/dataSource.ts';
import { runGlobalDailyCreditReplenishmentSweep } from './server/auth.ts';
import { startLeadIndexSync } from './server/leadSearchSync.ts';
import { getSessionSigningKey } from './server/sessionSigningKey.ts';

async function startServer() {
  const PORT = Number(process.env.PORT) || 3000;

  // Initialize the MySQL schema and daily credits job.
  try {
    await initDatabaseSchema();
    void getSessionSigningKey().catch((error) => {
      console.error('[Session startup]', error?.code ?? 'Signing key unavailable');
    });
    startLeadIndexSync();
    await runGlobalDailyCreditReplenishmentSweep();
    // Schedule sweep every 15 minutes (900,000 ms)
    setInterval(() => {
      runGlobalDailyCreditReplenishmentSweep().catch((e: any) => console.error('[Daily Credit Sweep Error]:', e.message));
    }, 15 * 60 * 1000);
    console.log('MySQL schema initialized and daily credit replenishment job active.');
  } catch (err: any) {
    console.error('Failed to initialize MySQL:', err.message);
  }

  const app = await createApp(fileURLToPath(new URL('.', import.meta.url)));

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`LeadsArrow B2B Intelligence Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
