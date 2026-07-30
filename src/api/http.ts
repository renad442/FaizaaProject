import axios, { AxiosError } from 'axios';
import { getToken, clearToken } from '@/api/tokenStore';

export interface ApiError {
  message: string;
  status?: number;
  code?: string;
  cause?: unknown;
}

export function normalizeError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{ message?: string }>;
    return {
      message: axiosError.response?.data?.message ?? axiosError.message ?? 'Request failed',
      status: axiosError.response?.status,
      code: axiosError.code,
      cause: axiosError,
    };
  }
  if (error instanceof Error) {
    return { message: error.message, cause: error };
  }
  return { message: 'Unknown error', cause: error };
}

const unauthorizedHandlers = new Set<() => void>();

// Phase 3's authStore (and later the router guard in Phase 7) subscribe here instead of
// http.ts reaching into the store/router directly, so this module stays dependency-free.
export function onUnauthorized(handler: () => void): () => void {
  unauthorizedHandlers.add(handler);
  return () => unauthorizedHandlers.delete(handler);
}

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

http.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.set('Authorization', `Bearer ${token}`);
  }
  return config;
});

http.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    const apiError = normalizeError(error);
    if (apiError.status === 401) {
      clearToken();
      unauthorizedHandlers.forEach((handler) => handler());
    }
    return Promise.reject(apiError);
  },
);
