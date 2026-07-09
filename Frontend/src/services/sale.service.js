import { api } from './api';

export const saleService = {
  list: async (params = {}) => api.get('/sales', { params }),
  get: async (id) => api.get(`/sales/${id}`),
  create: async (payload) => api.post('/sales', payload),
  update: async (id, payload) => api.patch(`/sales/${id}`, payload),
  remove: async (id) => api.delete(`/sales/${id}`),
};
