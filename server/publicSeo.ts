import { BLOG_SLUG_MAX_LENGTH, BLOG_SLUG_PATTERN, blogWebUrl } from '../src/data/blog.js';
import { EMPTY_PAGE_SEO } from '../src/data/publicSeo.js';
import { AppDataSource, getDataSource } from './dataSource.ts';
import {
  InvalidSeoSettings, readBlogIndexSeo, readPublicSeoSettings, readSeoSettings,
  validatePageSeo, writeBlogIndexSeo, writeSeoSettings, type PageSeo, type SeoSettings
} from './seo.ts';

const HOME = { id: 'home', label: 'Homepage', path: '/' };
const BLOG = { id: 'blog', label: 'Blog index', path: '/blog' };
const BLOG_DEFAULTS = {
  title: 'LeadsArrow Blog',
  description: 'Articles on B2B prospecting, lead research, and sales workflows.',
  imageUrl: ''
};
const POST_KEY = /^post:([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/;
const PUBLISHED = 'published_at IS NOT NULL AND published_data IS NOT NULL AND deleted_at IS NULL';
const POST_COLUMNS = "id, slug, revision, published_at AS publishedAt, JSON_EXTRACT(published_data, '$.root.props') AS properties";

type BlogProperties = { title?: string; excerpt?: string; featuredImage?: string; seo?: Partial<PageSeo> };
type PublishedPostRow = {
  id: string;
  slug: string;
  revision: number;
  publishedAt: Date | string;
  properties: BlogProperties | string | null;
};

export class PublicSeoPageNotFound extends Error {}
export class PublicSeoConflict extends Error {}

function validPublicSlug(slug: string) {
  return slug.length <= BLOG_SLUG_MAX_LENGTH && BLOG_SLUG_PATTERN.test(slug);
}

function postPath(slug: string) {
  return `/blog/${slug}`;
}

function properties(post: PublishedPostRow): BlogProperties {
  return (typeof post.properties === 'string' ? JSON.parse(post.properties) : post.properties) ?? {};
}

function postDefaults(props: BlogProperties) {
  return {
    title: props.title || 'LeadsArrow Blog',
    description: props.excerpt || '',
    imageUrl: blogWebUrl(props.featuredImage) || ''
  };
}

function postEditorSettings(post: PublishedPostRow, home: SeoSettings) {
  const props = properties(post);
  let seo: PageSeo;
  try {
    seo = validatePageSeo(props.seo ?? null);
  } catch {
    seo = { ...EMPTY_PAGE_SEO, indexable: false };
  }
  return {
    ...seo,
    siteUrl: new URL(postPath(post.slug), home.siteUrl).href,
    verification: '',
    fallback: postDefaults(props),
    revision: post.revision
  };
}

function effectiveSettings(editor: SeoSettings & { fallback?: typeof BLOG_DEFAULTS }): SeoSettings {
  const { fallback, title, description, imageUrl, siteUrl, verification, indexable } = editor;
  return {
    title: title || fallback?.title || '',
    description: description || fallback?.description || '',
    imageUrl: imageUrl || fallback?.imageUrl || '',
    siteUrl, verification, indexable
  };
}

async function blogIndexEditorSettings(home: SeoSettings) {
  return {
    ...await readBlogIndexSeo(),
    siteUrl: new URL(BLOG.path, home.siteUrl).href,
    verification: '',
    fallback: BLOG_DEFAULTS
  };
}

async function findPublishedPost(key: 'id' | 'slug', value: string) {
  if (!AppDataSource.isInitialized) return undefined;
  const db = await getDataSource();
  const [post] = await db.query<PublishedPostRow[]>(
    `SELECT ${POST_COLUMNS} FROM blog_posts WHERE ${PUBLISHED} AND ${key} = ?`, [value]
  );
  return post && validPublicSlug(post.slug) ? post : undefined;
}

async function listPublishedPosts(): Promise<PublishedPostRow[]> {
  if (!AppDataSource.isInitialized) return [];
  const db = await getDataSource();
  const posts = await db.query<PublishedPostRow[]>(
    `SELECT ${POST_COLUMNS} FROM blog_posts WHERE ${PUBLISHED} ORDER BY published_at DESC, slug`
  );
  return posts.filter((post) => validPublicSlug(post.slug));
}

export async function listSeoPages() {
  const posts = await listPublishedPosts();
  return [
    HOME, BLOG,
    ...posts.map((post) => ({ id: `post:${post.id}`, label: postDefaults(properties(post)).title, path: postPath(post.slug) }))
  ];
}

function readPageKey(value: unknown) {
  if (value === undefined || value === HOME.id) return { type: 'home' } as const;
  if (value === BLOG.id) return { type: 'blog' } as const;
  const match = typeof value === 'string' ? POST_KEY.exec(value) : null;
  if (match) return { type: 'post', id: match[1] } as const;
  throw new InvalidSeoSettings('Select a public page from the SEO page list.');
}

export async function readSeoPage(value: unknown) {
  const page = readPageKey(value);
  if (page.type === 'home') return readSeoSettings();

  const home = await readPublicSeoSettings();
  if (page.type === 'blog') return blogIndexEditorSettings(home);
  const post = await findPublishedPost('id', page.id);
  if (!post) throw new PublicSeoPageNotFound('Select a published blog post.');
  return postEditorSettings(post, home);
}

export async function writeSeoPage(value: unknown, input: Partial<SeoSettings> & { revision?: number }) {
  const page = readPageKey(value);
  if (page.type === 'home') return writeSeoSettings(input);
  const home = await readPublicSeoSettings();
  const seo = validatePageSeo(input);
  if (page.type === 'blog') {
    await writeBlogIndexSeo(seo);
    return blogIndexEditorSettings(home);
  }

  const post = await findPublishedPost('id', page.id);
  if (!post) throw new PublicSeoPageNotFound('Select a published blog post.');
  if (input.revision !== post.revision) throw new PublicSeoConflict('This post changed. Reload its SEO settings before publishing.');
  const db = await getDataSource();
  const encoded = JSON.stringify(seo);
  // Publish SEO metadata to both snapshots while keeping each version's content intact.
  const result = await db.query(`
    UPDATE blog_posts
       SET published_data = JSON_SET(published_data, '$.root.props.seo', JSON_EXTRACT(?, '$')),
           draft_data = JSON_SET(draft_data, '$.root.props.seo', JSON_EXTRACT(?, '$')),
           revision = revision + 1, updated_at = CURRENT_TIMESTAMP
     WHERE id = ? AND revision = ? AND ${PUBLISHED}
  `, [encoded, encoded, post.id, post.revision]);
  if (!result.affectedRows) throw new PublicSeoConflict('This post changed. Reload its SEO settings before publishing.');
  return postEditorSettings({ ...post, properties: { ...properties(post), seo }, revision: post.revision + 1 }, home);
}

export async function readPublicBlogIndexSeo(home: SeoSettings) {
  try {
    return effectiveSettings(await blogIndexEditorSettings(home));
  } catch {
    return effectiveSettings({
      ...EMPTY_PAGE_SEO, indexable: false, fallback: BLOG_DEFAULTS,
      siteUrl: new URL(BLOG.path, home.siteUrl).href, verification: ''
    });
  }
}

export async function readPublicPostSeo(slug: string, home: SeoSettings) {
  if (!validPublicSlug(slug)) return null;
  const post = await findPublishedPost('slug', slug);
  return post ? { settings: effectiveSettings(postEditorSettings(post, home)), publishedAt: post.publishedAt } : null;
}

export async function listIndexableUrls(home: SeoSettings) {
  const blog = await readPublicBlogIndexSeo(home);
  const urls = [home, blog].filter((page) => page.indexable).map((page) => page.siteUrl);
  try {
    const posts = await listPublishedPosts();
    urls.push(...posts.map((post) => postEditorSettings(post, home)).filter((page) => page.indexable).map((page) => page.siteUrl));
  } catch (error) {
    console.warn('[SEO] Published post URLs unavailable:', error instanceof Error ? error.message : error);
  }
  return urls;
}
