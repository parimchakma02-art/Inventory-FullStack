import { api } from './api';

export const paymentService = {
  list: async (params = {}) => api.get('/payments', { params }),
  create: async (payload) => api.post('/payments', payload),
};
