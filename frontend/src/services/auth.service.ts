import { api, unwrap } from './api';
import type { User } from '../types';
export const authService = {
  async me() { return unwrap<User>(await api.get('/auth/me')); },
  async login(payload: { email: string; password: string }) { return api.post('/auth/login', payload); },
  async register(payload: { name: string; email: string; password: string }) { return api.post('/auth/register', payload); },
  async logout() { return api.post('/auth/logout'); },
};
