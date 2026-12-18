import React, { useMemo } from 'react';
import { EMPTY_BLOG_DETAILS } from '../../data/blog.js';
import { EMPTY_PAGE_SEO } from '../../data/publicSeo.js';
import { saveBlogPostApi } from '../../services/api.js';
import { blogPuckConfig } from './blogPuckConfig.jsx';
import { blogSeoPlugin } from './BlogSeoPlugin.jsx';
import ContentEditor from './ContentEditor.jsx';

export default function BlogEditor({ post, onClose, publishedOnly = false }) {
  const path = `/blog/${post.slug}`;
  const canonical = post.canonical || new URL(path, window.location.origin).href;
  const plugins = useMemo(() => [blogSeoPlugin(canonical)], [canonical]);
  const data = {
    ...post.data,
    root: { ...post.data.root, props: { ...EMPTY_BLOG_DETAILS, seo: EMPTY_PAGE_SEO, ...post.data.root.props } }
  };
  return (
    <ContentEditor
      document={{ ...post, path, data }}
      config={blogPuckConfig}
      plugins={plugins}
      kind="Post"
      backLabel={publishedOnly ? 'Back to pages' : 'Back to posts'}
      onSave={(payload) => saveBlogPostApi(post.id, payload, publishedOnly)}
      onClose={onClose}
    />
  );
}
