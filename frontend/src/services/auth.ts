import { apiFetch } from './api';
import type { User, SignupData } from '../types/auth';

interface LoginResponse {
  user: User;
  token: string;
}

interface AuthResponse {
  user: User;
  token: string;
}

export type Credentials = { email: string; password: string; role?: string };

export async function login(creds: Credentials): Promise<LoginResponse> {
  return apiFetch('/auth/login', { method: 'POST', body: JSON.stringify(creds) });
}

export async function signup(data: SignupData): Promise<AuthResponse> {
  return apiFetch('/auth/signup', { method: 'POST', body: JSON.stringify(data) });
}

export async function logout(): Promise<void> {
  return apiFetch('/auth/logout', { method: 'POST' });
}

export async function getProfile(): Promise<User> {
  return apiFetch('/auth/me');
}

export default { login, signup, logout, getProfile };
