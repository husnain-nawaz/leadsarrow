import sanitizeHtml from 'sanitize-html';
import { BLOG_BLOCK_OPTIONS, BLOG_DETAILS_FIELDS, blogVideoEmbed, blogWebUrl } from '../src/data/blog.js';
import { validatePageSeo, type PageSeo } from './seo.ts';

const blockFields = new Map(Object.entries({
  RichText: { body: 100000 },
  Heading: { text: 300 },
  Paragraph: { text: 12000 },
  Image: { url: 2048, alt: 300, caption: 500 },
  Quote: { text: 3000, attribution: 300 },
  Link: { url: 2048, label: 160 },
  Callout: { title: 200, body: 100000 },
  Video: { url: 2048, title: 200 },
  Divider: {},
  Spacer: {},
  Section: {},
  Columns: {},
  Gallery: {}
}));

const slotFields = new Map([['Section', ['body']], ['Columns', ['left', 'right']]]);
type BlogBlock = { type: string; props: Record<string, unknown> };

const richTextOptions: sanitizeHtml.IOptions = {
  allowedTags: ['p', 'br', 'h2', 'h3', 'h4', 'strong', 'b', 'em', 'i', 'u', 's', 'del', 'a', 'ul', 'ol', 'li', 'blockquote', 'code', 'pre', 'hr'],
  allowedAttributes: {
    a: ['href', 'title', 'target', 'rel'],
    ol: ['start', 'type'],
    code: ['class'],
    '*': ['style']
  },
  allowedClasses: { code: ['language-*'] },
  allowedStyles: { '*': { 'text-align': [/^(?:left|center|right|justify)$/] } },
  allowedSchemes: ['http', 'https', 'mailto', 'tel'],
  allowProtocolRelative: false,
  transformTags: {
    a: sanitizeHtml.simpleTransform('a', { rel: 'noopener noreferrer' })
  }
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

export function isText(value: unknown, maxLength: number): value is string {
  return typeof value === 'string' && value.length <= maxLength;
}

export function validateBlogDetails(value: unknown) {
  if (!isRecord(value) || !isText(value.title, BLOG_DETAILS_FIELDS.title.maxLength) || !value.title.trim()) {
    return null;
  }
  const details: Record<string, string> = {};
  for (const [field, { maxLength }] of Object.entries(BLOG_DETAILS_FIELDS)) {
    const input = value[field] ?? '';
    if (!isText(input, maxLength)) return null;
    details[field] = input.trim();
  }
  if (details.featuredImage && !blogWebUrl(details.featuredImage)) return null;
  return details;
}

function validateImages(value: unknown) {
  if (!Array.isArray(value) || value.length > 12) return null;
  const images = [];
  for (const image of value) {
    if (!isRecord(image) || !isText(image.url, 2048) || !isText(image.alt, 300)) return null;
    if (image.url && !blogWebUrl(image.url)) return null;
    images.push({ url: image.url, alt: image.alt });
  }
  return images;
}

export function validateBlocks(value: unknown, ids = new Set<string>(), level = 0): BlogBlock[] | null {
  if (!Array.isArray(value) || value.length > 100 || level > 6) return null;
  const content: BlogBlock[] = [];
  for (const block of value) {
    if (!isRecord(block) || typeof block.type !== 'string' || !isRecord(block.props)) return null;
    const fields = blockFields.get(block.type);
    const { id } = block.props;
    if (!fields || !isText(id, 128) || !/^[a-zA-Z0-9_-]+$/.test(id) || ids.size >= 100 || ids.has(id)) return null;
    ids.add(id);
    const props: Record<string, unknown> = { id };
    for (const [field, maxLength] of Object.entries(fields)) {
      const text = block.props[field];
      if (!isText(text, maxLength) || (field === 'url' && text !== '' && !blogWebUrl(text))) return null;
      props[field] = field === 'body' ? sanitizeHtml(text, richTextOptions) : text;
    }
    const options = BLOG_BLOCK_OPTIONS[block.type as keyof typeof BLOG_BLOCK_OPTIONS];
    for (const [field, choices] of Object.entries(options ?? {})) {
      const selected = block.props[field] ?? choices[0];
      if (typeof selected !== 'string' || !choices.includes(selected)) return null;
      props[field] = selected;
    }
    for (const field of slotFields.get(block.type) ?? []) {
      const children = validateBlocks(block.props[field], ids, level + 1);
      if (!children) return null;
      props[field] = children;
    }
    if (block.type === 'Gallery') {
      const images = validateImages(block.props.images);
      if (!images) return null;
      props.images = images;
    }
    if (block.type === 'Video' && props.url && !blogVideoEmbed(props.url)) return null;
    content.push({ type: block.type, props });
  }
  return content;
}

export function validatePostData(value: unknown) {
  if (!isRecord(value) || !isRecord(value.root) || !isRecord(value.root.props)) return null;
  const details = validateBlogDetails(value.root.props);
  if (!details) return null;
  const seoInput = value.root.props.seo;
  if (seoInput !== undefined && !isRecord(seoInput)) return null;
  let seo: PageSeo;
  try {
    seo = validatePageSeo(seoInput as Partial<PageSeo> ?? null);
  } catch {
    return null;
  }

  const content = validateBlocks(value.content);
  return content ? { root: { props: { ...details, seo } }, content } : null;
}

export function hasPostContent(content: BlogBlock[]): boolean {
  return content.some(({ type, props }) => {
    if (type === 'Section' || type === 'Columns') {
      return (slotFields.get(type) ?? []).some((field) => hasPostContent(props[field] as BlogBlock[]));
    }
    if (type === 'Gallery') return (props.images as { url: string }[]).some(({ url }) => url);
    if (type === 'Image' || type === 'Video') return Boolean(props.url);
    if (type === 'Link') return Boolean(props.url && (props.label as string).trim());
    if (typeof props.title === 'string' && props.title.trim()) return true;
    if (typeof props.body === 'string') {
      return Boolean(sanitizeHtml(props.body, { allowedTags: [], allowedAttributes: {} }).trim());
    }
    return typeof props.text === 'string' && Boolean(props.text.trim());
  });
}
