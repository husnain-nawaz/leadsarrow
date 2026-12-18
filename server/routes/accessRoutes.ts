import { randomUUID } from 'node:crypto';
import bcrypt from 'bcryptjs';
import { Router, type Request, type Response } from 'express';
import { QueryFailedError, type EntityManager } from 'typeorm';
import { DASHBOARD_PERMISSIONS, isDatabaseSuperadmin } from '../../src/data/access.js';
import { dashboardPermissions } from '../accessStore.ts';
import { isRetiredDemoPassword, requireJwtMiddleware, requireSuperAdminMiddleware } from '../auth.ts';
import { getDataSource } from '../dataSource.ts';
import { User } from '../entities/User.ts';

export const rolesRouter = Router();
export const tasksRouter = Router();
type SignedRequest = Request & { user: { id: string } };
class AccessError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

function action(operation: (req: SignedRequest) => Promise<unknown>, status = 200) {
  return async (req: Request, res: Response) => {
    try {
      res.status(status).json(await operation(req as SignedRequest));
    } catch (error) {
      if (error instanceof AccessError) return res.status(error.status).json({ error: error.message });
      if (error instanceof QueryFailedError && 'code' in error.driverError && error.driverError.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({ error: 'That role name or email already exists.' });
      }
      console.error('[Roles and tasks]', error instanceof Error ? error.message : error);
      res.status(500).json({ error: 'This change could not be completed. Try again.' });
    }
  };
}

function privateResponse(_req: Request, res: Response, next: () => void) {
  res.set('Cache-Control', 'no-store');
  next();
}

function text(value: unknown, field: string, max: number, required = true) {
  if (typeof value !== 'string' || value.trim().length > max || (required && !value.trim())) {
    throw new AccessError(400, `Enter a valid ${field} (up to ${max} characters).`);
  }
  return value.trim();
}

function roleInput(body: Request['body']) {
  const name = text(body?.name, 'role name', 64);
  if (name.toLowerCase().replace(/[^a-z0-9]/g, '') === 'superadmin') {
    throw new AccessError(400, 'Superadmin is reserved for database-managed accounts.');
  }
  const permissions = dashboardPermissions(body?.permissions);
  if (!Array.isArray(body?.permissions) || permissions.length !== body.permissions.length ||
      permissions.some((key) => !Object.hasOwn(DASHBOARD_PERMISSIONS, key))) {
    throw new AccessError(400, 'Select valid dashboard permissions.');
  }
  return { name, permissions: JSON.stringify([...new Set(permissions)]) };
}

async function checkRole(manager: EntityManager, roleId: unknown) {
  if (roleId === null) return null;
  const id = text(roleId, 'role', 36);
  const [role] = await manager.query('SELECT id FROM dashboard_roles WHERE id = ? FOR UPDATE', [id]);
  if (!role) throw new AccessError(404, 'Role not found.');
  return id;
}

async function checkAccount(manager: EntityManager, userId: string) {
  const user = await manager.findOneBy(User, { id: userId });
  if (!user) throw new AccessError(404, 'Account not found.');
  return user;
}

async function assignRole(manager: EntityManager, user: User, roleId: unknown) {
  if (isDatabaseSuperadmin(user)) throw new AccessError(403, 'Superadmin access is managed in the database.');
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
  const [roles, users] = await Promise.all([
    db.query('SELECT id, name, permissions FROM dashboard_roles ORDER BY name'),
    db.query(`
      SELECT u.id, u.name, u.email, u.is_super_admin AS isSuperAdmin, u.is_deactivated AS isDeactivated,
             a.role_id AS roleId
      FROM users u LEFT JOIN account_roles a ON a.user_id = u.id ORDER BY u.name, u.id
    `)
  ]);
  return { roles: roles.map((role: { id: string; name: string; permissions: unknown }) =>
    ({ ...role, permissions: dashboardPermissions(role.permissions) })), users };
}));

rolesRouter.post('/', action(async (req) => {
  const { name, permissions } = roleInput(req.body);
  const db = await getDataSource();
  await db.query('INSERT INTO dashboard_roles (id, name, permissions) VALUES (?, ?, ?)', [randomUUID(), name, permissions]);
  return { success: true };
}, 201));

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
  const result = await db.query('DELETE FROM dashboard_roles WHERE id = ?', [req.params.id]);
  if (!result.affectedRows) throw new AccessError(404, 'Role not found.');
  return { success: true };
}));

rolesRouter.put('/accounts/:id', action(async (req) => {
  const db = await getDataSource();
  await db.transaction(async (manager) => assignRole(manager, await checkAccount(manager, req.params.id), req.body?.roleId));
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
}, 201));

const taskColumns = 't.id, t.title, t.description, t.created_at AS createdAt, t.completed_at AS completedAt';
rolesRouter.get('/tasks/all', action(async () => {
  const db = await getDataSource();
  return { tasks: await db.query(`
    SELECT ${taskColumns}, t.assignee_id AS assigneeId, u.name AS assigneeName
    FROM workspace_tasks t JOIN users u ON u.id = t.assignee_id ORDER BY t.created_at DESC, t.id
  `) };
}));

rolesRouter.post('/tasks', action(async (req) => {
  const title = text(req.body?.title, 'task title', 160);
  const description = text(req.body?.description ?? '', 'task details', 4000, false);
  const assignee = text(req.body?.assigneeId, 'assignee', 64);
  const db = await getDataSource();
  const user = await checkAccount(db.manager, assignee);
  if (user.isDeactivated) throw new AccessError(400, 'Choose an active account.');
  await db.query('INSERT INTO workspace_tasks (id, assignee_id, title, description) VALUES (?, ?, ?, ?)',
    [randomUUID(), user.id, title, description]);
  return { success: true };
}, 201));

tasksRouter.use(privateResponse, requireJwtMiddleware);
tasksRouter.get('/', action(async (req) => {
  const db = await getDataSource();
  return { tasks: await db.query(`
    SELECT ${taskColumns} FROM workspace_tasks t WHERE t.assignee_id = ?
    ORDER BY t.completed_at IS NOT NULL, t.created_at DESC, t.id
  `, [req.user.id]) };
}));

tasksRouter.put('/:id', action(async (req) => {
  if (typeof req.body?.completed !== 'boolean') throw new AccessError(400, 'Choose a task status.');
  const db = await getDataSource();
  const result = await db.query(`
    UPDATE workspace_tasks SET completed_at = IF(?, COALESCE(completed_at, CURRENT_TIMESTAMP), NULL)
    WHERE id = ? AND assignee_id = ?
  `, [req.body.completed, req.params.id, req.user.id]);
  if (!result.affectedRows) throw new AccessError(404, 'Task not found.');
  return { success: true };
}));
