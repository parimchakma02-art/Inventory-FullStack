import { api } from './api';

export const expenseService = {
  list: async (params = {}) => api.get('/expenses', { params }),
  get: async (id) => api.get(`/expenses/${id}`),
  create: async (payload) => api.post('/expenses', payload),
  update: async (id, payload) => api.patch(`/expenses/${id}`, payload),
  remove: async (id) => api.delete(`/expenses/${id}`),
};
