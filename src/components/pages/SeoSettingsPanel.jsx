import React, { useEffect, useState } from 'react';
import { Check, CircleAlert, ExternalLink, Search } from 'lucide-react';
import { generateSerpPreview } from '@power-seo/preview';
import { fetchSeoSettingsApi, saveSeoSettingsApi } from '../../services/api.js';

const card = 'space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-950 sm:p-5';
const input = 'mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal dark:border-slate-700 dark:bg-slate-900 focus:border-orange-500';
const link = 'inline-flex items-center gap-1 text-sm font-semibold text-orange-700 underline dark:text-orange-400';

export default function SeoSettingsPanel() {
  const [published, setPublished] = useState(null);
  const [draft, setDraft] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    fetchSeoSettingsApi().then(settings => {
      if (!active) return;
      setPublished(settings);
      setDraft(settings);
    }).catch(err => {
      if (active) setError(err.message);
    });
    return () => { active = false; };
  }, [attempt]);

  function change(field, value) {
    setDraft(current => ({ ...current, [field]: value }));
    setNotice('');
    setError('');
  }

  async function publish(event) {
    event.preventDefault();
    setSaving(true);
    setError('');
    setNotice('');
    try {
      const settings = await saveSeoSettingsApi(draft);
      setPublished(settings);
      setDraft(settings);
      setNotice('Homepage SEO settings published.');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (!draft) {
    return (
      <div aria-busy={!error} className={card}>
        <h2 className="font-display text-xl font-bold">Homepage SEO</h2>
        {error && <>
          <p role="alert">{error}</p>
          <button type="button" className={link} onClick={() => { setError(''); setAttempt(attempt + 1); }}>Retry</button>
        </>}
      </div>
    );
  }

  const dirty = Object.keys(published).some(key => draft[key] !== published[key]);
  const preview = generateSerpPreview({
    title: draft.title.trim(),
    description: draft.description.trim(),
    url: draft.siteUrl.trim()
  });
  const { titleValidation, descriptionValidation } = preview;
  const checks = [
    [draft.indexable, 'Homepage indexing enabled', 'Homepage indexing disabled'],
    [titleValidation.valid && titleValidation.severity === 'info', 'Search title fits the preview', titleValidation.message],
    [descriptionValidation.valid && descriptionValidation.severity === 'info', 'Meta description fits the preview', descriptionValidation.message],
    [draft.siteUrl.startsWith('https://'), 'HTTPS canonical URL', 'Use the HTTPS address of the live homepage']
  ];

  return (
    <div className="max-w-6xl space-y-5">
      <header>
        <h2 className="font-display text-xl font-bold">Homepage SEO</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Manage how the public LeadsArrow homepage appears in search and when shared.</p>
      </header>
      <form onSubmit={publish} className="grid items-start gap-4 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <fieldset disabled={saving} className="min-w-0 space-y-4">
          <div className={card}>
            <h3 className="font-bold">Search appearance</h3>
            <label className="block text-sm font-semibold">Search title
              <input className={input} value={draft.title} onChange={e => change('title', e.target.value)} required maxLength={150} />
            </label>
            <div>
              <label htmlFor="seo-description" className="block text-sm font-semibold">Meta description</label>
              <textarea id="seo-description" className={input} rows={3} value={draft.description} onChange={e => change('description', e.target.value)} required maxLength={500} />
            </div>
            <label className="block text-sm font-semibold">Canonical homepage URL
              <input className={input} type="url" value={draft.siteUrl} onChange={e => change('siteUrl', e.target.value)} required maxLength={2048} />
            </label>
            <label className="block text-sm font-semibold">Social sharing image URL (optional)
              <input className={input} type="url" placeholder="https://example.com/social-preview.jpg" value={draft.imageUrl} onChange={e => change('imageUrl', e.target.value)} maxLength={2048} />
            </label>
          </div>
          <div className={card}>
            <h3 className="font-bold">Indexing &amp; verification</h3>
            <label className="flex items-start gap-2 text-sm font-semibold">
              <input className="mt-1 accent-orange-600" type="checkbox" checked={draft.indexable} onChange={e => change('indexable', e.target.checked)} />
              Allow search engines to index the homepage
            </label>
            <p className="text-xs text-slate-500 dark:text-slate-400">Turning this off publishes a noindex directive and removes the homepage sitemap.</p>
            <label className="block text-sm font-semibold">Google Search Console verification code (optional)
              <input className={input} value={draft.verification} onChange={e => change('verification', e.target.value)} maxLength={256} pattern="[A-Za-z0-9_\-]+" />
            </label>
            <p className="text-xs text-slate-500 dark:text-slate-400">For a URL-prefix property, copy the content value from Google’s HTML tag. Publish it here, then select Verify in Search Console.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button className="rounded-lg bg-orange-600 px-4 py-2 text-sm font-bold text-white hover:bg-orange-700 disabled:opacity-50" disabled={!dirty || saving}>
              {saving ? 'Publishing…' : 'Publish SEO settings'}
            </button>
            {dirty && <button type="button" className="text-sm font-semibold" onClick={() => { setDraft(published); setError(''); setNotice(''); }}>Discard edits</button>}
            {notice && <span role="status" className="text-sm text-emerald-700 dark:text-emerald-400">{notice}</span>}
            {error && <span role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</span>}
          </div>
        </fieldset>
        <div className="min-w-0 space-y-4">
          <section className={card}>
            <h3 className="flex items-center gap-2 font-bold"><Search size={16} /> Search result preview</h3>
            <div className="space-y-1 break-words">
              <p className="text-xs text-slate-600 dark:text-slate-400">{preview.displayUrl}</p>
              <p className="line-clamp-2 text-lg text-blue-700 dark:text-blue-400">{preview.title}</p>
              <p className="line-clamp-3 text-sm text-slate-600 dark:text-slate-300">{preview.description}</p>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">{draft.title.length} title characters · {draft.description.length} description characters</p>
          </section>
          <section className={card}>
            <h3 className="font-bold">Power SEO checks</h3>
            <ul className="space-y-2">
              {checks.map(([ok, good, hint]) => (
                <li key={good} className="flex items-start gap-2 text-sm">
                  {ok ? <Check aria-label="Pass" size={16} className="mt-0.5 shrink-0 text-emerald-600" /> : <CircleAlert aria-label="Review" size={16} className="mt-0.5 shrink-0 text-amber-600" />}
                  {ok ? good : hint}
                </li>
              ))}
            </ul>
          </section>
          <section className={card}>
            <h3 className="font-bold">Published crawl settings</h3>
            <p className="text-sm">{published.indexable ? 'The sitemap lists the public homepage.' : 'Homepage indexing is disabled. The sitemap is unpublished.'} Organization and WebSite structured data are included in the homepage HTML.</p>
            <div className="flex flex-wrap gap-3">
              {published.indexable && <a className={link} href="/sitemap.xml" target="_blank" rel="noreferrer">Sitemap <ExternalLink size={13} /></a>}
              <a className={link} href="/robots.txt" target="_blank" rel="noreferrer">robots.txt <ExternalLink size={13} /></a>
              <a className={link} href="https://search.google.com/search-console" target="_blank" rel="noreferrer">Search Console <ExternalLink size={13} /></a>
            </div>
          </section>
        </div>
      </form>
    </div>
  );
}
