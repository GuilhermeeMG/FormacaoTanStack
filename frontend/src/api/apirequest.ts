import axios from 'axios';

const backendUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const apiRequest = axios.create({
  baseURL: backendUrl,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiRequest.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem('accessToken');

    // When its login we dont need the interceptor
    if (config.headers['X-Skip-Interceptor'] === 'true') {
      delete config.headers['X-Skip-Interceptor'];
      return config;
    }

    // This logic protects the backend from receiving unwanted requests
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiRequest;
