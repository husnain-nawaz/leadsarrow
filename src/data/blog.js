export const BLOG_SLUG_MAX_LENGTH = 120;
export const BLOG_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const BLOG_HEADING_LEVELS = [2, 3, 4];

export const BLOG_BLOCK_OPTIONS = {
  Section: { tone: ['plain', 'muted', 'accent'], spacing: ['normal', 'compact', 'roomy'] },
  Columns: { ratio: ['balanced', 'wide-left', 'wide-right'] },
  Spacer: { size: ['medium', 'small', 'large'] },
  Callout: { tone: ['info', 'highlight'] },
  Link: { style: ['text', 'primary', 'secondary'] }
};

export const BLOG_DETAILS_FIELDS = {
  title: { label: 'Post title', type: 'text', maxLength: 160 },
  excerpt: { label: 'Excerpt', type: 'textarea', maxLength: 320 },
  author: { label: 'Author', type: 'text', maxLength: 100 },
  category: { label: 'Category', type: 'text', maxLength: 80 },
  tags: { label: 'Tags (comma separated)', type: 'text', maxLength: 300 },
  featuredImage: { label: 'Featured image URL', type: 'text', maxLength: 2048 },
  featuredImageAlt: { label: 'Featured image alt text', type: 'text', maxLength: 300 }
};

export const EMPTY_BLOG_DETAILS = Object.fromEntries(
  Object.keys(BLOG_DETAILS_FIELDS).map((key) => [key, ''])
);

export function blogVideoEmbed(value) {
  const source = blogWebUrl(value);
  if (!source) return undefined;
  const url = new URL(source);
  const host = url.hostname.replace(/^www\./, '');
  if (['youtube.com', 'm.youtube.com', 'youtu.be', 'youtube-nocookie.com'].includes(host)) {
    const id = host === 'youtu.be' ? url.pathname.slice(1) :
      url.pathname.startsWith('/embed/') ? url.pathname.slice(7) :
      url.pathname.startsWith('/shorts/') ? url.pathname.slice(8) : url.searchParams.get('v');
    return /^[A-Za-z0-9_-]{11}$/.test(id || '') ? `https://www.youtube-nocookie.com/embed/${id}` : undefined;
  }
  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const id = url.pathname.match(/^\/(?:video\/)?(\d{5,12})\/?$/)?.[1];
    if (id) return `https://player.vimeo.com/video/${id}`;
  }
}

export function getBlogTags(value = '') {
  return [...new Set(value.split(',').map((tag) => tag.trim()).filter(Boolean))];
}

export function blogWebUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.href;
  } catch {
    return undefined;
  }
}
