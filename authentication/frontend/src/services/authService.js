import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // TODO: Handle unauthorized - clear token and redirect to login
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

const authService = {
  register: async (userData) => {
    // TODO: Implement register API call
    // const response = await api.post('/auth/register', userData);
    // return response.data;
  },

  login: async (credentials) => {
    // TODO: Implement login API call
    // const response = await api.post('/auth/login', credentials);
    // return response.data;
  },

  logout: async () => {
    // TODO: Implement logout API call
    // const response = await api.post('/auth/logout');
    // return response.data;
  },

  getCurrentUser: async () => {
    // TODO: Implement get current user API call
    // const response = await api.get('/auth/me');
    // return response.data;
  },

  updateProfile: async (userData) => {
    // TODO: Implement update profile API call
    // const response = await api.put('/auth/profile', userData);
    // return response.data;
  },
};

export default authService;

