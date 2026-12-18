import { apiRequest } from './api.js';

const roles = '/api/admin/roles';
const tasks = '/api/tasks';
const write = (path, method, payload) => apiRequest(path, {
  method,
  ...(payload !== undefined ? { body: JSON.stringify(payload) } : {})
});

export const getRoles = (signal) => apiRequest(roles, { signal });
export const saveRole = (id, role) => write(id ? `${roles}/${encodeURIComponent(id)}` : roles, id ? 'PUT' : 'POST', role);
export const deleteRole = (id) => write(`${roles}/${encodeURIComponent(id)}`, 'DELETE');
export const assignRole = (id, roleId) => write(`${roles}/accounts/${encodeURIComponent(id)}`, 'PUT', { roleId });
export const createStaffAccount = (account) => write(`${roles}/accounts`, 'POST', account);
export const getAssignedTasks = (signal) => apiRequest(`${roles}/tasks/all`, { signal });
export const assignTask = (task) => write(`${roles}/tasks`, 'POST', task);
export const getMyTasks = (signal) => apiRequest(tasks, { signal });
export const completeTask = (id, completed) => write(`${tasks}/${encodeURIComponent(id)}`, 'PUT', { completed });
