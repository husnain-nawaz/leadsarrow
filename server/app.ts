import express from 'express';
import { readFile } from 'node:fs/promises';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { optionalAuthMiddleware } from './auth.ts';
import apiRouter from './routes/index.ts';
import { readPublicSeoSettings, renderSeoHead, renderSitemap } from './seo.ts';
import { renderPublicLanding } from './publicLanding.jsx';

export async function createApp(projectRoot = process.cwd()) {
  const app = express();

  app.use(express.json({ limit: '500mb' }));
  app.use(express.urlencoded({ limit: '500mb', extended: true }));
  app.use(optionalAuthMiddleware);

  // Mount all modular API routes under /api
  app.use(['/api', '/downloads'], (_req, res, next) => {
    res.set('X-Robots-Tag', 'noindex');
    next();
  });
  app.use('/api', apiRouter, (_req, res) => res.status(404).json({ error: 'API endpoint not found.' }));

  const distPath = path.join(projectRoot, 'dist');
  const vite = process.env.NODE_ENV === 'production' ? null : await createViteServer({
    root: projectRoot,
    server: { middlewareMode: true },
    appType: 'custom'
  });

  app.get(['/robots.txt', '/sitemap.xml'], async (req, res, next) => {
    try {
      const settings = await readPublicSeoSettings();
      res.set('Cache-Control', 'no-cache');
      if (req.path === '/robots.txt') {
        const sitemap = settings.indexable ? `Sitemap: ${settings.siteUrl}sitemap.xml\n` : '';
        return res.type('text/plain').send(`User-agent: *\nDisallow: /api/\nDisallow: /downloads/\n${sitemap}`);
      }
      if (!settings.indexable) return res.status(404).type('text/plain').send('No indexable pages.');
      res.type('application/xml').send(renderSitemap(settings));
    } catch (error) {
      next(error);
    }
  });

  app.get(['/', '/index.html'], async (req, res, next) => {
    try {
      const [settings, template] = await Promise.all([
        readPublicSeoSettings(),
        readFile(path.join(vite ? projectRoot : distPath, 'index.html'), 'utf8')
      ]);
      const html = vite ? await vite.transformIndexHtml(req.originalUrl, template) : template;
      const indexable = settings.indexable && req.query.app !== 'android' && req.query.platform !== 'apk';
      res.set('Cache-Control', 'no-cache, no-store, must-revalidate')
        .type('html').send(renderPublicLanding(renderSeoHead(html, settings, indexable), req.headers.cookie));
    } catch (error) {
      next(error);
    }
  });

  app.get(['/blog', '/blog/:slug([a-z0-9-]+)'], async (req, res, next) => {
    try {
      const template = await readFile(path.join(vite ? projectRoot : distPath, 'index.html'), 'utf8');
      const html = vite ? await vite.transformIndexHtml(req.originalUrl, template) : template;
      res.type('html').send(html
        .replace(/<!-- public-landing -->[\s\S]*?<!-- \/public-landing -->/, '')
        .replace(/<!-- seo:start -->[\s\S]*?<!-- seo:end -->/, '<title>LeadsArrow Blog</title>'));
    } catch (error) {
      next(error);
    }
  });

  app.use(vite ? vite.middlewares : express.static(distPath, { index: false }));
  app.use((_req, res) => {
    res.set('X-Robots-Tag', 'noindex').status(404).type('html')
      .send('<h1>Page not found</h1><p><a href="/">Return to LeadsArrow</a></p>');
  });

  return app;
}

export default createApp;
