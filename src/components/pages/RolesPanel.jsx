import React, { useEffect, useState } from 'react';
import { DASHBOARD_PERMISSIONS } from '../../data/access.js';
import PasswordInput from '../PasswordInput.jsx';
import { assignRole, createStaffAccount, deleteRole, getRoles, saveRole } from '../../services/accessApi.js';

const panel = 'space-y-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950';
const input = 'mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900';
const primary = 'rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-50';
const secondary = 'rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:hover:bg-slate-800';
const emptyRole = { name: '', permissions: [] };
const emptyAccount = { name: '', email: '', password: '', roleId: '' };

function RoleOptions({ roles }) {
  return <>
    <option value="">Member · No dashboard access</option>
    {roles.map((role) => <option key={role.id} value={role.id}>{role.name}</option>)}
  </>;
}

export default function RolesPanel() {
  const [data, setData] = useState(null);
  const [view, setView] = useState('roles');
  const [roleForm, setRoleForm] = useState(null);
  const [account, setAccount] = useState(emptyAccount);
  const [assignment, setAssignment] = useState(null);
  const [search, setSearch] = useState('');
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

  const { roles, users } = data ?? { roles: [], users: [] };
  const rolesById = new Map(roles.map((role) => [role.id, role.name]));
  const members = users.filter((member) => `${member.name} ${member.email}`.toLowerCase().includes(search.trim().toLowerCase()));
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
          submit(() => saveRole(roleForm.id, roleForm), 'Role saved.', () => setRoleForm(null));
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
          {roles.map((role) => (
            <li key={role.id} className={`${panel} flex flex-wrap items-center justify-between gap-3`}>
              <div>
                <h3 className="font-semibold">{role.name}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{role.permissions.map((permission) => DASHBOARD_PERMISSIONS[permission]).join(' · ') || 'No dashboard access'}</p>
              </div>
              <div className="flex gap-2">
                <button type="button" className={secondary} disabled={pending} onClick={() => setRoleForm(role)}>Edit</button>
                <button type="button" className={secondary} disabled={pending} onClick={() => {
                  if (window.confirm(`Delete “${role.name}” and remove its dashboard access from assigned accounts?`)) {
                    submit(() => deleteRole(role.id), 'Role deleted.', () => setRoleForm(null));
                  }
                }}>Delete</button>
              </div>
            </li>
          ))}
        </ul> : <p className="text-sm text-slate-500">No custom roles yet.</p>)}
      </>}
      {data && view === 'accounts' && <>
        <h3 className="font-semibold">Assign roles to accounts</h3>
        <label className="block max-w-sm text-sm font-semibold">Find an account<input type="search" className={input} value={search} onChange={(event) => setSearch(event.target.value)} /></label>
        {!roles.length && <p className="text-sm text-slate-500 dark:text-slate-400">Create a role to grant dashboard access.</p>}
        <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
          {members.map((member) => (
            <li key={member.id} className="space-y-3 p-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-semibold">{member.name}</p>
                  <p className="break-all text-sm text-slate-500">{member.email}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {member.isSuperAdmin ? 'Superadmin · Database managed' : rolesById.get(member.roleId) || 'Member · No dashboard access'}
                  </p>
                </div>
                {!member.isSuperAdmin && assignment?.userId !== member.id && (
                  <button type="button" className={secondary} disabled={pending || !roles.length}
                    onClick={() => setAssignment({ userId: member.id, roleId: member.roleId ?? '' })}>Assign role</button>
                )}
              </div>
              {assignment?.userId === member.id && (
                <form className="flex flex-wrap items-end gap-2" onSubmit={(event) => {
                  event.preventDefault();
                  const roleId = assignment.roleId || null;
                  submit(() => assignRole(member.id, roleId), roleId ? 'Role assigned.' : 'Role removed.', () => {
                    setAssignment(null);
                    setData((current) => ({
                      ...current,
                      users: current.users.map((user) => user.id === member.id ? { ...user, roleId } : user)
                    }));
                  });
                }}>
                  <label className="block min-w-56 text-sm">
                    Role for {member.name}
                    <select className={input} value={assignment.roleId} disabled={pending}
                      onChange={(event) => setAssignment({ ...assignment, roleId: event.target.value })}>
                      <RoleOptions roles={roles} />
                    </select>
                  </label>
                  <button className={primary} disabled={pending || assignment.roleId === (member.roleId ?? '')}>Save assignment</button>
                  <button type="button" className={secondary} disabled={pending} onClick={() => setAssignment(null)}>Cancel</button>
                </form>
              )}
            </li>
          ))}
        </ul>
        {!members.length && <p className="text-sm text-slate-500">No matching accounts.</p>}
        <form className={panel} onSubmit={(event) => {
          event.preventDefault();
          submit(() => createStaffAccount({ ...account, roleId: account.roleId || null }), 'Account created.', () => setAccount(emptyAccount));
        }}>
          <h3 className="font-semibold">Create staff or member account</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-sm">Name<input className={input} autoComplete="name" value={account.name} required maxLength={255} onChange={(event) => setAccount({ ...account, name: event.target.value })} /></label>
            <label className="block text-sm">Email<input className={input} type="email" autoComplete="off" value={account.email} required maxLength={255} onChange={(event) => setAccount({ ...account, email: event.target.value })} /></label>
            <div>
              <label className="block text-sm" htmlFor="staff-initial-password">Initial password</label>
              <PasswordInput
                id="staff-initial-password"
                className={input}
                autoComplete="new-password"
                visibilityLabel="initial password"
                value={account.password}
                required
                minLength={12}
                maxLength={72}
                onChange={(event) => setAccount({ ...account, password: event.target.value })}
              />
            </div>
            <label className="block text-sm">Assigned role<select className={input} value={account.roleId} onChange={(event) => setAccount({ ...account, roleId: event.target.value })}><RoleOptions roles={roles} /></select></label>
          </div>
          <button className={primary} disabled={pending}>Create account</button>
        </form>
      </>}
    </section>
  );
}
