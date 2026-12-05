import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { createApp } from '../server/app.ts';
import { InvalidSeoSettings, readSeoSettings, writeSeoSettings } from '../server/seo.ts';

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
  const app = await createApp();
  const server = app.listen(0, '127.0.0.1');
  await new Promise<void>(resolve => server.once('listening', resolve));
  t.after(() => new Promise<void>((resolve, reject) => server.close(err => err ? reject(err) : resolve())));
  const address = server.address();
  assert(address && typeof address !== 'string');
  const url = `http://127.0.0.1:${address.port}`;
  const get = (pathname: string) => fetch(url + pathname);

  assert.equal((await get('/api/admin/seo')).status, 401);
  assert.equal((await fetch(url + '/api/admin/seo', { method: 'PUT' })).status, 401);
  const settings = {
    ...await readSeoSettings(), title: 'B2B & partners <$&>', description: 'Find "sales" contacts',
    imageUrl: 'https://example.test/share.png', verification: 'google-test_token'
  };
  await writeSeoSettings(settings);
  await assert.rejects(writeSeoSettings({ ...settings, siteUrl: 'https://example.test/private' }), InvalidSeoSettings);
  assert.deepEqual(await readSeoSettings(), settings);
  const html = await (await get('/')).text();
  assert.match(html, /<title>B2B &amp; partners &lt;\$&amp;&gt;<\/title>/);
  assert.equal(html.match(/<title>/g)?.length, 1);
  assert.match(html, /name="description" content="Find &quot;sales&quot; contacts"/);
  assert.match(html, /rel="canonical" href="https:\/\/example\.test\/"/);
  assert.match(html, /property="og:image" content="https:\/\/example\.test\/share.png"/);
  assert.match(html, /name="google-site-verification" content="google-test_token"/);
  assert.match(html, /<h1[^>]*>LeadsArrow B2B Lead Finder/);
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)![1]);
  assert.deepEqual(schema['@graph'].map((entity: { '@type': string }) => entity['@type']), ['Organization', 'WebSite']);
  const sitemap = await get('/sitemap.xml');
  assert.match(sitemap.headers.get('content-type') || '', /xml/);
  assert.deepEqual((await sitemap.text()).match(/<loc>.*?<\/loc>/g), ['<loc>https://example.test/</loc>']);
  assert.match(await (await get('/robots.txt')).text(), /Sitemap: https:\/\/example\.test\/sitemap.xml/);
  assert.match(await (await get('/?app=android')).text(), /content="noindex, follow"/);
  assert.equal((await get('/missing-page')).status, 404);

  await writeSeoSettings({ ...settings, indexable: false });
  assert.match(await (await get('/index.html')).text(), /content="noindex, follow"/);
  assert.equal((await get('/sitemap.xml')).status, 404);
  assert.doesNotMatch(await (await get('/robots.txt')).text(), /Sitemap:|Disallow: \/\s/);
});
