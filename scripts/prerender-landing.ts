import { readFile, writeFile } from 'node:fs/promises';
import { renderPublicLanding } from '../server/publicLanding.jsx';

const entry = new URL('../dist/index.html', import.meta.url);
// Vite generates a new entry tag and drops the source tag's blocking attribute.
const html = (await readFile(entry, 'utf8')).replace(
  /<script type="module"(?=[^>]*\bsrc=)/,
  '<script type="module" blocking="render"'
);
await writeFile(entry, renderPublicLanding(html));
