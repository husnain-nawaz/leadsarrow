import React from 'react';
import { Render } from '@puckeditor/core/rsc';
import { sitePagePuckConfig } from './sitePagePuckConfig.jsx';

const configs = { home: sitePagePuckConfig('home'), blog: sitePagePuckConfig('blog') };

export function readPageLayout(id) {
  const payload = document.getElementById('published-page-layout');
  if (payload?.dataset.page !== id) return null;
  try {
    return JSON.parse(payload.textContent);
  } catch {
    return null;
  }
}

export default function PublicPageBlocks({ id, data }) {
  return data?.content?.length ? <Render config={configs[id]} data={data} /> : null;
}
