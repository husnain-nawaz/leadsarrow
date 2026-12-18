import { randomUUID } from 'node:crypto';
import { Router, type Request, type Response } from 'express';
import { QueryFailedError } from 'typeorm';
import { BLOG_SLUG_MAX_LENGTH, BLOG_SLUG_PATTERN } from '../../src/data/blog.js';
import { requireDashboardPermission } from '../auth.ts';
import { hasPostContent, isText, validateBlogDetails, validatePostData } from '../blogContent.ts';
import { getDataSource } from '../dataSource.ts';
import { readPublicSeoSettings } from '../seo.ts';

export const adminBlogRouter = Router();
export const publicBlogRouter = Router();

const publishedCondition = 'AND published_at IS NOT NULL AND published_data IS NOT NULL';

function validRevision(value: unknown) {
  return typeof value === 'number' && Number.isSafeInteger(value) && value > 0;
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

adminBlogRouter.use(requireDashboardPermission('blog'), (req: Request & { user?: { isDeactivated?: boolean } }, res, next) => {
  if (req.user?.isDeactivated) {
    res.status(403).json({ error: 'Account is deactivated.', isDeactivated: true });
    return;
  }
  res.set('Cache-Control', 'no-store');
  next();
});

adminBlogRouter.get('/', blogHandler(async (_req, res) => {
  const db = await getDataSource();
  const posts = await db.query(`
    SELECT id, slug, revision,
           JSON_UNQUOTE(JSON_EXTRACT(draft_data, '$.root.props.title')) AS title,
           JSON_UNQUOTE(JSON_EXTRACT(draft_data, '$.root.props.category')) AS category,
           published_at AS publishedAt, deleted_at AS deletedAt, updated_at AS updatedAt,
           published_data IS NOT NULL AS hasPublishedVersion
    FROM blog_posts ORDER BY updated_at DESC, id
  `);
  res.json({ posts });
}));

adminBlogRouter.post('/', blogHandler(async (req, res) => {
  const { slug } = req.body ?? {};
  if (!isText(slug, BLOG_SLUG_MAX_LENGTH) || !BLOG_SLUG_PATTERN.test(slug)) {
    res.status(400).json({ error: 'Use lowercase letters, numbers, and single hyphens in the URL slug.' });
    return;
  }
  const details = validateBlogDetails(req.body);
  if (!details) {
    res.status(400).json({ error: 'Check the post title, field lengths, and featured image URL.' });
    return;
  }

  const canonical = new URL(`/blog/${slug}`, (await readPublicSeoSettings()).siteUrl).href;
  const id = randomUUID();
  const data = {
    root: { props: details },
    content: [{ type: 'RichText', props: { id: `RichText-${randomUUID()}`, body: '<p></p>' } }]
  };
  const db = await getDataSource();
  try {
    await db.query('INSERT INTO blog_posts (id, slug, draft_data) VALUES (?, ?, ?)', [id, slug, JSON.stringify(data)]);
  } catch (error) {
    if (error instanceof QueryFailedError && 'code' in error.driverError && error.driverError.code === 'ER_DUP_ENTRY') {
      res.status(409).json({ error: 'That slug is already in use. Posts in the Recycle Bin keep their URLs.' });
      return;
    }
    throw error;
  }
  res.status(201).json({ post: { id, slug, revision: 1, data, canonical } });
}));

adminBlogRouter.get('/:id', blogHandler(async (req, res) => {
  const db = await getDataSource();
  const [post] = await db.query(`
    SELECT id, slug, revision, draft_data AS data, published_at AS publishedAt
    FROM blog_posts WHERE id = ? AND deleted_at IS NULL ${req.query.scope === 'public' ? publishedCondition : ''}
  `, [req.params.id]);
  if (!post) {
    res.status(404).json({ error: 'Blog post not found. Check the Recycle Bin if it was removed.' });
    return;
  }
  const canonical = new URL(`/blog/${post.slug}`, (await readPublicSeoSettings()).siteUrl).href;
  res.json({ post: { ...post, data: parsePostData(post.data), canonical } });
}));

adminBlogRouter.put('/:id', blogHandler(async (req, res) => {
  const { revision, publish, data: input } = req.body ?? {};
  const data = validatePostData(input);
  if (!data || !validRevision(revision) || typeof publish !== 'boolean') {
    res.status(400).json({ error: 'Check post details, SEO fields, layout depth, and media or link URLs.' });
    return;
  }
  if (publish && !hasPostContent(data.content)) {
    res.status(400).json({ error: 'Add some text or a complete content block before publishing.' });
    return;
  }

  const draft = JSON.stringify(data);
  const db = await getDataSource();
  const result = await db.query(`
    UPDATE blog_posts SET draft_data = ?, revision = revision + 1, updated_at = CURRENT_TIMESTAMP
      ${publish ? ', published_data = ?, published_at = COALESCE(published_at, CURRENT_TIMESTAMP)' : ''}
    WHERE id = ? AND revision = ? AND deleted_at IS NULL ${req.query.scope === 'public' ? publishedCondition : ''}
  `, publish ? [draft, draft, req.params.id, revision] : [draft, req.params.id, revision]);
  if (!result.affectedRows) {
    res.status(409).json({ error: 'This post has changed or moved to the Recycle Bin. Copy your unsaved edits and reopen it.' });
    return;
  }
  res.json({ revision: revision + 1 });
}));

adminBlogRouter.delete('/:id', blogHandler(async (req, res) => {
  const { revision } = req.body ?? {};
  if (!validRevision(revision)) {
    res.status(400).json({ error: 'A current post revision is required.' });
    return;
  }
  const db = await getDataSource();
  const result = await db.query(`
    UPDATE blog_posts SET deleted_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP, revision = revision + 1
    WHERE id = ? AND revision = ? AND deleted_at IS NULL
  `, [req.params.id, revision]);
  if (!result.affectedRows) {
    res.status(409).json({ error: 'This post has changed or is already in the Recycle Bin.' });
    return;
  }
  res.json({ success: true });
}));

adminBlogRouter.post('/:id/restore', blogHandler(async (req, res) => {
  const { revision, publish } = req.body ?? {};
  if (!validRevision(revision) || typeof publish !== 'boolean') {
    res.status(400).json({ error: 'Choose how to restore the current post revision.' });
    return;
  }
  const db = await getDataSource();
  const result = await db.query(`
    UPDATE blog_posts SET deleted_at = NULL, updated_at = CURRENT_TIMESTAMP, revision = revision + 1,
           published_at = ${publish ? 'COALESCE(published_at, CURRENT_TIMESTAMP)' : 'NULL'}
    WHERE id = ? AND revision = ? AND deleted_at IS NOT NULL
      ${publish ? 'AND published_data IS NOT NULL' : ''}
  `, [req.params.id, revision]);
  if (!result.affectedRows) {
    res.status(409).json({ error: 'This post has changed or has no published version to restore. Refresh the Recycle Bin and try again.' });
    return;
  }
  res.json({ success: true });
}));

publicBlogRouter.use((_req, res, next) => {
  res.set('Cache-Control', 'no-cache');
  next();
});

publicBlogRouter.get('/', blogHandler(async (_req, res) => {
  const db = await getDataSource();
  const posts = await db.query(`
    SELECT slug, JSON_UNQUOTE(JSON_EXTRACT(published_data, '$.root.props.title')) AS title,
           JSON_UNQUOTE(JSON_EXTRACT(published_data, '$.root.props.excerpt')) AS excerpt,
           JSON_UNQUOTE(JSON_EXTRACT(published_data, '$.root.props.author')) AS author,
           JSON_UNQUOTE(JSON_EXTRACT(published_data, '$.root.props.category')) AS category,
           JSON_UNQUOTE(JSON_EXTRACT(published_data, '$.root.props.featuredImage')) AS featuredImage,
           JSON_UNQUOTE(JSON_EXTRACT(published_data, '$.root.props.featuredImageAlt')) AS featuredImageAlt,
           published_at AS publishedAt
    FROM blog_posts WHERE published_at IS NOT NULL AND deleted_at IS NULL
    ORDER BY published_at DESC, slug
  `);
  res.json({ posts });
}));

publicBlogRouter.get('/:slug', blogHandler(async (req, res) => {
  const db = await getDataSource();
  const [post] = await db.query(`
    SELECT slug, published_data AS data, published_at AS publishedAt
    FROM blog_posts WHERE slug = ? AND published_at IS NOT NULL AND deleted_at IS NULL
  `, [req.params.slug]);
  if (!post) {
    res.status(404).json({ error: 'Blog post not found.' });
    return;
  }
  res.json({ post: { ...post, data: parsePostData(post.data) } });
}));
