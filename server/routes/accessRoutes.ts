import { randomUUID } from 'node:crypto';
import bcrypt from 'bcryptjs';
import { Router, type Request, type Response } from 'express';
import { QueryFailedError, type EntityManager } from 'typeorm';
import { isDatabaseSuperadmin } from '../../src/data/access.js';
import { dashboardPermissions, getDashboardAccess, permissionKeys } from '../accessStore.ts';
import { isRetiredDemoPassword, requireSuperAdminMiddleware } from '../auth.ts';
import { getDataSource } from '../dataSource.ts';
import { User } from '../entities/User.ts';

export const rolesRouter = Router();
class AccessError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

function action(operation: (req: Request) => Promise<unknown>, { status = 200, failure = 'Could not save the change. Try again.' } = {}) {
  return async (req: Request, res: Response) => {
    try {
      res.status(status).json(await operation(req));
    } catch (error) {
      if (error instanceof AccessError) return res.status(error.status).json({ error: error.message });
      if (error instanceof QueryFailedError && 'code' in error.driverError && error.driverError.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({ error: 'That role name or email already exists.' });
      }
      console.error('[Roles]', error instanceof Error ? error.message : error);
      res.status(500).json({ error: failure });
    }
  };
}

function privateResponse(_req: Request, res: Response, next: () => void) {
  res.set('Cache-Control', 'no-store');
  next();
}

function text(value: unknown, field: string, max: number) {
  if (typeof value !== 'string' || value.trim().length > max || !value.trim()) {
    throw new AccessError(400, `Enter a valid ${field} (up to ${max} characters).`);
  }
  return value.trim();
}

function roleInput(body: Request['body']) {
  const name = text(body?.name, 'role name', 64);
  if (name.toLowerCase().replace(/[^a-z0-9]/g, '') === 'superadmin') {
    throw new AccessError(400, 'Superadmin is reserved for database-managed accounts.');
  }
  return { name, permissions: JSON.stringify(validatePermissions(body?.permissions)) };
}

function validatePermissions(input: unknown) {
  const permissions = dashboardPermissions(input);
  if (!Array.isArray(input) || permissions.length !== input.length) {
    throw new AccessError(400, 'Select valid dashboard permissions.');
  }
  return [...new Set(permissions)];
}

async function checkRole(manager: EntityManager, roleId: unknown) {
  if (roleId === null) return null;
  const id = text(roleId, 'role', 36);
  const [role] = await manager.query('SELECT id FROM dashboard_roles WHERE id = ? FOR UPDATE', [id]);
  if (!role) throw new AccessError(404, 'Role not found.');
  return id;
}

async function checkAccount(manager: EntityManager, userId: string, lock = false) {
  const user = await manager.findOne(User, {
    where: { id: userId },
    ...(lock ? { lock: { mode: 'pessimistic_write' as const } } : {})
  });
  if (!user) throw new AccessError(404, 'Account not found.');
  if (isDatabaseSuperadmin(user)) throw new AccessError(403, 'Superadmin access is managed in the database.');
  return user;
}

async function assignRole(manager: EntityManager, user: User, roleId: unknown) {
  const id = await checkRole(manager, roleId);
  if (id === null) {
    await manager.query('DELETE FROM account_roles WHERE user_id = ?', [user.id]);
  } else {
    await manager.query(`
      INSERT INTO account_roles (user_id, role_id) VALUES (?, ?)
      ON DUPLICATE KEY UPDATE role_id = ?
    `, [user.id, id, id]);
  }
}

rolesRouter.use(privateResponse, requireSuperAdminMiddleware);
rolesRouter.get('/', action(async () => {
  const db = await getDataSource();
  // The existing users table and newer assignment table can have different ID collations.
  const [roles, accounts, assignments] = await Promise.all([
    db.query('SELECT id, name, permissions FROM dashboard_roles ORDER BY name'),
    db.query(`
      SELECT id, name, email, is_super_admin AS isSuperAdmin, is_deactivated AS isDeactivated
      FROM users ORDER BY name, id
    `),
    db.query('SELECT user_id AS userId, role_id AS roleId FROM account_roles')
  ]);
  const roleByUserId = new Map<string, string>(
    assignments.map(({ userId, roleId }: { userId: string; roleId: string }) => [userId, roleId])
  );
  return {
    roles: roles.map((role: { id: string; name: string; permissions: unknown }) =>
      ({ ...role, permissions: dashboardPermissions(role.permissions) })),
    users: accounts.map((account: { id: string }) => ({ ...account, roleId: roleByUserId.get(account.id) ?? null }))
  };
}, { failure: 'Could not load roles and accounts. Try again.' }));

