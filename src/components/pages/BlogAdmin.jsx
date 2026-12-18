import React, { lazy, Suspense, useEffect, useState } from 'react';
import { ExternalLink, LayoutTemplate, Plus, RotateCcw, Search, Trash2 } from 'lucide-react';
import { BLOG_DETAILS_FIELDS, BLOG_SLUG_MAX_LENGTH, BLOG_SLUG_PATTERN, EMPTY_BLOG_DETAILS } from '../../data/blog.js';
import {
  createBlogPostApi,
  fetchAdminBlogPostApi,
  fetchAdminBlogPostsApi,
  restoreBlogPostApi,
  trashBlogPostApi
} from '../../services/api.js';
import ConfirmDeleteModal from '../modals/ConfirmDeleteModal.jsx';

const BlogEditor = lazy(() => import('./BlogEditor.jsx'));
const primaryButton = 'inline-flex items-center justify-center gap-2 rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-50';
const secondaryButton = 'inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:hover:bg-slate-800';
const fieldClass = 'mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900';
const optionalFields = Object.entries(BLOG_DETAILS_FIELDS).filter(([field]) => field !== 'title');

function slugFromTitle(title) {
  return title.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+/, '').slice(0, BLOG_SLUG_MAX_LENGTH).replace(/-+$/, '');
}

