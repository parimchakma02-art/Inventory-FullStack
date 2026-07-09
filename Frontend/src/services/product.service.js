import { api } from './api';

export const productService = {
  list: async (params = {}) => api.get('/products', { params }),
  get: async (id) => api.get(`/products/${id}`),
  create: async (payload) => api.post('/products', payload),
  update: async (id, payload) => api.patch(`/products/${id}`, payload),
  remove: async (id) => api.delete(`/products/${id}`),
};
