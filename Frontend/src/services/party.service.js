import { api } from './api';

export const partyService = {
  list: async (params = {}) => api.get('/parties', { params }),
  create: async (payload) => api.post('/parties', payload),
  update: async (id, payload) => api.patch(`/parties/${id}`, payload),
  remove: async (id) => api.delete(`/parties/${id}`),
};
