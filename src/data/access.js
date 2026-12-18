export const DASHBOARD_PERMISSIONS = {
  overview: 'View dashboard analytics',
  blog: 'Manage blog posts',
  pages: 'Manage public pages',
  seo: 'Manage public page SEO',
  ingestion: 'Import leads'
};

export function isDatabaseSuperadmin(user) {
  return Number(user?.isSuperAdmin ?? user?.is_super_admin) === 1;
}

export function hasDashboardPermission(user, permission) {
  return Boolean(user && !user.isDeactivated &&
    (isDatabaseSuperadmin(user) || (permission && user.dashboardPermissions?.includes(permission))));
}

export function canOpenAdminDashboard(user) {
  return Object.keys(DASHBOARD_PERMISSIONS).some((permission) => hasDashboardPermission(user, permission));
}
