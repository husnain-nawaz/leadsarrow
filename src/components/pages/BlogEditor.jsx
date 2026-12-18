import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Puck } from '@puckeditor/core';
import '@puckeditor/core/puck.css';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { saveBlogPostApi } from '../../services/api.js';
import { blogPuckConfig } from './blogPuckConfig.jsx';

function comparableData(data) {
  return JSON.stringify([data.root.props, data.content]);
}

export default function BlogEditor({ post, onClose }) {
  const dialog = useRef(null);
  const editorData = useRef(post.data);
  const savedData = useRef(comparableData(post.data));
  const revision = useRef(post.revision);
  const savingRef = useRef(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [justPublished, setJustPublished] = useState(false);

  useLayoutEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  useEffect(() => {
    function warnBeforeLeaving(event) {
      if (savingRef.current || comparableData(editorData.current) !== savedData.current) {
        event.preventDefault();
        event.returnValue = '';
      }
    }
    window.addEventListener('beforeunload', warnBeforeLeaving);
    return () => window.removeEventListener('beforeunload', warnBeforeLeaving);
  }, []);

  function requestClose() {
    if (savingRef.current) return;
    if (comparableData(editorData.current) !== savedData.current && !window.confirm('Discard unsaved changes to this post?')) return;
    onClose();
  }

  async function save(data, publish) {
    if (savingRef.current) return;
    savingRef.current = true;
    setSaving(true);
    setMessage('');
    setError('');
    try {
      const updated = await saveBlogPostApi(post.id, { data, revision: revision.current, publish });
      revision.current = updated.revision;
      savedData.current = comparableData(data);
      setMessage(publish ? 'Post published.' : 'Draft saved.');
      if (publish) setJustPublished(true);
    } catch (failure) {
      setError(failure.message);
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  }

  return (
    <dialog
      ref={dialog}
      aria-label="Blog Puck Editor"
      onCancel={(event) => { event.preventDefault(); requestClose(); }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-white text-slate-900"
    >
      <div className="flex h-full flex-col">
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <button type="button" onClick={requestClose} disabled={saving} className="inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-semibold hover:bg-slate-200 disabled:opacity-50">
              <ArrowLeft aria-hidden="true" size={16} /> Back to posts
            </button>
            <span className="hidden truncate text-xs text-slate-500 md:inline">/blog/{post.slug}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {message && <span role="status" className="text-xs font-medium text-emerald-700">{message}</span>}
            {justPublished && (
              <a href={`/blog/${post.slug}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-orange-700 hover:underline">
                View post <ExternalLink aria-hidden="true" size={13} />
              </a>
            )}
            <button type="button" disabled={saving} onClick={() => save(editorData.current, false)} className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold hover:bg-slate-100 disabled:opacity-50">
              {saving ? 'Saving…' : 'Save draft'}
            </button>
          </div>
        </div>
        {error && <p role="alert" className="shrink-0 border-b border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">{error}</p>}
        <div className="min-h-0 flex-1">
          <Puck
            config={blogPuckConfig}
            data={post.data}
            headerTitle="Puck Editor"
            height="100%"
            onChange={(data) => { editorData.current = data; }}
            onPublish={(data) => save(data, true)}
          />
        </div>
      </div>
    </dialog>
  );
}
