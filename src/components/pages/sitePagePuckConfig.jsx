import React from 'react';
import { PAGE_CONTENT_FIELDS, defaultPageContent } from '../../data/sitePages.js';
import { blogPuckConfig } from './blogPuckConfig.jsx';

export function sitePagePuckConfig(id, preview = false) {
  return {
    ...blogPuckConfig,
    root: {
      fields: Object.fromEntries(Object.entries(PAGE_CONTENT_FIELDS[id]).map(([key, { label, type }]) => [key, { label, type }])),
      defaultProps: defaultPageContent(id).root.props,
      render: ({ children, title, accent, description }) => (
        <div className="mx-auto max-w-6xl px-5 py-6 sm:px-8">
          {preview && (
            <header className="mb-6 space-y-3">
              <h1 className="text-3xl font-extrabold">{title}{accent && <span className="block text-orange-600">{accent}</span>}</h1>
              {description && <p className="text-slate-600 dark:text-slate-300">{description}</p>}
            </header>
          )}
          {children}
        </div>
      )
    }
  };
}
