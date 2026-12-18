import React from 'react';
import { DASHBOARD_PERMISSIONS } from '../../data/access.js';
import AccessDialog from './AccessDialog.jsx';

export default function AccessConfirmationModal({
  title, description, granted = [], removed = [], confirmLabel = 'Confirm changes',
  pending, error, onConfirm, onClose
}) {
  return (
    <AccessDialog title={title} description={description} onClose={onClose} pending={pending} footer={<>
      <button type="button" disabled={pending} onClick={onClose}
        className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:hover:bg-slate-800">Cancel</button>
      <button type="button" disabled={pending} onClick={onConfirm}
        className={`rounded-lg px-4 py-2 text-sm font-semibold text-white disabled:opacity-50 ${removed.length ? 'bg-rose-700 hover:bg-rose-800' : 'bg-orange-600 hover:bg-orange-700'}`}>
        {confirmLabel}
      </button>
    </>}>
      {granted.length > 0 && <section className="rounded-lg bg-emerald-50 p-3 dark:bg-emerald-950/40">
        <h3 className="text-sm font-semibold text-emerald-800 dark:text-emerald-300">Access to grant</h3>
        <ul className="mt-1 list-inside list-disc text-sm">
          {granted.map((key) => <li key={key}>{DASHBOARD_PERMISSIONS[key]}</li>)}
        </ul>
      </section>}
      {removed.length > 0 && <section className="rounded-lg bg-rose-50 p-3 dark:bg-rose-950/40">
        <h3 className="text-sm font-semibold text-rose-800 dark:text-rose-300">Access to remove</h3>
        <ul className="mt-1 list-inside list-disc text-sm">
          {removed.map((key) => <li key={key}>{DASHBOARD_PERMISSIONS[key]}</li>)}
        </ul>
      </section>}
      {error && <p role="alert" className="text-sm text-red-700 dark:text-red-400">{error}</p>}
    </AccessDialog>
  );
}
