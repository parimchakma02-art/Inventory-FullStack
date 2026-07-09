import { api } from './api';

export const purchaseService = {
  list: async (params = {}) => api.get('/purchases', { params }),
  get: async (id) => api.get(`/purchases/${id}`),
  create: async (payload) => api.post('/purchases', payload),
  update: async (id, payload) => api.patch(`/purchases/${id}`, payload),
  remove: async (id) => api.delete(`/purchases/${id}`),
};
