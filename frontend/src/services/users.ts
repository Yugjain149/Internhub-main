import { apiFetch } from './api';

export async function getUser(id: string) {
  return apiFetch(`/users/${id}`);
}

export async function listUsers() {
  return apiFetch('/users');
}

export default { getUser, listUsers };
