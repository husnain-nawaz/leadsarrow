import { randomUUID } from 'node:crypto';
import { Router, type Request, type Response } from 'express';
import { QueryFailedError } from 'typeorm';
import { requireSuperAdminMiddleware } from '../auth.ts';
import { getDataSource } from '../dataSource.ts';

export const adminBlogRouter = Router();
export const publicBlogRouter = Router();

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const blockFields = new Map(Object.entries({
  Heading: { text: 300 },
  Paragraph: { text: 12000 },
  Image: { url: 2048, alt: 300, caption: 500 },
  Quote: { text: 3000, attribution: 300 },
  Link: { url: 2048, label: 160 }
}));

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isText(value: unknown, maxLength: number): value is string {
  return typeof value === 'string' && value.length <= maxLength;
}

function isWebUrl(value: string) {
  if (!value) return true;
  try {
    const { protocol } = new URL(value);
    return protocol === 'https:' || protocol === 'http:';
  } catch {
    return false;
  }
}

function validatePostData(value: unknown) {
  if (!isRecord(value) || !isRecord(value.root) || !isRecord(value.root.props)) return null;
  const { title, excerpt } = value.root.props;
  if (!isText(title, 160) || !title.trim() || !isText(excerpt, 320)) return null;
  if (!Array.isArray(value.content) || value.content.length > 100) return null;

  const content = [];
  const ids = new Set<string>();
  for (const block of value.content) {
    if (!isRecord(block) || typeof block.type !== 'string' || !isRecord(block.props)) return null;
    const fields = blockFields.get(block.type);
    const { id } = block.props;
    if (!fields || !isText(id, 128) || !/^[a-zA-Z0-9_-]+$/.test(id) || ids.has(id)) return null;
    const props: Record<string, string> = { id };
    for (const [field, maxLength] of Object.entries(fields)) {
      const text = block.props[field];
      if (!isText(text, maxLength) || (field === 'url' && !isWebUrl(text))) return null;
      props[field] = text;
    }
    ids.add(id);
    content.push({ type: block.type, props });
  }

  return { root: { props: { title: title.trim(), excerpt: excerpt.trim() } }, content };
}

function parsePostData(value: unknown) {
  return typeof value === 'string' ? JSON.parse(value) : value;
}

function blogHandler(handler: (req: Request, res: Response) => Promise<void>) {
  return async (req: Request, res: Response) => {
    try {
      await handler(req, res);
    } catch (error) {
      console.error('[Blog]', error instanceof Error ? error.message : error);
      res.status(500).json({ error: 'The blog request could not be completed. Please try again.' });
    }
  };
}

adminBlogRouter.use(requireSuperAdminMiddleware, (req: Request & { user?: { isDeactivated?: boolean } }, res, next) => {
  if (req.user?.isDeactivated) {
    res.status(403).json({ error: 'Account is deactivated.', isDeactivated: true });
    return;
  }
  next();
});

adminBlogRouter.get('/', blogHandler(async (_req, res) => {
  const db = await getDataSource();
  const posts = await db.query(`
    SELECT id, slug, JSON_UNQUOTE(JSON_EXTRACT(draft_data, '$.root.props.title')) AS title,
           published_at AS publishedAt, updated_at AS updatedAt
    FROM blog_posts ORDER BY updated_at DESC, id
  `);
  res.json({ posts });
}));

adminBlogRouter.post('/', blogHandler(async (req, res) => {
  const { title, slug } = req.body ?? {};
  if (!isText(title, 160) || !title.trim() || !isText(slug, 120) || !SLUG_PATTERN.test(slug)) {
    res.status(400).json({ error: 'Enter a title and a slug using lowercase letters, numbers, and single hyphens.' });
    return;
  }

  const id = randomUUID();
  const data = { root: { props: { title: title.trim(), excerpt: '' } }, content: [] };
  const db = await getDataSource();
  try {
    await db.query('INSERT INTO blog_posts (id, slug, draft_data) VALUES (?, ?, ?)', [id, slug, JSON.stringify(data)]);
  } catch (error) {
    if (error instanceof QueryFailedError && 'code' in error.driverError && error.driverError.code === 'ER_DUP_ENTRY') {
      res.status(409).json({ error: 'That slug is already in use.' });
      return;
    }
    throw error;
  }
  res.status(201).json({ post: { id, slug, revision: 1, data } });
}));

adminBlogRouter.get('/:id', blogHandler(async (req, res) => {
  const db = await getDataSource();
  const [post] = await db.query(
    'SELECT id, slug, revision, draft_data AS data FROM blog_posts WHERE id = ?', [req.params.id]
  );
  if (!post) {
    res.status(404).json({ error: 'Blog post not found.' });
    return;
  }
  res.json({ post: { ...post, data: parsePostData(post.data) } });
}));

adminBlogRouter.put('/:id', blogHandler(async (req, res) => {
  const { revision, publish, data: input } = req.body ?? {};
  const data = validatePostData(input);
  if (!data || !Number.isSafeInteger(revision) || revision < 1 || typeof publish !== 'boolean') {
    res.status(400).json({ error: 'Check the post title, summary, block text, and any image or link URLs.' });
    return;
  }
  if (publish && !data.content.length) {
    res.status(400).json({ error: 'Add a content block before publishing.' });
    return;
  }

  const draft = JSON.stringify(data);
  const db = await getDataSource();
  const result = await db.query(`
    UPDATE blog_posts SET draft_data = ?, revision = revision + 1, updated_at = CURRENT_TIMESTAMP
      ${publish ? ', published_data = ?, published_at = COALESCE(published_at, CURRENT_TIMESTAMP)' : ''}
    WHERE id = ? AND revision = ?
  `, publish ? [draft, draft, req.params.id, revision] : [draft, req.params.id, revision]);
  if (!result.affectedRows) {
    res.status(409).json({ error: 'This post changed in another session. Copy your unsaved edits and reopen the post to load its latest version.' });
    return;
  }
  res.json({ revision: revision + 1 });
}));

publicBlogRouter.get('/', blogHandler(async (_req, res) => {
  const db = await getDataSource();
  const posts = await db.query(`
    SELECT slug, JSON_UNQUOTE(JSON_EXTRACT(published_data, '$.root.props.title')) AS title,
           JSON_UNQUOTE(JSON_EXTRACT(published_data, '$.root.props.excerpt')) AS excerpt,
           published_at AS publishedAt
    FROM blog_posts WHERE published_at IS NOT NULL ORDER BY published_at DESC, slug
  `);
  res.json({ posts });
}));

publicBlogRouter.get('/:slug', blogHandler(async (req, res) => {
  const db = await getDataSource();
  const [post] = await db.query(`
    SELECT slug, published_data AS data, published_at AS publishedAt
    FROM blog_posts WHERE slug = ? AND published_at IS NOT NULL
  `, [req.params.slug]);
  if (!post) {
    res.status(404).json({ error: 'Blog post not found.' });
    return;
  }
  res.json({ post: { ...post, data: parsePostData(post.data) } });
}));
