import React, { lazy, Suspense, useEffect, useState } from 'react';
import { ExternalLink, LayoutTemplate, Lock, Search } from 'lucide-react';
import { hasDashboardPermission } from '../../data/access.js';
import { fetchAdminBlogPostApi, fetchAdminPageApi, fetchAdminPagesApi } from '../../services/api.js';

const SitePageEditor = lazy(() => import('./SitePageEditor.jsx'));
const BlogEditor = lazy(() => import('./BlogEditor.jsx'));
const button = 'inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:hover:bg-slate-800';
const editButton = 'inline-flex items-center gap-2 rounded-lg bg-orange-600 px-3 py-2 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-50';

export default function PagesAdmin({ user }) {
  const [pages, setPages] = useState(null);
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');
  const [reload, setReload] = useState(0);
  const [opening, setOpening] = useState(null);
  const [editing, setEditing] = useState(null);
  const canEditBlog = hasDashboardPermission(user, 'blog');
  const canEditSeo = hasDashboardPermission(user, 'seo');

  useEffect(() => {
    const controller = new AbortController();
    fetchAdminPagesApi(controller.signal).then(({ pages }) => {
      if (!controller.signal.aborted) setPages(pages);
    }).catch((failure) => {
      if (!controller.signal.aborted) setError(failure.message);
    });
    return () => controller.abort();
  }, [reload]);

  async function openEditor(entry) {
    setError('');
    setOpening(entry.id);
    try {
      if (entry.id.startsWith('post:')) {
        const { post } = await fetchAdminBlogPostApi(entry.id.slice(5), true);
        setEditing({ post });
      } else {
        const { page } = await fetchAdminPageApi(entry.id);
        setEditing({ page });
      }
    } catch (failure) {
      setError(failure.message);
    } finally {
      setOpening(null);
    }
  }

  const search = query.trim().toLowerCase();
  const filtered = pages?.filter((page) => `${page.label} ${page.path} ${page.visibility}`.toLowerCase().includes(search));

  return (
    <section className="mx-auto max-w-6xl space-y-4" aria-labelledby="pages-heading" aria-busy={pages === null && !error}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="pages-heading" className="font-display text-2xl font-bold">Pages</h2>
        <label className="relative block w-full sm:w-64">
          <Search aria-hidden="true" size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input type="search" aria-label="Search pages" placeholder="Search pages" value={query} onChange={(event) => setQuery(event.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm dark:border-slate-700 dark:bg-slate-900" />
        </label>
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-700 dark:text-red-400">
          {error} <button className="underline" type="button" onClick={() => { setError(''); setReload((value) => value + 1); }}>Refresh pages</button>
        </p>
      )}
      {filtered?.length === 0 && <p className="text-sm text-slate-500">No pages match your search.</p>}
      {Boolean(filtered?.length) && (
        <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
          {filtered.map((page) => {
            const isPublic = page.visibility === 'public';
            const canEdit = isPublic && (!page.id.startsWith('post:') || canEditBlog);
            return (
              <li key={page.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold">{page.label}</h3>
                    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${isPublic ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'}`}>
                      {!isPublic && <Lock aria-hidden="true" size={12} />}{isPublic ? 'Public' : 'Private'}
                    </span>
                  </div>
                  <p className="mt-1 break-all text-xs text-slate-500 dark:text-slate-400">{page.path}</p>
                </div>
                {isPublic && (
                  <div className="flex flex-wrap gap-2">
                    <a href={page.path} target="_blank" rel="noreferrer" className={button}>View page <ExternalLink aria-hidden="true" size={14} /></a>
                    {canEdit && (
                      <button type="button" disabled={Boolean(opening || editing)} onClick={() => openEditor(page)}
                        aria-label={`Edit ${page.label} with Puck`} aria-busy={opening === page.id} className={editButton}>
                        <LayoutTemplate aria-hidden="true" size={16} /> Edit with Puck
                      </button>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
      {editing && (
        <Suspense fallback={null}>
          {editing.page ? (
            <SitePageEditor key={editing.page.id} page={editing.page} canEditSeo={canEditSeo} onClose={() => setEditing(null)} />
          ) : (
            <BlogEditor key={editing.post.id} post={editing.post} publishedOnly onClose={() => setEditing(null)} />
          )}
        </Suspense>
      )}
    </section>
  );
}
