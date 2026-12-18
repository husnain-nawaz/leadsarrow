import { QueryFailedError } from 'typeorm';
import { PAGE_CONTENT_FIELDS, PUBLIC_SITE_PAGES, defaultPageContent } from '../src/data/sitePages.js';
import { isText, validateBlocks } from './blogContent.ts';
import { AppDataSource, getDataSource } from './dataSource.ts';

export type SitePageId = keyof typeof PUBLIC_SITE_PAGES;
export type PageContent = NonNullable<ReturnType<typeof validatePageContent>>;

export function isSitePageId(value: string): value is SitePageId {
  return Object.hasOwn(PUBLIC_SITE_PAGES, value);
}

export function validatePageContent(id: SitePageId, input: unknown) {
  if (!input || typeof input !== 'object' || !('root' in input) || !('content' in input)) return null;
  const root = input.root;
  if (!root || typeof root !== 'object' || !('props' in root) || !root.props || typeof root.props !== 'object') return null;
  const submitted = root.props as Record<string, unknown>;
  const props: Record<string, string> = {};
  for (const [key, field] of Object.entries(PAGE_CONTENT_FIELDS[id])) {
    const value = submitted[key];
    if (!isText(value, field.maxLength) || (key === 'title' && !value.trim())) return null;
    props[key] = value.trim();
  }
  const content = validateBlocks(input.content);
  return content && { root: { props }, content };
}

function parseContent(value: string | PageContent): PageContent {
  return typeof value === 'string' ? JSON.parse(value) : value;
}

export async function getPageDraft(id: SitePageId) {
  const db = await getDataSource();
  const [row] = await db.query(
    'SELECT draft_data AS data, revision, published_at AS publishedAt FROM public_page_content WHERE id = ?', [id]
  );
  return {
    ...PUBLIC_SITE_PAGES[id],
    data: row ? parseContent(row.data) : defaultPageContent(id),
    revision: row?.revision ?? 0,
    publishedAt: row?.publishedAt ?? null
  };
}

export async function savePageDraft(id: SitePageId, data: NonNullable<ReturnType<typeof validatePageContent>>, revision: number, publish: boolean) {
  const db = await getDataSource();
  const encoded = JSON.stringify(data);
  if (revision === 0) {
    try {
      await db.query(`
        INSERT INTO public_page_content (id, draft_data, published_data, revision, published_at)
        VALUES (?, ?, ?, 1, ${publish ? 'CURRENT_TIMESTAMP' : 'NULL'})
      `, [id, encoded, publish ? encoded : null]);
      return 1;
    } catch (error) {
      if (error instanceof QueryFailedError && (error.driverError as { code?: string }).code === 'ER_DUP_ENTRY') return null;
      throw error;
    }
  }
  const result = await db.query(`
    UPDATE public_page_content SET draft_data = ?, revision = revision + 1
      ${publish ? ', published_data = ?, published_at = CURRENT_TIMESTAMP' : ''}
    WHERE id = ? AND revision = ?
  `, publish ? [encoded, encoded, id, revision] : [encoded, id, revision]);
  return result.affectedRows ? revision + 1 : null;
}

export async function readPublishedPageContent(id: SitePageId): Promise<PageContent | null> {
  if (!AppDataSource.isInitialized) return null;
  try {
    const db = await getDataSource();
    const [row] = await db.query(
      'SELECT published_data AS data FROM public_page_content WHERE id = ? AND published_at IS NOT NULL', [id]
    );
    return row?.data ? parseContent(row.data) : null;
  } catch (error) {
    console.warn('[Public page layout]', id, (error as { code?: string })?.code ?? 'Unavailable');
    return null;
  }
}
