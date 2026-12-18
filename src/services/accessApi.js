import { apiRequest } from './api.js';

const roles = '/api/admin/roles';
const write = (path, method, payload) => apiRequest(path, {
  method,
  ...(payload !== undefined ? { body: JSON.stringify(payload) } : {})
});

export const getRoles = (signal) => apiRequest(roles, { signal });
export const saveRole = (id, role) => write(id ? `${roles}/${encodeURIComponent(id)}` : roles, id ? 'PUT' : 'POST', role);
export const deleteRole = (id) => write(`${roles}/${encodeURIComponent(id)}`, 'DELETE');
export const getAccountRole = (id, signal) => apiRequest(`${roles}/accounts/${encodeURIComponent(id)}`, { signal });
export const assignRole = (id, roleId, currentRoleId) => write(`${roles}/accounts/${encodeURIComponent(id)}`, 'PUT', { roleId, currentRoleId });
export const createStaffAccount = (account) => write(`${roles}/accounts`, 'POST', account);
