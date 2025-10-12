import axios from "axios";

export const baseUrl = axios.create({
  baseURL: "http://localhost:8000", 
  timeout: 10000,
  withCredentials: false, 
});

// Add request interceptor for debugging
baseUrl.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to:`, config.baseURL + config.url);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);