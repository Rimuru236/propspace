import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

// Global request interceptor: attach the JWT token to every outbound request
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('propspace_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Global response interceptor: handle expired/invalid tokens centrally
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('propspace_token');
      localStorage.removeItem('propspace_user');
      if (!window.location.pathname.startsWith('/login')) {
        window.dispatchEvent(new CustomEvent('propspace:unauthorized'));
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;
