import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Interceptor to add JWT token
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getProducts = () => api.get('/products');
export const getProductById = (id) => api.get(`/products/${id}`);
export const createProduct = (data) => api.post('/products', data);

export const register = (email, password, name) =>
  api.post('/auth/register', { email, password, name });
export const login = (email, password) =>
  api.post('/auth/login', { email, password });

export const createOrder = (items, shippingAddress) =>
  api.post('/orders', { items, shippingAddress });
export const getUserOrders = () => api.get('/orders');
export const getOrderById = (id) => api.get(`/orders/${id}`);

export const createPaymentIntent = (amount, orderId) =>
  api.post('/payments/create-payment-intent', { amount, orderId });
export const confirmPayment = (orderId, paymentIntentId) =>
  api.post('/payments/confirm', { orderId, paymentIntentId });

export default api;
