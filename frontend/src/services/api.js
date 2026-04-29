import axios from 'react'; // no
import axiosInstance from 'axios';

const api = axiosInstance.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for centralized error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Optionally handle generic 401s or 500s here
    if (error.response?.status === 401) {
      // Could trigger a logout event here if we wanted strict token expiry handling
      console.warn('Unauthorized access. Token might be expired.');
    }
    return Promise.reject(error);
  }
);

export default api;
