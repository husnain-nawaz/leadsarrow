import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { createApp } from '../server/app.ts';
import { InvalidSeoSettings, readSeoSettings, writeBlogIndexSeo, writeSeoSettings } from '../server/seo.ts';
import { readSeoPage, writeSeoPage } from '../server/publicSeo.ts';

test('published settings control the homepage, crawler files and native app entry', async t => {
  const dir = await mkdtemp(path.join(tmpdir(), 'leadsarrow-seo-'));
  const originalEnv = { ...process.env };
  process.env.NODE_ENV = 'production';
  process.env.SEO_SETTINGS_FILE = path.join(dir, 'seo.json');
  process.env.APP_URL = 'https://example.test';
  t.after(async () => {
    for (const key of ['SEO_SETTINGS_FILE', 'NODE_ENV', 'APP_URL']) {
      if (originalEnv[key] === undefined) delete process.env[key];
      else process.env[key] = originalEnv[key];
    }
    await rm(dir, { recursive: true, force: true });
  });
  const projectRoot = process.cwd();
  const app = await (async () => {
    process.chdir(dir);
    try {
      return await createApp(projectRoot);
    } finally {
      process.chdir(projectRoot);
    }
  })();
  const server = app.listen(0, '127.0.0.1');
  await new Promise<void>(resolve => server.once('listening', resolve));
  t.after(() => new Promise<void>((resolve, reject) => server.close(err => err ? reject(err) : resolve())));
  const address = server.address();
  assert(address && typeof address !== 'string');
  const url = `http://127.0.0.1:${address.port}`;
  const get = (pathname: string) => fetch(url + pathname);

  assert.equal((await get('/api/admin/seo')).status, 401);
  assert.equal((await get('/api/admin/seo/pages')).status, 401);
  assert.equal((await get('/api/lists')).status, 401);
  assert.equal((await fetch(url + '/api/admin/seo', { method: 'PUT' })).status, 401);

  await writeFile(process.env.SEO_SETTINGS_FILE, '{');
  const coldFallback = await get('/');
  assert.equal(coldFallback.status, 200);
  assert.match(await coldFallback.text(), /content="noindex, follow"/);
  await rm(process.env.SEO_SETTINGS_FILE);
  process.env.APP_URL = 'unconfigured';
  assert.equal((await get('/')).status, 200);
  assert.equal((await get('/sitemap.xml')).status, 200);
  process.env.APP_URL = 'https://example.test/deployment';
  assert.equal((await readSeoSettings()).siteUrl, 'https://example.test/');

  const settings = {
    ...await readSeoSettings(), title: 'B2B & partners <$&>', description: 'Find "sales" contacts',
    imageUrl: 'https://example.test/share.png', verification: 'google-test_token'
  };
  await writeSeoSettings(settings);
  await assert.rejects(writeSeoSettings({ ...settings, siteUrl: 'https://example.test/private' }), InvalidSeoSettings);
  assert.deepEqual(await readSeoSettings(), settings);
  const html = await (await get('/')).text();
  const entry = html.match(/<script[^>]*src="(\/assets\/[^"]+)"/);
  assert(entry);
  assert.match(entry[0], /blocking="render"/);
  assert.doesNotMatch(html, /workspace-loading|Loading LeadsArrow/i);
  const asset = await get(entry[1]);
  assert.equal(asset.status, 200);
  assert.match(asset.headers.get('content-type') ?? '', /javascript/);
  assert((await asset.arrayBuffer()).byteLength > 0);
  assert.match(html, /<title>B2B &amp; partners &lt;\$&amp;&gt;<\/title>/);
  assert.equal(html.match(/<title>/g)?.length, 1);
  assert.match(html, /name="description" content="Find &quot;sales&quot; contacts"/);
  assert.match(html, /rel="canonical" href="https:\/\/example\.test\/"/);
  assert.match(html, /property="og:image" content="https:\/\/example\.test\/share.png"/);
  assert.match(html, /name="twitter:card" content="summary_large_image"/);
  assert.match(html, /name="twitter:image" content="https:\/\/example\.test\/share.png"/);
  assert.match(html, /name="google-site-verification" content="google-test_token"/);
  assert.match(html, /id="public-landing"/);
  assert.match(html, /<h1[^>]*>The High-Velocity B2B Intelligence Engine/);
  assert.match(html, /href="#pricing"/);
  assert.doesNotMatch(html, /Plans and daily credits/i);
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)![1]);
  assert.deepEqual(schema['@graph'].map((entity: { '@type': string }) => entity['@type']), ['Organization', 'WebSite']);
  const sitemap = await get('/sitemap.xml');
  assert.match(sitemap.headers.get('content-type') || '', /xml/);
  assert.deepEqual((await sitemap.text()).match(/<loc>.*?<\/loc>/g), ['<loc>https://example.test/</loc>', '<loc>https://example.test/blog</loc>']);
  assert.match(await (await get('/robots.txt')).text(), /Sitemap: https:\/\/example\.test\/sitemap.xml/);
  assert.match(await (await get('/?app=android')).text(), /content="noindex, follow"/);
  const blog = await get('/blog');
  assert.equal(blog.status, 200);
  const blogHtml = await blog.text();
  assert.match(blogHtml, /<title>LeadsArrow Blog<\/title>/);
  assert.match(blogHtml, /<script[^>]+src="\/assets\//);
  assert.doesNotMatch(blogHtml, /id="public-landing"/);
  assert.match(blogHtml, /rel="canonical" href="https:\/\/example\.test\/blog"/);
  for (const pathname of ['/blog/example-post', '/dashboard', '/superadmin', '/admin/seo', '/profile', '/missing-page']) {
    const response = await get(pathname);
    assert.equal(response.status, 404);
    assert.match(response.headers.get('x-robots-tag') || '', /noindex/);
  }
  for (const key of ['/#superadmin', '/dashboard', 'superadmin', 'https://example.test/', ['home', 'blog']]) {
    await assert.rejects(readSeoPage(key), InvalidSeoSettings);
    await assert.rejects(writeSeoPage(key, settings), InvalidSeoSettings);
  }
  await writeSeoPage('blog', { title: 'Sales articles', siteUrl: 'https://example.test/dashboard', verification: 'invalid-override', indexable: false });
  const blogCustom = await (await get('/blog')).text();
  assert.match(blogCustom, /<title>Sales articles<\/title>/);
  assert.match(blogCustom, /rel="canonical" href="https:\/\/example\.test\/blog"/);
  assert.match(blogCustom, /content="noindex, follow"/);
  assert.doesNotMatch(blogCustom, /example\.test\/dashboard|invalid-override/);

  await writeSeoSettings({ ...settings, indexable: false });
  await writeBlogIndexSeo({ indexable: false });
  assert.match(await (await get('/index.html')).text(), /content="noindex, follow"/);
  assert.equal((await get('/sitemap.xml')).status, 404);
  assert.doesNotMatch(await (await get('/robots.txt')).text(), /Sitemap:|Disallow: \/\s/);
  await writeFile(process.env.SEO_SETTINGS_FILE, '{}');
  assert.match(await (await get('/')).text(), /content="noindex, follow"/);
  assert.equal((await get('/sitemap.xml')).status, 404);
});
