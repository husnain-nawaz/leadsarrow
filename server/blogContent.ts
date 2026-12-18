import sanitizeHtml from 'sanitize-html';
import { BLOG_DETAILS_FIELDS, blogWebUrl } from '../src/data/blog.js';

const blockFields = new Map(Object.entries({
  RichText: { body: 100000 },
  Heading: { text: 300 },
  Paragraph: { text: 12000 },
  Image: { url: 2048, alt: 300, caption: 500 },
  Quote: { text: 3000, attribution: 300 },
  Link: { url: 2048, label: 160 }
}));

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

export function validatePostData(value: unknown) {
  if (!isRecord(value) || !isRecord(value.root)) return null;
  const details = validateBlogDetails(value.root.props);
  if (!details || !Array.isArray(value.content) || value.content.length > 100) return null;

  const content = [];
  const ids = new Set<string>();
  for (const block of value.content) {
    if (!isRecord(block) || typeof block.type !== 'string' || !isRecord(block.props)) return null;
    const fields = blockFields.get(block.type);
    const { id } = block.props;
    if (!fields || !isText(id, 128) || !/^[a-zA-Z0-9_-]+$/.test(id) || ids.has(id)) return null;
    const props: Record<string, string> = { id };
    for (const [field, maxLength] of Object.entries(fields)) {
      const text = block.props[field];
      if (!isText(text, maxLength) || (field === 'url' && text !== '' && !blogWebUrl(text))) return null;
      props[field] = field === 'body' ? sanitizeHtml(text, richTextOptions) : text;
    }
    ids.add(id);
    content.push({ type: block.type, props });
  }

  return { root: { props: details }, content };
}

export function hasPostContent(content: { type: string; props: Record<string, string> }[]) {
  return content.some(({ type, props }) => {
    if (type === 'RichText') {
      const text = sanitizeHtml(props.body, { allowedTags: [], allowedAttributes: {} });
      return Boolean(text.trim());
    }
    if (type === 'Image') return Boolean(props.url);
    if (type === 'Link') return Boolean(props.url && props.label.trim());
    return Boolean(props.text.trim());
  });
}
