import { apiRequest } from './api.js';

const roles = '/api/admin/roles';
const write = (path, method, payload) => apiRequest(path, {
  method,
  ...(payload !== undefined ? { body: JSON.stringify(payload) } : {})
});

export const getRoles = (signal) => apiRequest(roles, { signal });
export const saveRole = (id, role) => write(id ? `${roles}/${encodeURIComponent(id)}` : roles, id ? 'PUT' : 'POST', role);
export const deleteRole = (id) => write(`${roles}/${encodeURIComponent(id)}`, 'DELETE');
export const assignRole = (id, roleId) => write(`${roles}/accounts/${encodeURIComponent(id)}`, 'PUT', { roleId });
export const getAccountPowers = (id, signal) => apiRequest(`${roles}/accounts/${encodeURIComponent(id)}/powers`, { signal });
export const saveAccountPowers = (id, update) => write(`${roles}/accounts/${encodeURIComponent(id)}/powers`, 'PUT', update);
export const createStaffAccount = (account) => write(`${roles}/accounts`, 'POST', account);
