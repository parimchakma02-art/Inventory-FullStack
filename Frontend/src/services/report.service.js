import { api } from './api';

export const reportService = {
  sales: async (params = {}) => api.get('/reports/sales', { params }),
  purchases: async (params = {}) => api.get('/reports/purchases', { params }),
  expenses: async (params = {}) => api.get('/reports/expenses', { params }),
  stock: async (params = {}) => api.get('/reports/current-stock', { params }),
  lowStock: async (params = {}) => api.get('/reports/low-stock', { params }),
  duePayments: async (params = {}) => api.get('/reports/due-payments', { params }),
  profitSummary: async (params = {}) => api.get('/reports/profit-summary', { params }),
};
