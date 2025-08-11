import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api'

const axiosInstance = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' }
})

// attach token
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export const authApi = {
  login: (payload) => axiosInstance.post('/auth/login', payload),
  register: (payload) => axiosInstance.post('/auth/register', payload),
  me: () => axiosInstance.get('/auth/me')
}

export const adminApi = {
  createUser: (payload) => axiosInstance.post('/admin/users', payload),
  createStore: (payload) => axiosInstance.post('/admin/stores', payload),
  stats: () => axiosInstance.get('/admin/stats'),
  listUsers: (params) => axiosInstance.get('/admin/users', { params }),
  listStores: (params) => axiosInstance.get('/admin/stores', { params }),
  getUser: (id) => axiosInstance.get(`/admin/users/${id}`)
}

export const storeApi = {
  listStores: (params) => axiosInstance.get('/stores', { params }),
  getStore: (id) => axiosInstance.get(`/stores/${id}`),
  submitRating: (storeId, rating) => axiosInstance.post(`/stores/${storeId}/ratings`, { rating }),
  updateRating: (storeId, rating) => axiosInstance.put(`/stores/${storeId}/ratings`, { rating }),
  ownerRatings: () => axiosInstance.get('/owner/ratings'),
  ownerStores: () => axiosInstance.get('/owner/stores'),
}

// ✅ Added so `import { owner } from '../api/api.js'` works
export const owner = {
  dashboard: () => axiosInstance.get('/owner/dashboard'),
  ratings: () => axiosInstance.get('/owner/ratings'),
  stores: () => axiosInstance.get('/owner/stores')
}
