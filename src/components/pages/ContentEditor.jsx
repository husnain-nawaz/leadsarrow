import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { Puck, Render } from '@puckeditor/core';
import '@puckeditor/core/puck.css';
import { AlertTriangle, ArrowLeft, ExternalLink, Eye } from 'lucide-react';
import useBodyScrollLock from '../../hooks/useBodyScrollLock.js';

const viewports = [
  { width: 390, label: 'Mobile' },
  { width: 768, label: 'Tablet' },
  { width: 1280, label: 'Desktop' },
  { width: '100%', label: 'Full width' }
];

function comparableData(data) {
  return JSON.stringify([data.root.props, data.content]);
}

export default function ContentEditor({ document, config, plugins, kind, backLabel, onSave, onClose }) {
  const dialog = useRef(null);
  const previewDialog = useRef(null);
  const discardDialog = useRef(null);
  const discardId = useId();
  const [initialData] = useState(document.data);
  const editorData = useRef(initialData);
  const savedData = useRef(comparableData(initialData));
  const revision = useRef(document.revision);
  const savingRef = useRef(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [published, setPublished] = useState(document.isPublic || Boolean(document.publishedAt));
  const [previewData, setPreviewData] = useState(null);
  useBodyScrollLock(true);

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
    if (comparableData(editorData.current) !== savedData.current) {
      if (!discardDialog.current.open) discardDialog.current.showModal();
      return;
    }
    onClose();
  }

  async function save(data, publish) {
    if (savingRef.current) return;
    savingRef.current = true;
    setSaving(true);
    setMessage('');
    setError('');
    try {
      const updated = await onSave({ data, revision: revision.current, publish });
      revision.current = updated.revision;
      savedData.current = comparableData(data);
      setMessage(publish ? `${kind} published.` : 'Draft saved.');
      if (publish) setPublished(true);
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
      aria-label={`${kind} Puck Editor`}
      onCancel={(event) => { event.preventDefault(); requestClose(); }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-white text-slate-900"
    >
      <div className="flex h-full flex-col">
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <button type="button" onClick={requestClose} disabled={saving} className="inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-semibold hover:bg-slate-200 disabled:opacity-50">
              <ArrowLeft aria-hidden="true" size={16} /> {backLabel}
            </button>
            <span className="hidden truncate text-xs text-slate-500 md:inline">{document.path}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {message && <span role="status" className="text-xs font-medium text-emerald-700">{message}</span>}
            {published && (
              <a href={document.path} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-orange-700 hover:underline">
                View {kind.toLowerCase()} <ExternalLink aria-hidden="true" size={13} />
              </a>
            )}
            <button
              type="button"
              disabled={saving}
              onClick={() => {
                setPreviewData(editorData.current);
                previewDialog.current.showModal();
              }}
              className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-semibold hover:bg-slate-200 disabled:opacity-50"
            >
              <Eye aria-hidden="true" size={16} /> Preview draft
            </button>
            <button type="button" disabled={saving} onClick={() => save(editorData.current, false)} className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold hover:bg-slate-100 disabled:opacity-50">
              {saving ? 'Saving…' : 'Save draft'}
            </button>
          </div>
        </div>
        {error && <p role="alert" className="shrink-0 border-b border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">{error}</p>}
        <div className="min-h-0 flex-1">
          <Puck
            config={config}
            data={initialData}
            headerTitle="Puck Editor"
            headerPath={document.path}
            height="100%"
            plugins={plugins}
            viewports={viewports}
            dnd={{ enableDragHandle: true }}
            onChange={(data) => { editorData.current = data; }}
            onPublish={(data) => save(data, true)}
          />
        </div>
      </div>
      <dialog
        ref={previewDialog}
        aria-label="Draft preview"
        onClose={() => setPreviewData(null)}
        onCancel={(event) => event.stopPropagation()}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100"
      >
        <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3 dark:border-slate-800 dark:bg-slate-950">
          <h2 className="text-sm font-semibold">Draft preview</h2>
          <button type="button" onClick={() => previewDialog.current.close()} className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-semibold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800">
            Back to editor
          </button>
        </div>
        {previewData && <article><Render config={config} data={previewData} /></article>}
      </dialog>
      <dialog
        ref={discardDialog}
        aria-labelledby={`${discardId}-title`}
        aria-describedby={`${discardId}-message`}
        onCancel={(event) => event.stopPropagation()}
        className="fixed inset-0 m-auto w-[calc(100%_-_2rem)] max-w-md rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/65 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
      >
        <div className="flex items-start gap-3 px-5 pb-4 pt-5">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
            <AlertTriangle aria-hidden="true" size={19} />
          </div>
          <div>
            <h2 id={`${discardId}-title`} className="font-display text-base font-bold">Discard unsaved changes?</h2>
            <p id={`${discardId}-message`} className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Your changes since the last save will be lost.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap justify-end gap-2 border-t border-slate-200 bg-slate-50 px-5 py-4 dark:border-slate-800 dark:bg-slate-950/40">
          <button type="button" onClick={() => discardDialog.current.close()}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-orange-500 dark:border-slate-700 dark:hover:bg-slate-800">
            Keep editing
          </button>
          <button type="button" onClick={() => {
            discardDialog.current.close();
            onClose();
          }} className="rounded-lg bg-rose-600 px-3 py-2 text-sm font-semibold text-white hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-rose-500">
            Discard changes
          </button>
        </div>
      </dialog>
    </dialog>
  );
}
