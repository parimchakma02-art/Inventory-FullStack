import { api } from './api';

export const authService = {
  register: async (payload) => api.post('/auth/register', payload),
  login: async (payload) => api.post('/auth/login', payload),
  me: async () => api.get('/auth/me'),
};
