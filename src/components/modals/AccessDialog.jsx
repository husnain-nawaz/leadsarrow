import React, { useId, useLayoutEffect, useRef } from 'react';
import useBodyScrollLock from '../../hooks/useBodyScrollLock.js';

export default function AccessDialog({ title, description, children, footer, onClose, pending = false }) {
  const dialog = useRef(null);
  const id = useId();
  useBodyScrollLock(true);

  useLayoutEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={`${id}-title`}
      aria-describedby={description ? `${id}-description` : undefined}
      onCancel={(event) => {
        event.preventDefault();
        event.stopPropagation();
        if (!pending) onClose();
      }}
      className="fixed inset-0 m-auto w-[calc(100%_-_2rem)] max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/65 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex max-h-[calc(100dvh_-_2rem)] flex-col">
        <header className="shrink-0 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <h2 id={`${id}-title`} className="font-display text-lg font-bold">{title}</h2>
          {description && <p id={`${id}-description`} className="mt-1 text-sm text-slate-600 dark:text-slate-300">{description}</p>}
        </header>
        <div className="min-h-0 space-y-3 overflow-y-auto overscroll-contain px-5 py-4">{children}</div>
        <footer className="flex shrink-0 flex-wrap justify-end gap-2 border-t border-slate-200 bg-slate-50 px-5 py-4 dark:border-slate-800 dark:bg-slate-950/40">
          {footer}
        </footer>
      </div>
    </dialog>
  );
}
