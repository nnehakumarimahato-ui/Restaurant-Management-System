import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:4000/api',
  headers: { 'Content-Type': 'application/json' },
});

export const fetchTables = () => api.get('/tables').then((res) => res.data);
export const fetchReservations = (params) => api.get('/reservations', { params }).then((res) => res.data);
export const createReservation = (payload) => api.post('/reservations', payload).then((res) => res.data);
export const fetchMenuItems = () => api.get('/menu-items').then((res) => res.data);
export const createOrder = (payload) => api.post('/orders', payload).then((res) => res.data);
export const updateOrderStatus = (id, status) => api.put(`/orders/${id}/status`, { status }).then((res) => res.data);
export const fetchOrders = () => api.get('/orders').then((res) => res.data);
export const fetchOrderById = (id) => api.get(`/orders/${id}`).then((res) => res.data);
export const fetchDashboard = () => api.get('/dashboard/summary').then((res) => res.data);
export default api;
