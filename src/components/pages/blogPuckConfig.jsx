import React from 'react';
import { BLOG_BLOCK_OPTIONS, BLOG_DETAILS_FIELDS, BLOG_HEADING_LEVELS, EMPTY_BLOG_DETAILS, blogVideoEmbed, blogWebUrl, getBlogTags } from '../../data/blog.js';
import { EMPTY_PAGE_SEO } from '../../data/publicSeo.js';
import './blogRichText.css';

function selectField(label, values) {
  return { type: 'select', label, options: values.map((value) => ({
    value, label: value[0].toUpperCase() + value.slice(1).replaceAll('-', ' ')
  })) };
}

const sectionTones = {
  plain: '', muted: 'bg-slate-100 dark:bg-slate-800', accent: 'bg-orange-50 dark:bg-orange-950/40'
};
const sectionSpacing = { compact: 'p-3', normal: 'p-5', roomy: 'p-8' };
const columns = {
  balanced: 'sm:grid-cols-2', 'wide-left': 'sm:grid-cols-[2fr_1fr]', 'wide-right': 'sm:grid-cols-[1fr_2fr]'
};
const spacerSizes = { small: 'h-4', medium: 'h-8', large: 'h-16' };
const linkStyles = {
  text: 'text-orange-700 underline underline-offset-4 dark:text-orange-400',
  primary: 'inline-flex rounded-lg bg-orange-600 px-4 py-2 text-white',
  secondary: 'inline-flex rounded-lg border border-orange-500 px-4 py-2 text-orange-700 dark:text-orange-400'
};
const richField = {
  type: 'richtext',
  label: 'Post content',
  contentEditable: true,
  options: { heading: { levels: BLOG_HEADING_LEVELS }, link: { openOnClick: false, defaultProtocol: 'https' } }
};

export const blogPuckConfig = {
  categories: {
    layout: { title: 'Layout', components: ['Section', 'Columns', 'Divider', 'Spacer'] },
    text: { title: 'Text', components: ['RichText', 'Heading', 'Paragraph', 'Quote', 'Callout'] },
    media: { title: 'Media', components: ['Image', 'Gallery', 'Video'] },
    actions: { title: 'Links and buttons', components: ['Link'] }
  },
  root: {
    fields: Object.fromEntries(
      Object.entries(BLOG_DETAILS_FIELDS).map(([key, { label, type }]) => [key, { label, type }])
    ),
    defaultProps: { ...EMPTY_BLOG_DETAILS, seo: EMPTY_PAGE_SEO },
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
      fields: { body: richField },
      defaultProps: { body: '<p></p>' },
      render: ({ body, puck }) => (
        <div className={`blog-rich-text text-slate-700 dark:text-slate-200 ${puck.isEditing ? 'min-h-12' : ''}`}>
          {body}
        </div>
      )
    },
    Section: {
      fields: {
        tone: selectField('Background', BLOG_BLOCK_OPTIONS.Section.tone),
        spacing: selectField('Padding', BLOG_BLOCK_OPTIONS.Section.spacing),
        body: { type: 'slot' }
      },
      defaultProps: { tone: 'plain', spacing: 'normal', body: [] },
      render: ({ tone, spacing, body: Body }) => (
        <section className={`my-5 rounded-xl ${sectionTones[tone]} ${sectionSpacing[spacing]}`}>
          <Body minEmptyHeight={64} />
        </section>
      )
    },
    Columns: {
      label: 'Two columns',
      fields: {
        ratio: selectField('Column widths', BLOG_BLOCK_OPTIONS.Columns.ratio),
        left: { type: 'slot' },
        right: { type: 'slot' }
      },
      defaultProps: { ratio: 'balanced', left: [], right: [] },
      render: ({ ratio, left: Left, right: Right }) => (
        <div className={`my-5 grid min-w-0 gap-5 ${columns[ratio]}`}>
          <Left className="min-w-0" minEmptyHeight={64} />
          <Right className="min-w-0" minEmptyHeight={64} />
        </div>
      )
    },
    Divider: {
      render: () => <hr className="my-6 border-slate-300 dark:border-slate-700" />
    },
    Spacer: {
      fields: { size: selectField('Height', BLOG_BLOCK_OPTIONS.Spacer.size) },
      defaultProps: { size: 'medium' },
      render: ({ size }) => <div aria-hidden="true" className={spacerSizes[size]} />
    },
    Callout: {
      fields: {
        title: { type: 'text', label: 'Title' },
        tone: selectField('Appearance', BLOG_BLOCK_OPTIONS.Callout.tone),
        body: richField
      },
      defaultProps: { title: 'Note', tone: 'info', body: '<p></p>' },
      render: ({ title, body, tone }) => (
        <aside className={`my-5 rounded-xl border p-5 ${tone === 'highlight' ? 'border-orange-200 bg-orange-50 dark:border-orange-800 dark:bg-orange-950/40' : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800'}`}>
          {title && <h2 className="text-lg font-bold">{title}</h2>}
          <div className="blog-rich-text">{body}</div>
        </aside>
      )
    },
    Gallery: {
      label: 'Image gallery',
      fields: {
        images: {
          type: 'array',
          label: 'Images',
          max: 12,
          defaultItemProps: { url: '', alt: '' },
          getItemSummary: ({ alt }, index) => alt || `Image ${index + 1}`,
          arrayFields: { url: { type: 'text', label: 'Image URL' }, alt: { type: 'text', label: 'Alt text' } }
        }
      },
      defaultProps: { images: [] },
      render: ({ images, puck }) => {
        const ready = images.filter(({ url }) => blogWebUrl(url));
        return (
          <div className="my-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {ready.map(({ url, alt }, index) => <img key={index} src={blogWebUrl(url)} alt={alt} loading="lazy" className="aspect-square w-full rounded-lg object-cover" />)}
            {puck.isEditing && !ready.length && <p className="col-span-full rounded-lg border border-dashed p-4 text-sm">Add images in the gallery fields.</p>}
          </div>
        );
      }
    },
    Video: {
      fields: {
        url: { type: 'text', label: 'YouTube or Vimeo URL' },
        title: { type: 'text', label: 'Video title' }
      },
      defaultProps: { url: '', title: '' },
      render: ({ url, title, puck }) => {
        const source = blogVideoEmbed(url);
        if (puck.isEditing) {
          return <div className="my-5 rounded-lg border border-dashed p-4 text-sm">{source ? title || 'Video embed' : 'Enter a YouTube or Vimeo video URL.'}</div>;
        }
        return source && <iframe src={source} title={title || 'Embedded video'} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen className="my-5 aspect-video w-full rounded-xl border-0" />;
      }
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
        url: { type: 'text', label: 'Link URL (https://...)' },
        style: selectField('Appearance', BLOG_BLOCK_OPTIONS.Link.style)
      },
      defaultProps: { label: 'Learn more', url: '', style: 'text' },
      render: ({ label, url, style = 'text', puck }) => {
        const href = blogWebUrl(url);
        if (!href && !puck.isEditing) return null;
        return (
          <div className="my-4">
            <a href={puck.isEditing ? undefined : href} className={`font-semibold ${linkStyles[style]}`}>{label}</a>
          </div>
        );
      }
    }
  }
};
