import React from 'react';
import { createUsePuck } from '@puckeditor/core';
import { Search } from 'lucide-react';
import { EMPTY_PAGE_SEO } from '../../data/publicSeo.js';
import { PowerSeoPreview, SeoMetadataFields } from './PowerSeoFields.jsx';

const usePuck = createUsePuck();

function BlogSeoPanel({ canonical }) {
  const props = usePuck((state) => state.appState.data.root.props);
  const dispatch = usePuck((state) => state.dispatch);
  const seo = { ...EMPTY_PAGE_SEO, ...props.seo };
  const fallback = { title: props.title, description: props.excerpt, imageUrl: props.featuredImage };

  function change(field, value) {
    dispatch({
      type: 'setData',
      data: (previous) => ({
        root: { ...previous.root, props: {
          ...previous.root.props,
          seo: { ...EMPTY_PAGE_SEO, ...previous.root.props.seo, [field]: value }
        } }
      })
    });
  }

  return (
    <div className="space-y-3 p-3 text-slate-900 dark:text-slate-100">
      <p className="break-all text-xs text-slate-600 dark:text-slate-400">{canonical}</p>
      <SeoMetadataFields value={seo} onChange={change} fallback={fallback} />
      <PowerSeoPreview value={seo} fallback={fallback} url={canonical} />
    </div>
  );
}

export function blogSeoPlugin(canonical) {
  return {
    name: 'power-seo',
    label: 'Power SEO',
    icon: <Search aria-hidden="true" size={18} />,
    render: () => <BlogSeoPanel canonical={canonical} />
  };
}
