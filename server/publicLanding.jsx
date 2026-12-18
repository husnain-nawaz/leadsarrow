import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import LandingPageView from '../src/components/pages/LandingPageView.jsx';

const markupByTheme = new Map();

/**
 * @param {string} template
 * @param {string} [cookie]
 * @param {import('./pageContent.ts').PageContent | null} [layout]
 */
export function renderPublicLanding(template, cookie = '', layout = null) {
  const light = /(?:^|;\s*)leadsarrow_theme=light(?:;|$)/.test(cookie);
  if (layout) {
    return template.replace(/<!-- public-landing -->[\s\S]*?<!-- \/public-landing -->/, () =>
      renderToStaticMarkup(<div id="public-landing"><LandingPageView isDark={!light} layout={layout} /></div>));
  }
  if (!markupByTheme.has(light)) {
    markupByTheme.set(light, renderToStaticMarkup(
      <div id="public-landing"><LandingPageView isDark={!light} /></div>
    ));
  }
  return template.replace(/<!-- public-landing -->[\s\S]*?<!-- \/public-landing -->/, () =>
    '<!-- public-landing -->' + markupByTheme.get(light) + '<!-- /public-landing -->'
  );
}
