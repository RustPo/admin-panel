import axios from 'axios';
import { getAccessToken } from '@/shared/utils/auth';

export const api = axios.create({
  headers: {
    'Content-Type': 'application/json',
  },
});

// Добавляем токен авторизации
api.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // можно вызывать logout или обновление токена
    }
    return Promise.reject(error);
  },
);
