import React, { lazy, Suspense, useEffect, useState } from 'react';
import { ExternalLink, LayoutTemplate, Plus } from 'lucide-react';
import { createBlogPostApi, fetchAdminBlogPostApi, fetchAdminBlogPostsApi } from '../../services/api.js';

const BlogEditor = lazy(() => import('./BlogEditor.jsx'));
const primaryButton = 'inline-flex items-center justify-center gap-2 rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-50';
const secondaryButton = 'inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:hover:bg-slate-800';
const fieldClass = 'mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900';

function slugFromTitle(title) {
  return title.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+/, '').slice(0, 120).replace(/-+$/, '');
}

export default function BlogAdmin({ editorMode = false }) {
  const [posts, setPosts] = useState(null);
  const [listError, setListError] = useState('');
  const [actionError, setActionError] = useState('');
  const [reload, setReload] = useState(0);
  const [creating, setCreating] = useState(false);
  const [title, setTitle] = useState('');
  const [customSlug, setCustomSlug] = useState(null);
  const [pending, setPending] = useState(null);
  const [editorPost, setEditorPost] = useState(null);
  const slug = customSlug ?? slugFromTitle(title);

  useEffect(() => {
    const controller = new AbortController();
    fetchAdminBlogPostsApi(controller.signal)
      .then(({ posts }) => {
        setPosts(posts);
        setListError('');
      })
      .catch((error) => {
        if (!controller.signal.aborted) setListError(error.message);
      });
    return () => controller.abort();
  }, [reload]);

  async function createDraft(event) {
    event.preventDefault();
    setPending('new');
    setActionError('');
    try {
      const { post } = await createBlogPostApi({ title, slug });
      setCreating(false);
      setTitle('');
      setCustomSlug(null);
      setEditorPost(post);
    } catch (error) {
      setActionError(error.message);
    } finally {
      setPending(null);
    }
  }

  async function openEditor(id) {
    setPending(id);
    setActionError('');
    try {
      const { post } = await fetchAdminBlogPostApi(id);
      setEditorPost(post);
    } catch (error) {
      setActionError(error.message);
    } finally {
      setPending(null);
    }
  }

  function closeEditor() {
    setEditorPost(null);
    setReload((value) => value + 1);
  }

  return (
    <section aria-labelledby="blog-admin-heading" className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="blog-admin-heading" className="text-2xl font-bold tracking-tight">{editorMode ? 'Puck Editor' : 'Blog posts'}</h2>
        <div className="flex flex-wrap gap-2">
          {!editorMode && (
            <a href="/blog" target="_blank" rel="noreferrer" className={secondaryButton}>
              View blog <ExternalLink aria-hidden="true" size={14} />
            </a>
          )}
          <button type="button" onClick={() => { setActionError(''); setCreating(true); }} disabled={creating || pending !== null} className={primaryButton}>
            <Plus aria-hidden="true" size={16} /> {editorMode ? 'New draft' : 'New post'}
          </button>
        </div>
      </div>

      {creating && (
        <form onSubmit={createDraft} className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold">
              Post title
              <input className={fieldClass} value={title} maxLength={160} onChange={(event) => setTitle(event.target.value)} required autoFocus />
            </label>
            <label className="text-sm font-semibold">
              URL slug
              <input className={fieldClass} value={slug} onChange={(event) => setCustomSlug(event.target.value)} pattern="[a-z0-9]+(-[a-z0-9]+)*" maxLength={120} required aria-describedby="blog-slug-hint" />
              <span id="blog-slug-hint" className="mt-1 block break-all text-xs font-normal text-slate-500 dark:text-slate-400">/blog/{slug || 'your-post'}</span>
            </label>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="submit" disabled={pending !== null} className={primaryButton}>{pending === 'new' ? 'Creating…' : 'Create draft and open Puck'}</button>
            <button type="button" disabled={pending !== null} className={secondaryButton} onClick={() => { setCreating(false); setActionError(''); }}>Cancel</button>
          </div>
        </form>
      )}

      {actionError && <p role="alert" className="text-sm text-red-700 dark:text-red-400">{actionError}</p>}
      {listError ? (
        <div className="flex flex-wrap items-center gap-3">
          <p role="alert" className="text-sm text-red-700 dark:text-red-400">{listError}</p>
          <button type="button" className={secondaryButton} onClick={() => setReload((value) => value + 1)}>Retry</button>
        </div>
      ) : posts === null ? (
        <p role="status" className="text-sm text-slate-500">Loading blog posts…</p>
      ) : posts.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 p-6 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">No blog posts yet. Create a post to start editing in Puck.</p>
      ) : (
        <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
          {posts.map((post) => (
            <li key={post.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="break-words font-semibold">{post.title}</h3>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${post.publishedAt ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'}`}>
                    {post.publishedAt ? 'Published' : 'Draft'}
                  </span>
                </div>
                <p className="mt-1 break-all text-xs text-slate-500 dark:text-slate-400">/blog/{post.slug}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {post.publishedAt && (
                  <a href={`/blog/${post.slug}`} target="_blank" rel="noreferrer" className={secondaryButton}>
                    View post <ExternalLink aria-hidden="true" size={14} />
                  </a>
                )}
                <button type="button" disabled={pending !== null} onClick={() => openEditor(post.id)} className={primaryButton} aria-label={`Edit ${post.title} in Puck Editor`}>
                  <LayoutTemplate aria-hidden="true" size={16} /> {pending === post.id ? 'Opening…' : 'Puck Editor'}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {editorPost && (
        <Suspense fallback={<p role="status" className="text-sm text-slate-500">Loading Puck Editor…</p>}>
          <BlogEditor key={editorPost.id} post={editorPost} onClose={closeEditor} />
        </Suspense>
      )}
    </section>
  );
}
