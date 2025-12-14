// frontend/src/services/api.ts 
import axios from 'axios';

const API_URL =  import.meta.env.VITE_API_URL ||'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
});

// Request interceptor to add auth token
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    throw error.response?.data || error;
  }
);

// Auth API
export const authApi = {
  register: (data: any) => apiClient.post('/auth/register', data),
  login: (data: any) => apiClient.post('/auth/login', data),
  logout: () => apiClient.post('/auth/logout')
};

// User API
export const userApi = {
  getProfile: () => apiClient.get('/user/profile'),
  updateProfile: (data: any) => apiClient.put('/user/profile', data)
};

// Places API
export const placesApi = {
  getAll: (params?: any) => apiClient.get('/places', { params }),
  getById: (id: string) => apiClient.get(`/places/${id}`),
  create: (data: any) => apiClient.post('/places', data),
  update: (id: string, data: any) => apiClient.put(`/places/${id}`, data),
  delete: (id: string) => apiClient.delete(`/places/${id}`)
};

// Bookings API
export const bookingsApi = {
  create: (data: any) => apiClient.post('/bookings', data),
  getUserBookings: () => apiClient.get('/bookings/me'),
  getAllBookings: () => apiClient.get('/bookings'),
  updateStatus: (id: string, status: string) => 
    apiClient.put(`/bookings/${id}/status`, { status })
};

export default apiClient;