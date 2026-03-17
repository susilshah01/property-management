import axios, { AxiosError, AxiosResponse } from 'axios';
import { message } from 'antd';


export const api = axios.create({
  baseURL: '/api', // Can be configured for different environments
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor for adding auth tokens, etc.
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling errors globally
api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError) => {
    // Handle different types of errors
    if (error.response) {
      // Server responded with error status
      const status = error.response.status;
      const data = error.response.data as any;
      
      switch (status) {
        case 401:
          message.error('Unauthorized. Please log in again.');
          // Redirect to login or clear auth token
          localStorage.removeItem('authToken');
          break;
        case 403:
          message.error('Access forbidden. You don\'t have permission to perform this action.');
          break;
        case 404:
          message.error('Resource not found.');
          break;
        case 422:
          message.error(data?.message || 'Validation error occurred.');
          break;
        case 500:
          message.error('Internal server error. Please try again later.');
          break;
        default:
          message.error(data?.message || error.message || 'An unexpected error occurred.');
      }
    } else if (error.request) {
      // Request was made but no response received
      message.error('Network error. Please check your connection and try again.');
    } else {
      // Something else happened
      message.error(error.message || 'An unexpected error occurred.');
    }
    
    return Promise.reject(error);
  }
);

export type Paginated<T> = { data: T[]; total: number };









