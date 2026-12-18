import React, { useEffect, useState } from 'react';
import { DASHBOARD_PERMISSIONS, isDatabaseSuperadmin } from '../../data/access.js';
import AccessConfirmationModal from '../modals/AccessConfirmationModal.jsx';
import AccountPowersModal from '../modals/AccountPowersModal.jsx';
import CreateAccountButton from '../modals/CreateAccountButton.jsx';
import { assignRole, deleteRole, getRoles, saveRole } from '../../services/accessApi.js';

const panel = 'space-y-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950';
const input = 'mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900';
const primary = 'rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-50';
const secondary = 'rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:hover:bg-slate-800';
const emptyRole = { name: '', permissions: [] };

export default function RolesPanel() {
  const [data, setData] = useState(null);
  const [view, setView] = useState('roles');
  const [roleForm, setRoleForm] = useState(null);
  const [assignment, setAssignment] = useState(null);
  const [powerAccount, setPowerAccount] = useState(null);
  const [confirmation, setConfirmation] = useState(null);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [pending, setPending] = useState(false);
  const [reload, setReload] = useState(0);
  const [error, setError] = useState('');
  const [loadError, setLoadError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    getRoles(controller.signal).then((result) => {
      if (!controller.signal.aborted) {
        setData(result);
        setLoadError('');
      }
    }).catch((failure) => { if (!controller.signal.aborted) setLoadError(failure.message); });
    return () => controller.abort();
  }, [reload]);

  async function submit(operation, message, onSuccess) {
    setPending(true);
    setError('');
    setNotice('');
    try {
      await operation();
      onSuccess?.();
      setNotice(message);
      setReload((value) => value + 1);
    } catch (failure) {
      setError(failure.message);
    } finally {
      setPending(false);
    }
  }

  function openView(nextView) {
    setView(nextView);
    setAssignment(null);
    setError('');
    setNotice('');
  }

  function resetFilters(roleId = 'all') {
    setSearch('');
    setRoleFilter(roleId);
    setStatusFilter('all');
  }

  function confirmDelete(role) {
    setError('');
    setConfirmation({
      title: 'Delete this role?',
      description: `Delete ${role.name} from the list of available roles.`,
      confirmLabel: 'Delete role',
      operation: async () => {
        try {
          await deleteRole(role.id);
        } catch (failure) {
          if (failure.status === 409) setReload((value) => value + 1);
          throw failure;
        }
      },
      notice: 'Role deleted.',
      onSuccess: () => {
        setRoleForm(null);
        setData((current) => ({ ...current, roles: current.roles.filter(({ id }) => id !== role.id) }));
        if (roleFilter === role.id) setRoleFilter('all');
      }
    });
  }

  const { roles, users } = data ?? { roles: [], users: [] };
  const rolesById = new Map(roles.map((role) => [role.id, role]));
  const assignedCounts = new Map();
  for (const { roleId } of users) {
    if (roleId) assignedCounts.set(roleId, (assignedCounts.get(roleId) ?? 0) + 1);
  }
  const query = search.trim().toLowerCase();
  const members = users.filter((member) => {
    const role = isDatabaseSuperadmin(member) ? 'superadmin' : (member.roleId ?? 'unassigned');
    const status = Number(member.isDeactivated) === 1 ? 'deactivated' : 'active';
    return (roleFilter === 'all' || roleFilter === role) && (statusFilter === 'all' || statusFilter === status)
      && `${member.name} ${member.email}`.toLowerCase().includes(query);
  });
  return (
    <section className="mx-auto max-w-5xl space-y-4">
      <h2 className="font-display text-2xl font-bold">Roles and access</h2>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Role management">
        {[['roles', 'Roles'], ['accounts', 'Accounts']].map(([id, label]) => (
          <button key={id} type="button" className={view === id ? primary : secondary} aria-pressed={view === id} disabled={pending}
            onClick={() => openView(id)}>{label}</button>
        ))}
      </div>
      {notice && <p role="status" className="text-sm text-emerald-700 dark:text-emerald-400">{notice}</p>}
      {loadError && <p role="alert" className="text-sm text-red-700 dark:text-red-400">{loadError} <button type="button" className="underline" onClick={() => { setLoadError(''); setReload((value) => value + 1); }}>Retry</button></p>}
      {error && <p role="alert" className="text-sm text-red-700 dark:text-red-400">{error}</p>}
      {view === 'roles' && <>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-slate-500 dark:text-slate-400">Create a role with the dashboard features its users can access.</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={primary} onClick={() => setRoleForm(emptyRole)} disabled={pending}>New role</button>
            <button type="button" className={secondary} onClick={() => openView('accounts')} disabled={pending}>Assign roles</button>
          </div>
        </div>
        {roleForm && <form className={panel} onSubmit={(event) => {
          event.preventDefault();
          const before = rolesById.get(roleForm.id)?.permissions ?? [];
          const granted = roleForm.permissions.filter((permission) => !before.includes(permission));
          const removed = before.filter((permission) => !roleForm.permissions.includes(permission));
          const save = () => saveRole(roleForm.id, roleForm);
          const close = () => setRoleForm(null);
          if (roleForm.id && (granted.length || removed.length)) {
            setError('');
            setConfirmation({
              title: 'Change role permissions?',
              description: `Accounts assigned to ${roleForm.name} will inherit the updated permissions.`,
              granted, removed, operation: save, notice: 'Role saved.', onSuccess: close
            });
          } else {
            submit(save, 'Role saved.', close);
          }
        }}>
          <h3 className="font-semibold">{roleForm.id ? 'Edit role' : 'Create role'}</h3>
          <label className="block text-sm font-semibold">Role name
            <input className={input} value={roleForm.name} required maxLength={64} onChange={(event) => setRoleForm({ ...roleForm, name: event.target.value })} />
          </label>
          <fieldset className="grid gap-2 sm:grid-cols-2">
            <legend className="mb-2 text-sm font-semibold">Dashboard feature access</legend>
            {Object.entries(DASHBOARD_PERMISSIONS).map(([key, label]) => <label key={key} className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={roleForm.permissions.includes(key)} onChange={(event) =>
                setRoleForm({ ...roleForm, permissions: event.target.checked ? [...roleForm.permissions, key] : roleForm.permissions.filter((permission) => permission !== key) })} />
              {label}
            </label>)}
          </fieldset>
          <div className="flex flex-wrap gap-2">
            <button className={primary} disabled={pending}>Save role</button>
            <button type="button" className={secondary} onClick={() => setRoleForm(null)} disabled={pending}>Cancel</button>
          </div>
        </form>}
        {data && (roles.length ? <ul className="grid gap-3">
          {roles.map((role) => {
            const assigned = assignedCounts.get(role.id) ?? 0;
            return <li key={role.id} className={`${panel} flex flex-wrap items-center justify-between gap-3`}>
              <div>
                <h3 className="font-semibold">{role.name}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{role.permissions.map((permission) => DASHBOARD_PERMISSIONS[permission]).join(' · ') || 'No dashboard access'}</p>
                {assigned > 0 && <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Unassign this role from {assigned} {assigned === 1 ? 'account' : 'accounts'} before deleting it.
                </p>}
              </div>
              <div className="flex flex-wrap gap-2">
                {assigned > 0 && <button type="button" className={secondary} disabled={pending} onClick={() => {
                  resetFilters(role.id);
                  openView('accounts');
                }}>View assigned accounts</button>}
                <button type="button" className={secondary} disabled={pending} onClick={() => setRoleForm(role)}>Edit</button>
                <button type="button" className={secondary} disabled={pending || assigned > 0} onClick={() => confirmDelete(role)}>Delete</button>
              </div>
            </li>;
          })}
        </ul> : <p className="text-sm text-slate-500">No custom roles yet.</p>)}
      </>}
      {data && view === 'accounts' && <>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-semibold">Assign roles to accounts</h3>
          <CreateAccountButton roles={roles} onCreated={() => {
            resetFilters();
            setNotice('Account created.');
            setReload((value) => value + 1);
          }} />
        </div>
        <div className="grid items-end gap-3 sm:grid-cols-[2fr_1fr_1fr_auto]">
          <label className="block text-sm font-semibold">Find an account
            <input type="search" className={input} value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Name or email" />
          </label>
          <label className="block text-sm font-semibold">Role
            <select className={input} value={roleFilter} onChange={(event) => setRoleFilter(event.target.value)}>
              <option value="all">All roles</option>
              <option value="unassigned">No assigned role</option>
              <option value="superadmin">Superadmin</option>
              {roles.map((role) => <option key={role.id} value={role.id}>{role.name}</option>)}
            </select>
          </label>
          <label className="block text-sm font-semibold">Account status
            <select className={input} value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="deactivated">Deactivated</option>
            </select>
          </label>
          {(search || roleFilter !== 'all' || statusFilter !== 'all') && <button type="button" className={secondary}
            onClick={() => resetFilters()}>Clear filters</button>}
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400">{members.length} of {users.length} accounts</p>
        {!roles.length && <p className="text-sm text-slate-500 dark:text-slate-400">Create a role to grant dashboard access.</p>}
        {members.length > 0 && <ul aria-label="Role accounts" className="divide-y divide-slate-200 rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
          {members.map((member) => (
            <li key={member.id} className="space-y-3 p-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-semibold">{member.name}</p>
                  <p className="break-all text-sm text-slate-500">{member.email}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {isDatabaseSuperadmin(member) ? 'Superadmin · Database managed' : rolesById.get(member.roleId)?.name || 'Member'}
                    {Number(member.isDeactivated) === 1 && ' · Deactivated'}
                  </p>
                </div>
                {!isDatabaseSuperadmin(member) && (
                  <div className="flex flex-wrap gap-2">
                    <button type="button" className={secondary} disabled={pending}
                      onClick={() => setPowerAccount(member)}>Manage powers</button>
                    {assignment?.userId !== member.id && (
                      <button type="button" className={secondary} disabled={pending || !roles.length}
                        onClick={() => setAssignment({ userId: member.id, roleId: member.roleId ?? '' })}>Assign role</button>
                    )}
                  </div>
                )}
              </div>
              {assignment?.userId === member.id && (
                <form className="flex flex-wrap items-end gap-2" onSubmit={(event) => {
                  event.preventDefault();
                  const roleId = assignment.roleId || null;
                  const role = rolesById.get(roleId);
                  const previous = rolesById.get(member.roleId);
                  setError('');
                  setConfirmation({
                    title: role ? 'Assign this role?' : 'Remove the assigned role?',
                    description: role
                      ? `${member.name} will inherit permissions from ${role.name}.`
                      : `${member.name} will lose the permissions they inherit from ${previous?.name ?? 'their current role'}.`,
                    confirmLabel: role ? 'Assign role' : 'Remove role',
                    operation: () => assignRole(member.id, roleId),
                    notice: role ? 'Role assigned.' : 'Role removed.',
                    onSuccess: () => {
                      setAssignment(null);
                      setData((current) => ({
                        ...current,
                        users: current.users.map((user) => user.id === member.id ? { ...user, roleId } : user)
                      }));
                    }
                  });
                }}>
                  <label className="block min-w-56 text-sm">
                    Role for {member.name}
                    <select className={input} value={assignment.roleId} disabled={pending}
                      onChange={(event) => setAssignment({ ...assignment, roleId: event.target.value })}>
                      <option value="">No assigned role</option>
                      {roles.map((role) => <option key={role.id} value={role.id}>{role.name}</option>)}
                    </select>
                  </label>
                  <button className={primary} disabled={pending || assignment.roleId === (member.roleId ?? '')}>Save assignment</button>
                  <button type="button" className={secondary} disabled={pending} onClick={() => setAssignment(null)}>Cancel</button>
                </form>
              )}
            </li>
          ))}
        </ul>}
        {!members.length && <p className="text-sm text-slate-500">No matching accounts.</p>}
      </>}
      {powerAccount && <AccountPowersModal account={powerAccount} onClose={() => setPowerAccount(null)} onSaved={() => {
        setPowerAccount(null);
        setNotice('Account permissions updated.');
      }} />}
      {confirmation && <AccessConfirmationModal
        title={confirmation.title}
        description={confirmation.description}
        granted={confirmation.granted}
        removed={confirmation.removed}
        confirmLabel={confirmation.confirmLabel}
        pending={pending}
        error={error}
        onClose={() => { setConfirmation(null); setError(''); }}
        onConfirm={() => submit(confirmation.operation, confirmation.notice, () => {
          confirmation.onSuccess?.();
          setConfirmation(null);
        })}
      />}
    </section>
  );
}
