import React from 'react';
import { BLOG_DETAILS_FIELDS, BLOG_HEADING_LEVELS, EMPTY_BLOG_DETAILS, blogWebUrl, getBlogTags } from '../../data/blog.js';
import './blogRichText.css';

export const blogPuckConfig = {
  root: {
    fields: Object.fromEntries(
      Object.entries(BLOG_DETAILS_FIELDS).map(([key, { label, type }]) => [key, { label, type }])
    ),
    defaultProps: EMPTY_BLOG_DETAILS,
    render: ({ children, title, excerpt, author, category, tags, featuredImage, featuredImageAlt }) => {
      const image = blogWebUrl(featuredImage);
      const postTags = getBlogTags(tags);
      return (
        <div className="mx-auto w-full max-w-3xl break-words px-5 pb-16 pt-8 text-slate-900 sm:px-8 dark:text-slate-100">
          {category && <p className="mb-2 text-sm font-semibold text-orange-700 dark:text-orange-400">{category}</p>}
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
          {excerpt && <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">{excerpt}</p>}
          {author && <p className="mt-3 text-sm font-medium text-slate-600 dark:text-slate-400">By {author}</p>}
          {image && <img src={image} alt={featuredImageAlt || ''} className="mt-6 w-full rounded-xl" />}
          <div className="mt-8">{children}</div>
          {postTags.length > 0 && (
            <ul aria-label="Tags" className="mt-8 flex flex-wrap gap-2">
              {postTags.map((tag) => <li key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">{tag}</li>)}
            </ul>
          )}
        </div>
      );
    }
  },
  components: {
    RichText: {
      label: 'Rich text',
      fields: {
        body: {
          type: 'richtext',
          label: 'Post content',
          contentEditable: true,
          options: { heading: { levels: BLOG_HEADING_LEVELS }, link: { openOnClick: false, defaultProtocol: 'https' } }
        }
      },
      defaultProps: { body: '<p></p>' },
      render: ({ body, puck }) => (
        <div className={`blog-rich-text text-slate-700 dark:text-slate-200 ${puck.isEditing ? 'min-h-12' : ''}`}>
          {body}
        </div>
      )
    },
    Heading: {
      fields: { text: { type: 'text', label: 'Heading' } },
      defaultProps: { text: 'Section heading' },
      render: ({ text }) => <h2 className="mb-3 mt-8 text-2xl font-bold tracking-tight sm:text-3xl">{text}</h2>
    },
    Paragraph: {
      fields: { text: { type: 'textarea', label: 'Text' } },
      defaultProps: { text: 'Write your paragraph here.' },
      render: ({ text }) => <p className="my-4 whitespace-pre-wrap text-base leading-8 text-slate-700 dark:text-slate-200">{text}</p>
    },
    Image: {
      fields: {
        url: { type: 'text', label: 'Image URL (https://...)' },
        alt: { type: 'text', label: 'Alt text' },
        caption: { type: 'text', label: 'Caption' }
      },
      defaultProps: { url: '', alt: '', caption: '' },
      render: ({ url, alt, caption, puck }) => {
        const source = blogWebUrl(url);
        if (!source) {
          return puck.isEditing
            ? <div className="my-6 rounded-xl border border-dashed border-slate-300 p-6 text-sm text-slate-500">Enter an image URL in the Image fields.</div>
            : null;
        }
        return (
          <figure className="my-6">
            <img src={source} alt={alt} loading="lazy" className="w-full rounded-xl" />
            {caption && <figcaption className="mt-2 text-sm text-slate-500 dark:text-slate-400">{caption}</figcaption>}
          </figure>
        );
      }
    },
    Quote: {
      fields: {
        text: { type: 'textarea', label: 'Quote' },
        attribution: { type: 'text', label: 'Attribution' }
      },
      defaultProps: { text: 'Add a quote.', attribution: '' },
      render: ({ text, attribution }) => (
        <blockquote className="my-6 border-l-4 border-orange-500 pl-5">
          <p className="whitespace-pre-wrap text-lg italic leading-relaxed">{text}</p>
          {attribution && <footer className="mt-2 text-sm text-slate-500 dark:text-slate-400">{attribution}</footer>}
        </blockquote>
      )
    },
    Link: {
      fields: {
        label: { type: 'text', label: 'Link text' },
        url: { type: 'text', label: 'Link URL (https://...)' }
      },
      defaultProps: { label: 'Learn more', url: '' },
      render: ({ label, url, puck }) => {
        const href = blogWebUrl(url);
        if (!href && !puck.isEditing) return null;
        return (
          <div className="my-4">
            <a href={puck.isEditing ? undefined : href} className="font-semibold text-orange-700 underline underline-offset-4 dark:text-orange-400">{label}</a>
          </div>
        );
      }
    }
  }
};
