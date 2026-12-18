import { randomUUID } from 'node:crypto';
import { serializeJsonLd } from '@power-seo/core';
import { createHeadTags } from '@power-seo/meta';
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';
import { EMPTY_PAGE_SEO, PAGE_SEO_LIMITS } from '../src/data/publicSeo.js';

export type SeoSettings = {
  title: string;
  description: string;
  siteUrl: string;
  imageUrl: string;
  verification: string;
  indexable: boolean;
};

export type PageSeo = typeof EMPTY_PAGE_SEO;

export class InvalidSeoSettings extends Error {}

export function validatePageSeo(input: Partial<PageSeo> | null): PageSeo {
  const value: PageSeo = { ...EMPTY_PAGE_SEO };
  if (input?.indexable !== undefined) value.indexable = input.indexable;
  if (typeof value.indexable !== 'boolean') throw new InvalidSeoSettings('Choose an indexing setting.');
  for (const [field, limit] of Object.entries(PAGE_SEO_LIMITS)) {
    const key = field as keyof typeof PAGE_SEO_LIMITS;
    const fieldValue = input?.[key] ?? EMPTY_PAGE_SEO[key];
    if (typeof fieldValue !== 'string' || fieldValue.trim().length > limit) {
      throw new InvalidSeoSettings(`Check the ${field} field (maximum ${limit} characters).`);
    }
    value[key] = fieldValue.trim();
  }
  if (value.imageUrl) value.imageUrl = httpUrl(value.imageUrl, false);
  return value;
}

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

export async function readBlogIndexSeo(): Promise<PageSeo> {
  try {
    return validatePageSeo(JSON.parse(await readFile(settingsFile() + '.blog-index', 'utf8')));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
    return { ...EMPTY_PAGE_SEO };
  }
}

export async function writeBlogIndexSeo(input: Partial<PageSeo>) {
  const settings = validatePageSeo(input);
  await writeSeoFile(settingsFile() + '.blog-index', settings);
  return settings;
}

async function writeSeoFile(file: string, settings: SeoSettings | PageSeo) {
  await mkdir(path.dirname(file), { recursive: true });
  const temporary = `${file}.${randomUUID()}.tmp`;
  try {
    await writeFile(temporary, JSON.stringify(settings), { flag: 'wx', mode: 0o600 });
    await rename(temporary, file);
  } finally {
    await rm(temporary, { force: true });
  }
}

export async function writeSeoSettings(input: Partial<SeoSettings>) {
  const settings = validateSettings(input);
  await writeSeoFile(settingsFile(), settings);
  lastPublished = settings;
  return settings;
}

function escapeMarkup(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

export function renderSeoHead(
  template: string,
  settings: SeoSettings,
  indexable: boolean,
  article?: { publishedAt: Date | string }
) {
  const { siteUrl, imageUrl, verification, title, description } = settings;
  const homepage = new URL('/', siteUrl).href;
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': homepage + '#organization', name: 'LeadsArrow', url: homepage },
      { '@type': 'WebSite', name: 'LeadsArrow', url: homepage, publisher: { '@id': homepage + '#organization' } },
      ...(article ? [{
        '@type': 'BlogPosting', headline: title, description, url: siteUrl,
        datePublished: article.publishedAt, publisher: { '@id': homepage + '#organization' },
        ...(imageUrl ? { image: imageUrl } : {})
      }] : [])
    ]
  };
  const metadata = createHeadTags({
    title,
    description,
    canonical: siteUrl,
    robots: { index: indexable, follow: true },
    openGraph: {
      type: article ? 'article' : 'website',
      siteName: 'LeadsArrow',
      url: siteUrl,
      title,
      description,
      images: imageUrl ? [{ url: imageUrl }] : undefined
    },
    twitter: {
      cardType: imageUrl ? 'summary_large_image' : 'summary',
      title,
      description,
      image: imageUrl || undefined
    },
    additionalMetaTags: verification ? [{ name: 'google-site-verification', content: verification }] : undefined
  });
  const structuredData = `<script type="application/ld+json">${serializeJsonLd(graph)}</script>`;
  return template.replace(/<!-- seo:start -->[\s\S]*?<!-- seo:end -->/, () => `${metadata}\n    ${structuredData}`);
}

export function renderSitemap(urls: string[]) {
  const entries = urls.map((url) => `<url><loc>${escapeMarkup(url)}</loc></url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}
