import { api } from './api';

export const stockAdjustmentService = {
  list: async (params = {}) => api.get('/stock-adjustments', { params }),
  create: async (payload) => api.post('/stock-adjustments', payload),
};
