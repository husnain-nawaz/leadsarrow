import React, { useMemo } from 'react';
import { Search } from 'lucide-react';
import { saveAdminPageApi } from '../../services/api.js';
import ContentEditor from './ContentEditor.jsx';
import { PublicPageSeoForm } from './SeoSettingsPanel.jsx';
import { sitePagePuckConfig } from './sitePagePuckConfig.jsx';

export default function SitePageEditor({ page, canEditSeo, onClose }) {
  const config = useMemo(() => sitePagePuckConfig(page.id, true), [page.id]);
  const plugins = useMemo(() => canEditSeo ? [{
    name: 'power-seo',
    label: 'Power SEO',
    icon: <Search aria-hidden="true" size={18} />,
    render: () => <div className="p-3"><PublicPageSeoForm page={page} /></div>
  }] : [], [page, canEditSeo]);

  return (
    <ContentEditor
      document={{ ...page, isPublic: true }}
      config={config}
      plugins={plugins}
      kind="Page"
      backLabel="Back to pages"
      onSave={(update) => saveAdminPageApi(page.id, update)}
      onClose={onClose}
    />
  );
}
