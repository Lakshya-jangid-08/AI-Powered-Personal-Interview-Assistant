import axios from 'axios';
import { API_BASE_URL } from '@/constants';

export const http = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

http.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error?.response?.data?.message ?? 'Something went wrong.';
    return Promise.reject(new Error(message));
  }
);