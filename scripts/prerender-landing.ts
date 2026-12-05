import { readFile, writeFile } from 'node:fs/promises';
import { renderPublicLanding } from '../server/publicLanding.jsx';

const entry = new URL('../dist/index.html', import.meta.url);
await writeFile(entry, renderPublicLanding(await readFile(entry, 'utf8')));
