import { api } from './api';

export const shopService = {
  list: async (params = {}) => api.get('/shops', { params }),
  get: async (id) => api.get(`/shops/${id}`),
  create: async (payload) => api.post('/shops', payload),
  update: async (id, payload) => api.patch(`/shops/${id}`, payload),
  remove: async (id) => api.delete(`/shops/${id}`),
};
