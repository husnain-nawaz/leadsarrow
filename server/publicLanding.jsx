import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import LandingPageView from '../src/components/pages/LandingPageView.jsx';

const markupByTheme = new Map();

export function renderPublicLanding(template, cookie = '') {
  const light = /(?:^|;\s*)leadsarrow_theme=light(?:;|$)/.test(cookie);
  if (!markupByTheme.has(light)) {
    markupByTheme.set(light, renderToStaticMarkup(
      <div id="public-landing"><LandingPageView isDark={!light} /></div>
    ));
  }
  return template.replace(/<!-- public-landing -->[\s\S]*?<!-- \/public-landing -->/, () =>
    '<!-- public-landing -->' + markupByTheme.get(light) + '<!-- /public-landing -->'
  );
}
