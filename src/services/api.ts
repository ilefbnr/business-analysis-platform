import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: 'http://localhost:8050', // Updated to match backend port
  timeout: 600000, // Increased from 10000 to 60000 (60 seconds) for video processing
  headers: {
    'Content-Type': 'application/json',
  },
});

// No authentication interceptors needed since backend auth is disabled
// Simple response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default api;
