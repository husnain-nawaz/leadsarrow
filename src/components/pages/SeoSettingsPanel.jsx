import React, { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { fetchSeoPagesApi, fetchSeoSettingsApi, saveSeoSettingsApi } from '../../services/api.js';
import { PowerSeoPreview, SeoMetadataFields } from './PowerSeoFields.jsx';

const card = 'space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-950 sm:p-5';
const input = 'mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal dark:border-slate-700 dark:bg-slate-900 focus:border-orange-500';
const link = 'inline-flex items-center gap-1 text-sm font-semibold text-orange-700 underline dark:text-orange-400';

export default function SeoSettingsPanel() {
  const [pages, setPages] = useState([]);
  const [pageId, setPageId] = useState('home');
  const [listAttempt, setListAttempt] = useState(0);
  const [listError, setListError] = useState('');
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetchSeoPagesApi(controller.signal).then(({ pages }) => {
      if (!controller.signal.aborted) setPages(pages);
    }).catch((error) => {
      if (!controller.signal.aborted) setListError(error.message);
    });
    return () => controller.abort();
  }, [listAttempt]);

  const page = pages.find(({ id }) => id === pageId);
  return (
    <div className="max-w-6xl space-y-5">
      <header>
        <h2 className="font-display text-xl font-bold">Public page SEO</h2>
      </header>
      <div className={`${card} flex flex-wrap items-end justify-between gap-3`}>
        <label className="block w-full max-w-md text-sm font-semibold">
          Public page
          <select className={input} value={pageId} disabled={!page || saving} onChange={(event) => {
            if (dirty && !window.confirm('Discard unsaved SEO changes?')) return;
            setDirty(false);
            setPageId(event.target.value);
          }}>
            {pages.map(({ id, label, path }) => <option key={id} value={id}>{label} ({path})</option>)}
          </select>
        </label>
        {page && <a className={link} href={page.path} target="_blank" rel="noreferrer">View page <ExternalLink aria-hidden="true" size={13} /></a>}
        {listError && (
          <p role="alert" className="w-full text-sm text-red-700 dark:text-red-400">
            {listError} <button type="button" className={link} onClick={() => { setListError(''); setListAttempt((value) => value + 1); }}>Retry</button>
          </p>
        )}
      </div>
      {page && <PublicPageSeoForm key={page.id} page={page} onDirty={setDirty} onSaving={setSaving} />}
    </div>
  );
}

export function PublicPageSeoForm({ page, onDirty, onSaving }) {
  const [published, setPublished] = useState(null);
  const [draft, setDraft] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const homepage = page.id === 'home';
  const dirty = Boolean(draft && Object.keys(published).some((key) => draft[key] !== published[key]));

  useEffect(() => {
    const controller = new AbortController();
    fetchSeoSettingsApi(page.id, controller.signal).then((settings) => {
      if (!controller.signal.aborted) {
        setPublished(settings);
        setDraft(settings);
        setError('');
      }
    }).catch((failure) => {
      if (!controller.signal.aborted) setError(failure.message);
    });
    return () => controller.abort();
  }, [page.id, attempt]);

  useEffect(() => { onDirty?.(dirty); }, [dirty, onDirty]);

  function change(field, value) {
    setDraft((current) => ({ ...current, [field]: value }));
    setNotice('');
    setError('');
  }

  async function publish(event) {
    event.preventDefault();
    setSaving(true);
    onSaving?.(true);
    setError('');
    setNotice('');
    try {
      const settings = await saveSeoSettingsApi(page.id, draft);
      setPublished(settings);
      setDraft(settings);
      setNotice('Page SEO settings published.');
    } catch (failure) {
      setError(failure.message);
    } finally {
      setSaving(false);
      onSaving?.(false);
    }
  }

  function reload() {
    setError('');
    setAttempt((value) => value + 1);
  }

  if (!draft) {
    return error && <div className={card}>
      <p role="alert">{error}</p>
      <button type="button" className={link} onClick={reload}>Retry</button>
    </div>;
  }

  return (
    <form onSubmit={publish} className="grid items-start gap-4 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <fieldset disabled={saving} className="min-w-0 space-y-4">
        <SeoMetadataFields value={draft} fallback={draft.fallback} onChange={change} required={homepage} />
        <div className={card}>
          <label className="block text-sm font-semibold">
            Canonical URL
            <input className={input} type="url" value={draft.siteUrl} onChange={(event) => change('siteUrl', event.target.value)} readOnly={!homepage} required maxLength={2048} />
          </label>
          {homepage && (
            <label className="block text-sm font-semibold">
              Google Search Console verification code
              <input className={input} value={draft.verification} onChange={(event) => change('verification', event.target.value)} maxLength={256} pattern="[A-Za-z0-9_\-]+" />
            </label>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button className="rounded-lg bg-orange-600 px-4 py-2 text-sm font-bold text-white hover:bg-orange-700 disabled:opacity-50" disabled={!dirty || saving}>
            Publish SEO settings
          </button>
          {dirty && <button type="button" className="text-sm font-semibold" onClick={() => { setDraft(published); setError(''); setNotice(''); }}>Discard edits</button>}
          {notice && <span role="status" className="text-sm text-emerald-700 dark:text-emerald-400">{notice}</span>}
          {error && <div className="space-y-1 text-sm">
            <p role="alert" className="text-red-700 dark:text-red-400">{error}</p>
            <button type="button" className={link} onClick={() => { if (!dirty || window.confirm('Discard unsaved SEO changes and reload?')) reload(); }}>Reload settings</button>
          </div>}
        </div>
      </fieldset>
      <div className="min-w-0 space-y-4">
        <PowerSeoPreview value={draft} fallback={draft.fallback} url={draft.siteUrl} />
        <section className={card}>
          <h3 className="font-bold">Published crawl settings</h3>
          <p className="text-sm">{published.indexable ? 'This page is eligible for indexing and appears in the sitemap.' : 'This page sends a noindex directive and is excluded from the sitemap.'}</p>
          <div className="flex flex-wrap gap-3">
            <a className={link} href="/sitemap.xml" target="_blank" rel="noreferrer">Sitemap <ExternalLink aria-hidden="true" size={13} /></a>
            <a className={link} href="/robots.txt" target="_blank" rel="noreferrer">robots.txt <ExternalLink aria-hidden="true" size={13} /></a>
            <a className={link} href="https://search.google.com/search-console" target="_blank" rel="noreferrer">Search Console <ExternalLink aria-hidden="true" size={13} /></a>
          </div>
        </section>
      </div>
    </form>
  );
}
