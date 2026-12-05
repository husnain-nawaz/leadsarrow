import { randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';

export type SeoSettings = {
  title: string;
  description: string;
  siteUrl: string;
  imageUrl: string;
  verification: string;
  indexable: boolean;
};

export class InvalidSeoSettings extends Error {}

function httpUrl(value: string, homepage: boolean) {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new InvalidSeoSettings('Enter a complete URL starting with https:// or http://.');
  }
  if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || url.hash) {
    throw new InvalidSeoSettings('Use an HTTP or HTTPS URL without credentials or a fragment.');
  }
  if (homepage && (url.pathname !== '/' || url.search)) {
    throw new InvalidSeoSettings('The canonical homepage must be the root URL of your website.');
  }
  return url.href;
}

export function validateSettings(input: Partial<SeoSettings> | null): SeoSettings {
  function field(key: Exclude<keyof SeoSettings, 'indexable'>, max: number, required = false) {
    const value = input?.[key];
    if (typeof value !== 'string' || value.trim().length > max || (required && !value.trim())) {
      throw new InvalidSeoSettings(`Check the ${key} field (maximum ${max} characters).`);
    }
    return value.trim();
  }
  const image = field('imageUrl', 2048);
  const verification = field('verification', 256);
  if (verification && !/^[\w-]+$/.test(verification)) {
    throw new InvalidSeoSettings('Paste only the verification code from the Google HTML tag.');
  }
  if (typeof input?.indexable !== 'boolean') throw new InvalidSeoSettings('Choose an indexing setting.');
  return {
    title: field('title', 150, true),
    description: field('description', 500, true),
    siteUrl: httpUrl(field('siteUrl', 2048, true), true),
    imageUrl: image ? httpUrl(image, false) : '',
    verification,
    indexable: input.indexable
  };
}

// Keep published settings outside the release directory across builds and restarts.
function settingsFile() {
  return process.env.SEO_SETTINGS_FILE || path.join(homedir(), '.leadsarrow', 'seo.json');
}

function defaultSeoSettings(): SeoSettings {
  let siteUrl = 'https://aliceblue-kudu-967560.hostingersite.com/';
  if (process.env.APP_URL) {
    try {
      siteUrl = new URL(httpUrl(process.env.APP_URL.trim(), false)).origin + '/';
    } catch {
      // An invalid hosting environment value must not prevent serving the site.
    }
  }
  return {
    title: 'LeadsArrow | B2B Lead Finder & Company Database',
    description: 'Find B2B decision makers by industry, location and buying intent. Discover verified business contacts and organize prospect lists with LeadsArrow.',
    siteUrl, imageUrl: '', verification: '', indexable: true
  };
}

export async function readSeoSettings(): Promise<SeoSettings> {
  try {
    return validateSettings(JSON.parse(await readFile(settingsFile(), 'utf8')));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
    return defaultSeoSettings();
  }
}

let lastPublished: SeoSettings | undefined;
let reportedReadFailure = false;

export async function readPublicSeoSettings(): Promise<SeoSettings> {
  try {
    lastPublished = await readSeoSettings();
    reportedReadFailure = false;
    return lastPublished;
  } catch {
    if (!reportedReadFailure) console.warn('Unable to read published SEO settings; serving fallback metadata.');
    reportedReadFailure = true;
    return lastPublished ?? { ...defaultSeoSettings(), indexable: false };
  }
}

export async function writeSeoSettings(input: Partial<SeoSettings>) {
  const settings = validateSettings(input);
  const file = settingsFile();
  await mkdir(path.dirname(file), { recursive: true });
  const temporary = `${file}.${randomUUID()}.tmp`;
  try {
    await writeFile(temporary, JSON.stringify(settings), { flag: 'wx', mode: 0o600 });
    await rename(temporary, file);
    lastPublished = settings;
  } finally {
    await rm(temporary, { force: true });
  }
  return settings;
}

function escapeMarkup(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

export function renderSeoHead(template: string, settings: SeoSettings, indexable: boolean) {
  const { siteUrl, imageUrl, verification } = settings;
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': siteUrl + '#organization', name: 'LeadsArrow', url: siteUrl },
      { '@type': 'WebSite', name: 'LeadsArrow', url: siteUrl, publisher: { '@id': siteUrl + '#organization' } }
    ]
  };
  const title = escapeMarkup(settings.title);
  const description = escapeMarkup(settings.description);
  const url = escapeMarkup(siteUrl);
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<link rel="canonical" href="${url}">`,
    `<meta name="robots" content="${indexable ? 'index, follow' : 'noindex, follow'}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="LeadsArrow">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta name="twitter:card" content="${imageUrl ? 'summary_large_image' : 'summary'}">`,
    `<meta name="twitter:title" content="${title}">`,
    `<meta name="twitter:description" content="${description}">`,
    imageUrl && `<meta property="og:image" content="${escapeMarkup(imageUrl)}">`,
    imageUrl && `<meta name="twitter:image" content="${escapeMarkup(imageUrl)}">`,
    verification && `<meta name="google-site-verification" content="${escapeMarkup(verification)}">`,
    `<script type="application/ld+json">${JSON.stringify(graph).replaceAll('<', '\\u003c')}</script>`
  ];
  return template.replace(/<!-- seo:start -->[\s\S]*?<!-- seo:end -->/, () => tags.filter(Boolean).join('\n    '));
}

export function renderSitemap(settings: SeoSettings) {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${escapeMarkup(settings.siteUrl)}</loc></url></urlset>\n`;
}
