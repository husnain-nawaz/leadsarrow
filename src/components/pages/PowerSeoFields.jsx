import React from 'react';
import { Check, CircleAlert, Search } from 'lucide-react';
import { generateSerpPreview } from '@power-seo/preview';
import { PAGE_SEO_LIMITS } from '../../data/publicSeo.js';

const card = 'space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950';
const input = 'mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal dark:border-slate-700 dark:bg-slate-900';

export function SeoMetadataFields({ value, onChange, fallback, required = false }) {
  return (
    <section className={card}>
      <h3 className="font-bold">Search appearance</h3>
      <label className="block text-sm font-semibold">
        Search title
        <input className={input} value={value.title} placeholder={fallback?.title} required={required} maxLength={PAGE_SEO_LIMITS.title} onChange={(event) => onChange('title', event.target.value)} />
      </label>
      <label className="block text-sm font-semibold">
        Meta description
        <textarea className={input} rows={3} value={value.description} placeholder={fallback?.description} required={required} maxLength={PAGE_SEO_LIMITS.description} onChange={(event) => onChange('description', event.target.value)} />
      </label>
      <label className="block text-sm font-semibold">
        Social sharing image URL
        <input className={input} type="url" value={value.imageUrl} placeholder={fallback?.imageUrl || 'https://example.com/social-preview.jpg'} maxLength={PAGE_SEO_LIMITS.imageUrl} onChange={(event) => onChange('imageUrl', event.target.value)} />
      </label>
      <label className="flex items-start gap-2 text-sm font-semibold">
        <input className="mt-1 accent-orange-600" type="checkbox" checked={value.indexable} onChange={(event) => onChange('indexable', event.target.checked)} />
        Allow search engines to index this page when published
      </label>
    </section>
  );
}

export function PowerSeoPreview({ value, fallback, url }) {
  const preview = generateSerpPreview({
    title: value.title.trim() || fallback?.title || '',
    description: value.description.trim() || fallback?.description || '',
    url: url.trim()
  });
  const { titleValidation, descriptionValidation } = preview;
  const checks = [
    [titleValidation.valid && titleValidation.severity === 'info', 'Search title fits the preview', titleValidation.message],
    [descriptionValidation.valid && descriptionValidation.severity === 'info', 'Meta description fits the preview', descriptionValidation.message],
    [url.startsWith('https://'), 'HTTPS canonical URL', 'Use the HTTPS address of the public page']
  ];
  return (
    <section className={card}>
      <h3 className="flex items-center gap-2 font-bold"><Search aria-hidden="true" size={16} /> Search result preview</h3>
      <div className="space-y-1 break-words">
        <p className="text-xs text-slate-600 dark:text-slate-400">{preview.displayUrl}</p>
        <p className="line-clamp-2 text-lg text-blue-700 dark:text-blue-400">{preview.title}</p>
        <p className="line-clamp-3 text-sm text-slate-600 dark:text-slate-300">{preview.description}</p>
      </div>
      <h3 className="pt-2 font-bold">Power SEO checks</h3>
      <ul className="space-y-2">
        {checks.map(([ok, good, hint]) => (
          <li key={good} className="flex items-start gap-2 text-sm">
            {ok ? <Check aria-label="Pass" size={16} className="mt-0.5 shrink-0 text-emerald-600" /> : <CircleAlert aria-label="Review" size={16} className="mt-0.5 shrink-0 text-amber-600" />}
            {ok ? good : hint}
          </li>
        ))}
      </ul>
    </section>
  );
}
