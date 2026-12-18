import React, { useEffect, useState } from 'react';
import { Render } from '@puckeditor/core/rsc';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { blogWebUrl } from '../../data/blog.js';
import { fetchPublishedBlogPostApi, fetchPublishedBlogPostsApi } from '../../services/api.js';
import { blogPuckConfig } from './blogPuckConfig.jsx';
import PublicPageBlocks, { readPageLayout } from './PublicPageBlocks.jsx';

const dateFormat = new Intl.DateTimeFormat('en', { dateStyle: 'long' });

function PublishedDate({ value }) {
  return <time dateTime={value} className="text-sm text-slate-500 dark:text-slate-400">{dateFormat.format(new Date(value))}</time>;
}

export default function PublicBlogPage({ slug }) {
  const [result, setResult] = useState(null);
  const [problem, setProblem] = useState(null);
  const [retry, setRetry] = useState(0);
  const layout = slug ? null : readPageLayout('blog');

  useEffect(() => {
    const controller = new AbortController();
    const request = slug ? fetchPublishedBlogPostApi(slug, controller.signal) : fetchPublishedBlogPostsApi(controller.signal);
    request.then(setResult).catch((error) => {
      if (!controller.signal.aborted) setProblem(error);
    });
    return () => controller.abort();
  }, [slug, retry]);

  const props = result?.post?.data.root.props;
  const title = props?.seo?.title || (props?.title && `${props.title} | LeadsArrow Blog`);
  useEffect(() => {
    if (!title || document.querySelector('meta[property="og:title"]')) return;
    const previousTitle = document.title;
    document.title = title;
    return () => { document.title = previousTitle; };
  }, [title]);

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="border-b border-slate-200 dark:border-slate-800">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight font-display">
            <span className="size-2.5 rounded-full bg-orange-500" />
            <span><span className="text-orange-600 dark:text-orange-400">Leads</span>Arrow</span>
          </a>
          <a href="/blog" className="rounded-lg px-3 py-1.5 text-sm font-semibold text-orange-700 hover:bg-orange-50 dark:text-orange-400 dark:hover:bg-slate-900">Blog</a>
        </div>
      </header>

      {slug ? (
        <main aria-busy={!result && !problem} className="mx-auto max-w-3xl">
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-8 sm:px-8">
            <a href="/blog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700 hover:underline dark:text-orange-400">
              <ArrowLeft aria-hidden="true" size={16} /> All posts
            </a>
            {result?.post && <PublishedDate value={result.post.publishedAt} />}
          </div>
          {result?.post && <article><Render config={blogPuckConfig} data={result.post.data} /></article>}
          {problem?.status === 404 && <h1 className="px-5 py-10 text-3xl font-bold sm:px-8">Post not found</h1>}
        </main>
      ) : (
        <main aria-busy={!result && !problem} className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 sm:pt-16">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">{layout?.root.props.title ?? 'LeadsArrow Blog'}</h1>
          {layout?.root.props.description && <p className="mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-300">{layout.root.props.description}</p>}
          <PublicPageBlocks id="blog" data={layout} />
          {result?.posts.length === 0 && <p className="mt-8 border-t border-slate-200 py-6 text-slate-600 dark:border-slate-800 dark:text-slate-400">No posts have been published yet.</p>}
          {result?.posts.length > 0 && (
            <ul className="mt-8 grid gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2 lg:grid-cols-3 dark:border-slate-800">
              {result.posts.map((post) => {
                const image = blogWebUrl(post.featuredImage);
                return (
                  <li key={post.slug}>
                    <a href={`/blog/${post.slug}`} className="group block h-full overflow-hidden rounded-xl border border-slate-200 transition-colors hover:border-orange-500 dark:border-slate-800 dark:hover:border-orange-500">
                      {image && <img src={image} alt={post.featuredImageAlt || ''} loading="lazy" className="aspect-video w-full object-cover" />}
                      <div className="p-5">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          {post.category && <span className="text-sm font-semibold text-orange-700 dark:text-orange-400">{post.category}</span>}
                          <PublishedDate value={post.publishedAt} />
                        </div>
                        <h2 className="mt-3 flex items-start justify-between gap-3 text-xl font-bold tracking-tight">
                          <span className="min-w-0 break-words">{post.title}</span>
                          <ArrowUpRight aria-hidden="true" size={18} className="mt-1 shrink-0 text-orange-600 dark:text-orange-400" />
                        </h2>
                        {post.excerpt && <p className="mt-2 break-words text-sm leading-relaxed text-slate-600 dark:text-slate-400">{post.excerpt}</p>}
                        {post.author && <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">By {post.author}</p>}
                      </div>
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </main>
      )}

      {problem && problem.status !== 404 && (
        <div className="mx-auto max-w-3xl px-5 py-8">
          <p role="alert" className="text-sm text-red-700 dark:text-red-400">The blog could not be loaded.</p>
          <button type="button" onClick={() => { setProblem(null); setRetry((value) => value + 1); }} className="mt-2 text-sm font-semibold text-orange-700 hover:underline dark:text-orange-400">Try again</button>
        </div>
      )}
    </div>
  );
}
