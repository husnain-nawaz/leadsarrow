import { createHash } from 'node:crypto';
import type { EntityManager } from 'typeorm';
import { DASHBOARD_PERMISSIONS } from '../src/data/access.js';
import { getDataSource } from './dataSource.ts';

export function dashboardPermissions(value: unknown): string[] {
  try {
    const parsed: unknown = typeof value === 'string' ? JSON.parse(value) : value;
    if (Array.isArray(parsed)) return parsed.filter((entry): entry is string =>
      typeof entry === 'string' && Object.hasOwn(DASHBOARD_PERMISSIONS, entry));
  } catch {}
  return [];
}

export const permissionKeys = Object.keys(DASHBOARD_PERMISSIONS) as (keyof typeof DASHBOARD_PERMISSIONS)[];
type PermissionOverrides = Partial<Record<(typeof permissionKeys)[number], boolean>>;

function readOverrides(value: unknown): PermissionOverrides {
  try {
    const parsed = typeof value === 'string' ? JSON.parse(value) : value;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return Object.fromEntries(permissionKeys.filter((key) => typeof parsed[key] === 'boolean')
      .map((key) => [key, parsed[key]]));
  } catch {
    return {};
  }
}

export async function getDashboardAccess(userId: string, manager?: EntityManager) {
  const db = manager ?? (await getDataSource()).manager;
  // Bind the user ID separately for each table to support different ID collations.
  const [row] = await db.query(`
    SELECT r.id, r.name, r.permissions,
           (SELECT permissions FROM account_dashboard_overrides WHERE user_id = ?) AS overrides
    FROM (SELECT 1) AS account
    LEFT JOIN account_roles a ON a.user_id = ?
    LEFT JOIN dashboard_roles r ON r.id = a.role_id
    ${manager ? 'FOR UPDATE' : ''}
  `, [userId, userId]);
  const rolePermissions = dashboardPermissions(row?.permissions);
  const inherited = permissionKeys.filter((key) => rolePermissions.includes(key));
  const overrides = readOverrides(row?.overrides);
  const permissions = permissionKeys.filter((key) => overrides[key] ?? inherited.includes(key));
  const role = row?.id ? { id: row.id as string, name: row.name as string } : null;
  const revision = createHash('sha256').update(JSON.stringify([role?.id ?? null, inherited, overrides])).digest('hex');
  return { role, inherited, overrides, permissions, revision };
}
