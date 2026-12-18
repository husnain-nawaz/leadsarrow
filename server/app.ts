import express from 'express';
import { readFile } from 'node:fs/promises';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { optionalAuthMiddleware } from './auth.ts';
import apiRouter from './routes/index.ts';
import { readPublicSeoSettings, renderSeoHead, renderSitemap } from './seo.ts';
import { renderPublicLanding } from './publicLanding.jsx';
import { listIndexableUrls, readPublicBlogIndexSeo, readPublicPostSeo } from './publicSeo.ts';
import { readPublishedPageContent } from './pageContent.ts';

function embedPublishedLayout(html: string, id: 'home' | 'blog', content: Awaited<ReturnType<typeof readPublishedPageContent>>) {
  if (!content) return html;
  const json = JSON.stringify(content).replaceAll('<', '\\u003c');
  return html.replace('</body>', () => `<script type="application/json" id="published-page-layout" data-page="${id}">${json}</script></body>`);
}

export async function createApp(projectRoot = process.cwd()) {
  const app = express();

  app.use(express.json({ limit: '500mb' }));
  app.use(express.urlencoded({ limit: '500mb', extended: true }));
  app.use(optionalAuthMiddleware);

  // Mount all modular API routes under /api
  app.use(['/api', '/downloads'], (_req, res, next) => {
    res.set('X-Robots-Tag', 'noindex, nofollow');
    next();
  });
  app.use('/api', apiRouter, (_req, res) => res.status(404).json({ error: 'API endpoint not found.' }));
  app.use(['/admin', '/superadmin', '/dashboard', '/auth', '/login', '/profile', '/finder', '/lists', '/custom', '/schema'], (_req, res) => {
    res.set('X-Robots-Tag', 'noindex, nofollow').status(404).type('html').send('<h1>Page not found</h1>');
  });

  const distPath = path.join(projectRoot, 'dist');
  const vite = process.env.NODE_ENV === 'production' ? null : await createViteServer({
    root: projectRoot,
    server: { middlewareMode: true },
    appType: 'custom'
  });

  app.get(['/robots.txt', '/sitemap.xml'], async (req, res, next) => {
    try {
      const settings = await readPublicSeoSettings();
      const urls = await listIndexableUrls(settings);
      res.set('Cache-Control', 'no-cache');
      if (req.path === '/robots.txt') {
        const sitemap = urls.length ? `Sitemap: ${settings.siteUrl}sitemap.xml\n` : '';
        return res.type('text/plain').send(`User-agent: *\nDisallow: /api/\nDisallow: /downloads/\n${sitemap}`);
      }
      if (!urls.length) return res.status(404).type('text/plain').send('No indexable pages.');
      res.type('application/xml').send(renderSitemap(urls));
    } catch (error) {
      next(error);
    }
  });

  app.get(['/', '/index.html'], async (req, res, next) => {
    try {
      const [settings, template, layout] = await Promise.all([
        readPublicSeoSettings(),
        readFile(path.join(vite ? projectRoot : distPath, 'index.html'), 'utf8'),
        readPublishedPageContent('home')
      ]);
      const html = vite ? await vite.transformIndexHtml(req.originalUrl, template) : template;
      const privateEntry = Boolean(req.headers.authorization) || req.query.app === 'android' || req.query.platform === 'apk';
      const indexable = settings.indexable && !privateEntry;
      if (privateEntry) res.set('X-Robots-Tag', 'noindex, nofollow');
      res.set('Cache-Control', 'no-cache, no-store, must-revalidate')
        .type('html').send(embedPublishedLayout(renderPublicLanding(renderSeoHead(html, settings, indexable), req.headers.cookie, layout), 'home', layout));
    } catch (error) {
      next(error);
    }
  });

  app.get(['/blog', '/blog/:slug([a-z0-9-]+)'], async (req, res, next) => {
    try {
      const [home, template] = await Promise.all([
        readPublicSeoSettings(),
        readFile(path.join(vite ? projectRoot : distPath, 'index.html'), 'utf8')
      ]);
      const html = vite ? await vite.transformIndexHtml(req.originalUrl, template) : template;
      const shell = html.replace(/<!-- public-landing -->[\s\S]*?<!-- \/public-landing -->/, '');
      res.set('Cache-Control', 'no-cache, no-store, must-revalidate');
      if (!req.params.slug) {
        const [settings, layout] = await Promise.all([readPublicBlogIndexSeo(home), readPublishedPageContent('blog')]);
        return res.type('html').send(embedPublishedLayout(renderSeoHead(shell, settings, settings.indexable), 'blog', layout));
      }

      let article;
      let unavailable = false;
      try {
        article = await readPublicPostSeo(req.params.slug, home);
      } catch (error) {
        unavailable = true;
        console.warn('[SEO] Published post metadata unavailable:', error instanceof Error ? error.message : error);
      }
      if (!article) {
        return res.set('X-Robots-Tag', 'noindex, nofollow').status(unavailable ? 503 : 404).type('html').send(shell
          .replace(/<!-- seo:start -->[\s\S]*?<!-- seo:end -->/, '<title>LeadsArrow Blog</title><meta name="robots" content="noindex, nofollow">'));
      }

      res.type('html').send(renderSeoHead(shell, article.settings, article.settings.indexable, article));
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
