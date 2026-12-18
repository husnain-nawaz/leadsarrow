import React, { useEffect, useState } from 'react';
import { assignRole, getAccountRole } from '../../services/accessApi.js';
import AccessConfirmationModal from './AccessConfirmationModal.jsx';
import AccessDialog from './AccessDialog.jsx';

const secondary = 'rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:hover:bg-slate-800';

export default function AccountRoleModal({ account, onClose, onSaved }) {
  const [assignment, setAssignment] = useState(null);
  const [selectedId, setSelectedId] = useState('');
  const [retry, setRetry] = useState(0);
  const [reviewing, setReviewing] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    getAccountRole(account.id, controller.signal).then((result) => {
      if (controller.signal.aborted) return;
      setAssignment(result);
      setSelectedId(result.roleId ?? '');
    }).catch((failure) => {
      if (!controller.signal.aborted) setError(failure.message);
    });
    return () => controller.abort();
  }, [account.id, retry]);

  const currentRole = assignment?.roles.find((role) => role.id === assignment.roleId);
  const selectedRole = assignment?.roles.find((role) => role.id === selectedId);

  async function save() {
    if (!assignment || pending) return;
    setPending(true);
    setError('');
    const roleId = selectedRole?.id ?? null;
    try {
      await assignRole(account.id, roleId, assignment.roleId);
      onSaved(roleId);
    } catch (failure) {
      if (failure.status === 404 || failure.status === 409) {
        setReviewing(false);
        setAssignment(null);
        setSelectedId('');
      }
      setError(failure.message);
    } finally {
      setPending(false);
    }
  }

  return <>
    <AccessDialog title="Manage powers" description={`${account.name} · ${account.email}`} onClose={onClose} pending={pending} footer={<>
      <button type="button" className={secondary} onClick={onClose} disabled={pending}>Cancel</button>
      <button type="button" disabled={!assignment || (selectedId || null) === assignment.roleId}
        onClick={() => { setError(''); setReviewing(true); }}
        className="rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-50">
        Review assignment
      </button>
    </>}>
      <label className="block text-sm font-semibold">Assigned role
        <select value={selectedId} onChange={(event) => setSelectedId(event.target.value)} disabled={!assignment}
          className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900">
          <option value="">No assigned role</option>
          {assignment?.roles.map((role) => <option key={role.id} value={role.id}>{role.name}</option>)}
        </select>
      </label>
      {!reviewing && error && <div className="space-y-2">
        <p role="alert" className="text-sm text-red-700 dark:text-red-400">{error}</p>
        {!assignment && <button type="button" className={secondary} onClick={() => {
          setError('');
          setRetry((value) => value + 1);
        }}>Reload roles</button>}
      </div>}
    </AccessDialog>
    {reviewing && <AccessConfirmationModal
      title={selectedRole ? (currentRole ? 'Change the assigned role?' : 'Assign this role?') : 'Remove the assigned role?'}
      description={selectedRole
        ? (currentRole ? `Replace ${currentRole.name} with ${selectedRole.name} for ${account.name}.` : `Assign ${selectedRole.name} to ${account.name}.`)
        : `Remove ${currentRole?.name ?? 'the current role'} from ${account.name}.`}
      confirmLabel={selectedRole ? 'Assign role' : 'Remove role'}
      pending={pending}
      error={error}
      onConfirm={save}
      onClose={() => { setReviewing(false); setError(''); }}
    />}
  </>;
}
