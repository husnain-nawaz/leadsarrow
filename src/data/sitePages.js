export const PUBLIC_SITE_PAGES = {
  home: { id: 'home', label: 'Homepage', path: '/' },
  blog: { id: 'blog', label: 'Blog index', path: '/blog' }
};

export const PAGE_CONTENT_FIELDS = {
  home: {
    title: { label: 'Homepage headline', type: 'text', maxLength: 160, defaultValue: 'The High-Velocity B2B Intelligence Engine' },
    accent: { label: 'Highlighted headline', type: 'text', maxLength: 160, defaultValue: 'Built for Modern Outbound Teams' },
    description: { label: 'Homepage introduction', type: 'textarea', maxLength: 500, defaultValue: 'Filter 10M+ decision makers by intent signals, funding stages, technographics, and verified emails. Get 100 free credits refreshed every single day automatically.' }
  },
  blog: {
    title: { label: 'Blog index heading', type: 'text', maxLength: 160, defaultValue: 'LeadsArrow Blog' },
    description: { label: 'Blog introduction', type: 'textarea', maxLength: 500, defaultValue: '' }
  }
};

export function defaultPageContent(id) {
  return {
    root: { props: Object.fromEntries(Object.entries(PAGE_CONTENT_FIELDS[id]).map(([key, field]) => [key, field.defaultValue])) },
    content: []
  };
}
