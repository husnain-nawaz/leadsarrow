import React, { useEffect, useId, useState } from 'react';
import { Plus } from 'lucide-react';
import { createStaffAccount, getRoles } from '../../services/accessApi.js';
import PasswordInput from '../PasswordInput.jsx';
import AccessDialog from './AccessDialog.jsx';

const primary = 'inline-flex items-center gap-1.5 rounded-lg bg-orange-600 px-3 py-2 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-50';
const secondary = 'rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:hover:bg-slate-800';
const input = 'mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900';

function CreateAccountModal({ roles, onClose, onCreated }) {
  const id = useId();
  const [account, setAccount] = useState({ name: '', email: '', password: '', roleId: '' });
  const [loadedRoles, setLoadedRoles] = useState([]);
  const [loadError, setLoadError] = useState('');
  const [retry, setRetry] = useState(0);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (roles) return;
    const controller = new AbortController();
    getRoles(controller.signal).then((result) => {
      if (!controller.signal.aborted) setLoadedRoles(result.roles);
    }).catch((failure) => {
      if (!controller.signal.aborted) setLoadError(failure.message);
    });
    return () => controller.abort();
  }, [roles, retry]);

  async function submit(event) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError('');
    try {
      await createStaffAccount({ ...account, roleId: account.roleId || null });
      onClose();
      onCreated();
    } catch (failure) {
      setError(failure.message);
      setPending(false);
    }
  }

  return (
    <AccessDialog title="Create user" onClose={onClose} pending={pending} footer={<>
      <button type="button" className={secondary} onClick={onClose} disabled={pending}>Cancel</button>
      <button type="submit" form={id} className={primary} disabled={pending}>Create user</button>
    </>}>
      <form id={id} onSubmit={submit}>
        <fieldset className="space-y-3" disabled={pending}>
          <label className="block text-sm font-semibold">Name
            <input className={input} autoComplete="name" value={account.name} required maxLength={255}
              onChange={(event) => setAccount({ ...account, name: event.target.value })} />
          </label>
          <label className="block text-sm font-semibold">Email
            <input className={input} type="email" autoComplete="off" value={account.email} required maxLength={255}
              onChange={(event) => setAccount({ ...account, email: event.target.value })} />
          </label>
          <div>
            <label htmlFor={`${id}-password`} className="block text-sm font-semibold">Initial password</label>
            <PasswordInput id={`${id}-password`} className={input} autoComplete="new-password" visibilityLabel="initial password"
              value={account.password} required minLength={12} maxLength={72}
              onChange={(event) => setAccount({ ...account, password: event.target.value })} />
          </div>
          <label className="block text-sm font-semibold">Assigned role
            <select className={input} value={account.roleId} onChange={(event) => setAccount({ ...account, roleId: event.target.value })}>
              <option value="">No assigned role</option>
              {(roles ?? loadedRoles).map((role) => <option key={role.id} value={role.id}>{role.name}</option>)}
            </select>
          </label>
          {loadError && <p role="alert" className="text-sm text-red-700 dark:text-red-400">
            {loadError} <button type="button" className="underline" onClick={() => { setLoadError(''); setRetry((value) => value + 1); }}>Retry</button>
          </p>}
          {error && <p role="alert" className="text-sm text-red-700 dark:text-red-400">{error}</p>}
        </fieldset>
      </form>
    </AccessDialog>
  );
}

export default function CreateAccountButton({ roles, onCreated }) {
  const [open, setOpen] = useState(false);
  return <>
    <button type="button" className={primary} onClick={() => setOpen(true)}>
      <Plus aria-hidden="true" className="size-4" /> New user
    </button>
    {open && <CreateAccountModal roles={roles} onClose={() => setOpen(false)} onCreated={onCreated} />}
  </>;
}
