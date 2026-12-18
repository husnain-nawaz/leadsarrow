import { Router, type Request, type Response } from 'express';
import { requireDashboardPermission } from '../auth.ts';
import { listSeoPages, PublicSeoConflict, PublicSeoPageNotFound, readSeoPage, writeSeoPage } from '../publicSeo.ts';
import { InvalidSeoSettings } from '../seo.ts';

const router = Router();

router.use(requireDashboardPermission('seo'), (req: Request & { user?: { isDeactivated?: boolean } }, res, next) => {
  if (req.user?.isDeactivated) {
    res.status(403).json({ error: 'Account is deactivated.', isDeactivated: true });
    return;
  }
  res.set('Cache-Control', 'no-store');
  next();
});

function seoHandler(operation: (req: Request) => Promise<unknown>) {
  return async (req: Request, res: Response) => {
    try {
      res.json(await operation(req));
    } catch (error) {
      if (error instanceof InvalidSeoSettings) {
        res.status(400).json({ error: error.message });
      } else if (error instanceof PublicSeoPageNotFound) {
        res.status(404).json({ error: error.message });
      } else if (error instanceof PublicSeoConflict) {
        res.status(409).json({ error: error.message });
      } else {
        console.error('[SEO]', error instanceof Error ? error.message : error);
        res.status(500).json({ error: 'The public SEO settings could not be processed. Please try again.' });
      }
    }
  };
}

router.get('/pages', seoHandler(async () => ({ pages: await listSeoPages() })));
router.get('/', seoHandler((req) => readSeoPage(req.query.page)));
router.put('/', seoHandler((req) => {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    throw new InvalidSeoSettings('Provide SEO settings for the selected public page.');
  }
  return writeSeoPage(req.query.page, req.body);
}));

export default router;
