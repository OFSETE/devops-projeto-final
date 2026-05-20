import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api'
});

export const getCustomers = () => api.get('/customers');
export const createCustomer = (data) => api.post('/customers', data);
export const updateCustomer = (id, data) => api.put(`/customers/${id}`, data);
export const deleteCustomer = (id) => api.delete(`/customers/${id}`);

export const getFavorites = (customerId) => api.get(`/customers/${customerId}/favorites`);
export const addFavorite = (customerId, productId) => api.post(`/customers/${customerId}/favorites`, { productId });
export const removeFavorite = (customerId, productId) => api.delete(`/customers/${customerId}/favorites/${productId}`);

export default api;
