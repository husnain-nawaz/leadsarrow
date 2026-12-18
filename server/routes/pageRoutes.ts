import { Router, type Request, type Response } from 'express';
import { isDatabaseSuperadmin } from '../../src/data/access.js';
import { requireDashboardPermission } from '../auth.ts';
import { getPageDraft, isSitePageId, savePageDraft, validatePageContent } from '../pageContent.ts';
import { listSeoPages } from '../publicSeo.ts';

const privatePages = [
  { id: 'finder', label: 'Lead Finder', path: '/#finder' },
  { id: 'lists', label: 'Saved Lists', path: '/#lists' },
  { id: 'custom', label: 'Custom Leads', path: '/#custom' },
  { id: 'profile', label: 'Profile Settings', path: '/#profile' },
  { id: 'schema', label: 'Database Architecture', path: '/#schema' },
  { id: 'login', label: 'Sign-in and registration', path: '/?app=android' },
  { id: 'superadmin', label: 'Superadmin dashboard', path: '/#superadmin' }
];

const router = Router();
router.use(requireDashboardPermission('pages'), (_req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

function handlePage(operation: (req: Request, res: Response) => Promise<unknown>) {
  return async (req: Request, res: Response) => {
    try {
      await operation(req, res);
    } catch (error) {
      console.error('[Pages]', error instanceof Error ? error.message : error);
      res.status(500).json({ error: 'The page request failed. Try again.' });
    }
  };
}

router.get('/', handlePage(async (req, res) => {
  const pages = (await listSeoPages()).map((page) => ({ ...page, visibility: 'public' }));
  const user = (req as Request & { user?: unknown }).user;
  if (isDatabaseSuperadmin(user)) {
    pages.push(...privatePages.map((page) => ({ ...page, visibility: 'private' })));
  }
  res.json({ pages });
}));

router.get('/:id', handlePage(async (req, res) => {
  const { id } = req.params;
  if (!isSitePageId(id)) return res.status(404).json({ error: 'Choose an editable public page.' });
  return res.json({ page: await getPageDraft(id) });
}));

router.put('/:id', handlePage(async (req, res) => {
  const { id } = req.params;
  if (!isSitePageId(id)) return res.status(404).json({ error: 'Choose an editable public page.' });

  const { revision, publish, data: input } = req.body ?? {};
  const data = validatePageContent(id, input);
  if (!data || !Number.isSafeInteger(revision) || revision < 0 || typeof publish !== 'boolean') {
    return res.status(400).json({ error: 'Check the page heading, text lengths, and content blocks.' });
  }

  const nextRevision = await savePageDraft(id, data, revision, publish);
  if (nextRevision === null) {
    return res.status(409).json({ error: 'This page has changed. Copy your unsaved edits and reopen it.' });
  }
  return res.json({ revision: nextRevision });
}));

export default router;
