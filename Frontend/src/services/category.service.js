import { api } from './api';

export const categoryService = {
  list: async (params = {}) => api.get('/categories', { params }),
  create: async (payload) => api.post('/categories', payload),
  update: async (id, payload) => api.patch(`/categories/${id}`, payload),
  remove: async (id) => api.delete(`/categories/${id}`),
};
