import { rebuildLeadIndex } from '../../server/leadSearchSync.ts';
import { AppDataSource, PrimaryDataSource, SecondaryDataSource, TertiaryDataSource } from '../../server/dataSource.ts';

try {
  await rebuildLeadIndex();
} catch (error) {
  console.error('Lead index rebuild failed.', error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  await Promise.allSettled([AppDataSource, PrimaryDataSource, SecondaryDataSource, TertiaryDataSource]
    .filter((source) => source.isInitialized).map((source) => source.destroy()));
}
