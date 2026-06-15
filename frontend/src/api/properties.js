import apiClient from './client';

export const propertyApi = {
  getFeed: (params) => apiClient.get('/properties', { params }),
  getMine: () => apiClient.get('/properties/mine'),
  getOne: (id) => apiClient.get(`/properties/${id}`),
  create: (data) => apiClient.post('/properties', data),
  update: (id, data) => apiClient.put(`/properties/${id}`, data),
  remove: (id) => apiClient.delete(`/properties/${id}`),
};
