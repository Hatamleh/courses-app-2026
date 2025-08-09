import axios, { type AxiosInstance, type AxiosResponse } from 'axios';
import { API_BASE_URL } from '@/constants';

// Create axios instance with default configuration
const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 5000, // 5 seconds timeout to prevent hanging
  withCredentials: true, // Include cookies for JWT authentication
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding auth headers or logging
api.interceptors.request.use(
  (config) => {
    // Log requests in development
    if (import.meta.env.DEV) {
      console.log(`🔄 ${config.method?.toUpperCase()} ${config.url}`);
    }
    return config;
  },
  (error) => {
    console.error('❌ Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for handling common errors
api.interceptors.response.use(
  (response: AxiosResponse) => {
    // Log successful responses in development
    if (import.meta.env.DEV) {
      console.log(`✅ ${response.config.method?.toUpperCase()} ${response.config.url} - ${response.status}`);
    }
    return response;
  },
  (error) => {
    // Handle common HTTP errors
    if (error.response) {
      const { status, data } = error.response;
      
      switch (status) {
        case 401:
          console.error('🔒 Unauthorized - redirecting to login');
          // Redirect to login page on 401
          window.location.href = '/login';
          break;
        case 403:
          console.error('🚫 Forbidden - insufficient permissions');
          break;
        case 404:
          console.error('🔍 Not found');
          break;
        case 500:
          console.error('🔥 Server error');
          break;
        default:
          console.error(`❌ HTTP Error ${status}:`, data?.message || error.message);
      }
    } else if (error.request) {
      console.error('🌐 Network error - no response received');
    } else {
      console.error('⚠️ Request setup error:', error.message);
    }
    
    return Promise.reject(error);
  }
);

export default api;