export default function BlogAdmin({ editorMode = false }) {
  const [posts, setPosts] = useState(null);
  const [listError, setListError] = useState('');
  const [actionError, setActionError] = useState('');
  const [notice, setNotice] = useState('');
  const [reload, setReload] = useState(0);
  const [viewingTrash, setViewingTrash] = useState(false);
  const [search, setSearch] = useState('');
  const [creating, setCreating] = useState(false);
  const [details, setDetails] = useState(EMPTY_BLOG_DETAILS);
  const [customSlug, setCustomSlug] = useState(null);
  const [pending, setPending] = useState(null);
  const [trashTarget, setTrashTarget] = useState(null);
  const [editorPost, setEditorPost] = useState(null);
  const slug = customSlug ?? slugFromTitle(details.title);
  const busy = pending !== null || editorPost !== null;
  const activePosts = posts?.filter((post) => !post.deletedAt) ?? [];
  const trashedPosts = posts?.filter((post) => post.deletedAt) ?? [];
  const query = search.trim().toLowerCase();
  const displayedPosts = (viewingTrash ? trashedPosts : activePosts).filter((post) =>
    [post.title, post.slug, post.category].some((value) => value?.toLowerCase().includes(query))
  );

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

  function changeDetail(field, value) {
    setDetails((current) => ({ ...current, [field]: value }));
  }

  function openNewPost() {
    setViewingTrash(false);
    setCreating(true);
    setActionError('');
    setNotice('');
  }

  async function createDraft(event) {
    event.preventDefault();
    setPending('new');
    setActionError('');
    try {
      const { post } = await createBlogPostApi({ ...details, slug });
      setCreating(false);
      setDetails(EMPTY_BLOG_DETAILS);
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
    setNotice('');
    try {
      const { post } = await fetchAdminBlogPostApi(id);
      setEditorPost(post);
    } catch (error) {
      setActionError(error.message);
    } finally {
      setPending(null);
    }
  }

  async function changePostStatus(post, action) {
    setPending(post.id);
    setActionError('');
    setNotice('');
    try {
      if (action === 'trash') {
        await trashBlogPostApi(post.id, post.revision);
        setNotice('Post moved to the Recycle Bin.');
      } else {
        await restoreBlogPostApi(post.id, post.revision, action === 'republish');
        setNotice(action === 'republish' ? 'Post restored and republished.' : 'Post restored as a draft.');
      }
    } catch (error) {
      setActionError(error.message);
    } finally {
      setTrashTarget(null);
      setPending(null);
      setReload((value) => value + 1);
    }
  }

  function closeEditor() {
    setEditorPost(null);
    setReload((value) => value + 1);
  }

  return (
    <section aria-labelledby="blog-admin-heading" aria-busy={posts === null && !listError} className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="blog-admin-heading" className="text-2xl font-bold tracking-tight">{editorMode ? 'Puck Editor' : 'Blog posts'}</h2>
        <div className="flex flex-wrap gap-2">
          {!editorMode && (
            <a href="/blog" target="_blank" rel="noreferrer" className={secondaryButton}>
              View blog <ExternalLink aria-hidden="true" size={14} />
            </a>
          )}
          <button type="button" onClick={openNewPost} disabled={creating || busy} className={primaryButton}>
            <Plus aria-hidden="true" size={16} /> {editorMode ? 'New draft' : 'New post'}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        {!editorMode && (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Post views">
            <button type="button" className={viewingTrash ? secondaryButton : primaryButton} aria-pressed={!viewingTrash} disabled={busy}
              onClick={() => { setViewingTrash(false); setSearch(''); }}>
              Posts {posts && <span className="tabular-nums">({activePosts.length})</span>}
            </button>
            <button type="button" className={viewingTrash ? primaryButton : secondaryButton} aria-pressed={viewingTrash} disabled={busy}
              onClick={() => { setViewingTrash(true); setCreating(false); setSearch(''); }}>
              <Trash2 aria-hidden="true" size={15} /> Recycle Bin {posts && <span className="tabular-nums">({trashedPosts.length})</span>}
            </button>
          </div>
        )}
        <label className="relative block w-full sm:w-64">
          <Search aria-hidden="true" size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input type="search" aria-label="Search posts" placeholder="Search posts" className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm dark:border-slate-700 dark:bg-slate-900" value={search} onChange={(event) => setSearch(event.target.value)} />
        </label>
      </div>

      {creating && (
        <form onSubmit={createDraft} className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-base font-semibold">Post details</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold">
              Post title
              <input className={fieldClass} value={details.title} maxLength={BLOG_DETAILS_FIELDS.title.maxLength} onChange={(event) => changeDetail('title', event.target.value)} required autoFocus />
            </label>
            <label className="text-sm font-semibold">
              URL slug
              <input className={fieldClass} value={slug} onChange={(event) => setCustomSlug(event.target.value)} pattern={BLOG_SLUG_PATTERN.source} maxLength={BLOG_SLUG_MAX_LENGTH} required aria-describedby="blog-slug-hint" />
              <span id="blog-slug-hint" className="mt-1 block break-all text-xs font-normal text-slate-500 dark:text-slate-400">/blog/{slug || 'your-post'}</span>
            </label>
            {optionalFields.map(([field, { label, type, maxLength }]) => (
              <label key={field} className={`text-sm font-semibold ${type === 'textarea' ? 'sm:col-span-2' : ''}`}>
                {label}
                {type === 'textarea' ? (
                  <textarea className={fieldClass} rows={3} value={details[field]} maxLength={maxLength} onChange={(event) => changeDetail(field, event.target.value)} />
                ) : (
                  <input className={fieldClass} type={field === 'featuredImage' ? 'url' : 'text'} value={details[field]} maxLength={maxLength} onChange={(event) => changeDetail(field, event.target.value)} />
                )}
              </label>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="submit" disabled={pending !== null} className={primaryButton}>Create draft and open Puck</button>
            <button type="button" disabled={pending !== null} className={secondaryButton} onClick={() => { setCreating(false); setActionError(''); }}>Cancel</button>
          </div>
        </form>
      )}

      {notice && <p role="status" className="text-sm font-medium text-emerald-700 dark:text-emerald-400">{notice}</p>}
      {actionError && <p role="alert" className="text-sm text-red-700 dark:text-red-400">{actionError}</p>}
      {listError ? (
        <div className="flex flex-wrap items-center gap-3">
          <p role="alert" className="text-sm text-red-700 dark:text-red-400">{listError}</p>
          <button type="button" className={secondaryButton} onClick={() => setReload((value) => value + 1)}>Retry</button>
        </div>
      ) : posts === null ? null : displayedPosts.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 p-6 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
          {query ? 'No posts match your search.' : viewingTrash ? 'The Recycle Bin is empty.' : 'No blog posts yet. Create a post to start editing in Puck.'}
        </p>
      ) : (
        <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
          {displayedPosts.map((post) => (
            <li key={post.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="break-words font-semibold">{post.title}</h3>
                  {!viewingTrash && (
                    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${post.publishedAt ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'}`}>
                      {post.publishedAt ? 'Published' : 'Draft'}
                    </span>
                  )}
                </div>
                <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                  <span className="break-all">/blog/{post.slug}</span>
                  {post.category && <span>{post.category}</span>}
                </div>
              </div>
              {viewingTrash ? (
                <div className="flex flex-wrap gap-2">
                  <button type="button" disabled={busy} className={secondaryButton} onClick={() => changePostStatus(post, 'restore')}>
                    <RotateCcw aria-hidden="true" size={14} /> Restore as draft
                  </button>
                  {Boolean(post.hasPublishedVersion) && (
                    <button type="button" disabled={busy} className={primaryButton} onClick={() => changePostStatus(post, 'republish')}>
                      Restore &amp; republish
                    </button>
                  )}
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {post.publishedAt && (
                    <a href={`/blog/${post.slug}`} target="_blank" rel="noreferrer" className={secondaryButton}>
                      View post <ExternalLink aria-hidden="true" size={14} />
                    </a>
                  )}
                  <button type="button" disabled={busy} aria-busy={pending === post.id || editorPost?.id === post.id} onClick={() => openEditor(post.id)} className={primaryButton} aria-label={`Edit ${post.title} in Puck Editor`}>
                    <LayoutTemplate aria-hidden="true" size={16} /> Puck Editor
                  </button>
                  {!editorMode && (
                    <button type="button" disabled={busy} onClick={() => setTrashTarget(post)} className={`${secondaryButton} text-red-700 dark:text-red-400`} aria-label={`Move ${post.title} to the Recycle Bin`}>
                      <Trash2 aria-hidden="true" size={15} /> Trash
                    </button>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      <ConfirmDeleteModal
        isOpen={Boolean(trashTarget)}
        title="Move post to the Recycle Bin?"
        message={trashTarget?.publishedAt ? 'The post will be taken off the public blog and can be restored later.' : 'You can restore this draft from the Recycle Bin.'}
        itemName={trashTarget?.title}
        confirmText="Move to Recycle Bin"
        dangerNote=""
        loading={pending !== null}
        onClose={() => setTrashTarget(null)}
        onConfirm={() => changePostStatus(trashTarget, 'trash')}
      />
      {editorPost && (
        <Suspense fallback={null}>
          <BlogEditor key={editorPost.id} post={editorPost} onClose={closeEditor} />
        </Suspense>
      )}
    </section>
  );
}
