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

export async function getDashboardRole(userId: string) {
  const db = await getDataSource();
  const [row] = await db.query(`
    SELECT r.id, r.name, r.permissions FROM account_roles a
    JOIN dashboard_roles r ON r.id = a.role_id WHERE a.user_id = ?
  `, [userId]);
  return row ? { id: row.id as string, name: row.name as string, permissions: dashboardPermissions(row.permissions) } : null;
}
