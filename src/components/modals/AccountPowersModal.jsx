import React, { useEffect, useState } from 'react';
import { DASHBOARD_PERMISSIONS } from '../../data/access.js';
import { getAccountPowers, saveAccountPowers } from '../../services/accessApi.js';
import AccessConfirmationModal from './AccessConfirmationModal.jsx';
import AccessDialog from './AccessDialog.jsx';

const secondary = 'rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:hover:bg-slate-800';

export default function AccountPowersModal({ account, onClose, onSaved }) {
  const [access, setAccess] = useState(null);
  const [selected, setSelected] = useState([]);
  const [attempt, setAttempt] = useState(0);
  const [reviewing, setReviewing] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    getAccountPowers(account.id, controller.signal).then((result) => {
      if (controller.signal.aborted) return;
      setAccess(result);
      setSelected(result.permissions);
    }).catch((failure) => {
      if (!controller.signal.aborted) setError(failure.message);
    });
    return () => controller.abort();
  }, [account.id, attempt]);

  const granted = selected.filter((key) => !access?.permissions.includes(key));
  const removed = access?.permissions.filter((key) => !selected.includes(key)) ?? [];

  async function confirmPowers() {
    if (!access || pending) return;
    setPending(true);
    setError('');
    try {
      await saveAccountPowers(account.id, { permissions: selected, revision: access.revision });
      onSaved();
    } catch (failure) {
      if (failure.status === 409) {
        setReviewing(false);
        setAccess(null);
      }
      setError(failure.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <AccessDialog title="Manage powers" description={`${account.name} · ${account.email}`} onClose={onClose} pending={pending}
        footer={<>
          <button type="button" className={secondary} onClick={onClose} disabled={pending}>Cancel</button>
          <button type="button" disabled={pending || !access || (!granted.length && !removed.length)}
            onClick={() => { setError(''); setReviewing(true); }}
            className="rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-50">
            Review changes
          </button>
        </>}>
        {access && (
          <fieldset disabled={pending} className="space-y-2">
            <legend className="mb-2 text-sm font-semibold">{access.role ? `Role: ${access.role.name}` : 'Member · No assigned role'}</legend>
            {Object.entries(DASHBOARD_PERMISSIONS).map(([key, label]) => {
              const withinRole = access.inherited.includes(key);
              const override = access.overrides[key];
              return (
                <label key={key} className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 p-3 dark:border-slate-700">
                  <input className="mt-0.5 accent-orange-600" type="checkbox" checked={selected.includes(key)}
                    onChange={(event) => setSelected(event.target.checked ? [...selected, key] : selected.filter((item) => item !== key))} />
                  <span>
                    <span className="block text-sm font-semibold">{label}</span>
                    <span className="block text-xs text-slate-500 dark:text-slate-400">
                      {override === false ? 'Removed for this user' : override === true ? 'Granted to this user' : withinRole ? 'Granted by role' : 'No access'}
                    </span>
                  </span>
                </label>
              );
            })}
          </fieldset>
        )}
        {!reviewing && error && (
          <div className="space-y-2">
            <p role="alert" className="text-sm text-red-700 dark:text-red-400">{error}</p>
            {!access && <button type="button" className={secondary} onClick={() => {
              setError('');
              setSelected([]);
              setAttempt((value) => value + 1);
            }}>Reload permissions</button>}
          </div>
        )}
      </AccessDialog>
      {reviewing && (
        <AccessConfirmationModal
          title={granted.length && removed.length ? 'Confirm permission changes' : granted.length ? 'Grant these powers?' : 'Remove these powers?'}
          description={`${account.name} · ${account.email}`}
          granted={granted}
          removed={removed}
          confirmLabel={granted.length && removed.length ? 'Confirm changes' : granted.length ? 'Grant powers' : 'Remove powers'}
          pending={pending}
          error={error}
          onConfirm={confirmPowers}
          onClose={() => { setReviewing(false); setError(''); }}
        />
      )}
    </>
  );
}