rolesRouter.post('/', action(async (req) => {
  const { name, permissions } = roleInput(req.body);
  const db = await getDataSource();
  await db.query('INSERT INTO dashboard_roles (id, name, permissions) VALUES (?, ?, ?)', [randomUUID(), name, permissions]);
  return { success: true };
}, { status: 201 }));

rolesRouter.put('/:id', action(async (req) => {
  const { name, permissions } = roleInput(req.body);
  const db = await getDataSource();
  await db.transaction(async (manager) => {
    const id = await checkRole(manager, req.params.id);
    await manager.query('UPDATE dashboard_roles SET name = ?, permissions = ? WHERE id = ?', [name, permissions, id]);
  });
  return { success: true };
}));

rolesRouter.delete('/:id', action(async (req) => {
  const db = await getDataSource();
  await db.transaction(async (manager) => {
    // Assignment uses the same role lock, so new assignments cannot race this check.
    const id = await checkRole(manager, req.params.id);
    const [assignment] = await manager.query('SELECT 1 FROM account_roles WHERE role_id = ? LIMIT 1', [id]);
    if (assignment) throw new AccessError(409, 'Unassign this role from every account before deleting it.');
    await manager.query('DELETE FROM dashboard_roles WHERE id = ?', [id]);
  });
  return { success: true };
}));

rolesRouter.put('/accounts/:id', action(async (req) => {
  const db = await getDataSource();
  await db.transaction(async (manager) => assignRole(manager, await checkAccount(manager, req.params.id, true), req.body?.roleId));
  return { success: true };
}));

rolesRouter.get('/accounts/:id/powers', action(async (req) => {
  const db = await getDataSource();
  const account = await checkAccount(db.manager, req.params.id);
  return getDashboardAccess(account.id);
}, { failure: 'Could not load account permissions. Try again.' }));

rolesRouter.put('/accounts/:id/powers', action(async (req) => {
  const permissions = validatePermissions(req.body?.permissions);
  const revision = req.body?.revision;
  if (typeof revision !== 'string' || !/^[0-9a-f]{64}$/.test(revision)) {
    throw new AccessError(400, 'Reload account permissions before saving.');
  }

  const db = await getDataSource();
  await db.transaction(async (manager) => {
    const account = await checkAccount(manager, req.params.id, true);
    const current = await getDashboardAccess(account.id, manager);
    if (current.revision !== revision) {
      throw new AccessError(409, 'This account’s permissions changed. Reload them before confirming.');
    }

    const overrides = { ...current.overrides };
    for (const key of permissionKeys) {
      const enabled = permissions.includes(key);
      if (enabled === current.permissions.includes(key)) continue;
      if (enabled === current.inherited.includes(key)) delete overrides[key];
      else overrides[key] = enabled;
    }

    if (!Object.keys(overrides).length) {
      await manager.query('DELETE FROM account_dashboard_overrides WHERE user_id = ?', [account.id]);
    } else {
      const encoded = JSON.stringify(overrides);
      await manager.query(`
        INSERT INTO account_dashboard_overrides (user_id, permissions) VALUES (?, ?)
        ON DUPLICATE KEY UPDATE permissions = ?
      `, [account.id, encoded, encoded]);
    }
  });
  return { success: true };
}));

rolesRouter.post('/accounts', action(async (req) => {
  const name = text(req.body?.name, 'name', 255);
  const email = text(req.body?.email, 'email address', 255).toLowerCase();
  const password = req.body?.password;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new AccessError(400, 'Enter a valid email address.');
  if (typeof password !== 'string' || password.length < 12 || Buffer.byteLength(password) > 72 || !password.trim()) {
    throw new AccessError(400, 'Use a password with at least 12 characters and at most 72 bytes.');
  }
  if (isRetiredDemoPassword(password)) throw new AccessError(400, 'Choose a different password.');
  const passwordHash = await bcrypt.hash(password, 10);
  const db = await getDataSource();
  await db.transaction(async (manager) => {
    const user = manager.create(User, {
      id: randomUUID(), name, email, passwordHash, role: 'Member', isSuperAdmin: 0, authProvider: 'jwt'
    });
    await manager.insert(User, user);
    await assignRole(manager, user, req.body?.roleId ?? null);
  });
  return { success: true };
}, { status: 201 }));
