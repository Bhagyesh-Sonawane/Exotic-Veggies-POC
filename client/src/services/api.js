import axios from 'axios';

// 🔗 Base API instance
const API = axios.create({
  baseURL: 'https://exotic-veggies-poc.onrender.com/api'
});

// 🔐 Attach token to every request
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

// =======================
// 🔐 AUTH
// =======================

export const loginUser = (data) =>
  API.post('/auth/login', data);

// =======================
// 🟢 PRODUCTS
// =======================

export const getProducts = () =>
  API.get('/products');

export const updateProduct = (id, data) =>
  API.patch(`/products/${id}`, data);

// =======================
// 🔵 ORDERS
// =======================

export const createOrder = (data) =>
  API.post('/orders', data);

export const getOrders = () =>
  API.get('/orders');

export const approveOrder = (id) =>
  API.patch(`/orders/${id}/approve`);

export const approveAll = () =>
  API.patch('/orders/approve-all');

// =======================
// 🟠 INVOICES
// =======================

export const generateInvoice = (id) =>
  API.post(`/invoices/${id}`);

// =======================
// 🔴 ORDER WINDOW
// =======================

export const getOrderWindow = () =>
  API.get('/order-window');

export const toggleWindow = (isOpen) =>
  API.patch('/order-window', { isOpen });

// =======================
// 🟣 CUSTOMER ORDERS
// =======================

export const getCustomerOrders = (phone) =>
  API.get(`/orders/customer-orders?phone=${phone}`);