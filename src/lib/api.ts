import axios, { AxiosError, AxiosRequestConfig } from 'axios';
import { ApiErrorResponse } from '@/types';
import { generateIdempotencyKey, deduplicateInFlight } from './idempotency';

const RAW_API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';
// Normalize API URL to ensure consistency with NestJS global /api prefix
const trimmedUrl = RAW_API_URL.trim().replace(/\/+$/, '');
const BASE_URL = trimmedUrl.endsWith('/api') ? trimmedUrl : `${trimmedUrl}/api`;

export interface IdempotentRequestConfig extends AxiosRequestConfig {
  idempotencyKey?: string;
}

export class ApiError extends Error {
  public statusCode: number;
  public details?: string | string[];

  constructor(message: string, statusCode: number, details?: string | string[]) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.details = details;
  }
}

// Centralized Axios client instance configured with HttpOnly cookie support
export const axiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Auto-delete Content-Type for FormData and attach Idempotency-Key for mutating requests
axiosInstance.interceptors.request.use((config) => {
  if (typeof FormData !== 'undefined' && config.data instanceof FormData) {
    if (config.headers) {
      delete config.headers['Content-Type'];
    }
  }

  // Ensure all mutating requests carry an Idempotency-Key header
  const method = config.method?.toUpperCase();
  if (method && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) {
    const existingKey =
      config.headers?.['Idempotency-Key'] || config.headers?.['idempotency-key'];
    if (!existingKey) {
      if (!config.headers) {
        config.headers = {} as any;
      }
      config.headers['Idempotency-Key'] = generateIdempotencyKey();
    }
  }

  return config;
});

// Map Axios error responses to consistent ApiError
axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorResponse>) => {
    if (error.response) {
      const data = error.response.data;
      let message = 'An unexpected error occurred';
      if (data?.message) {
        message = Array.isArray(data.message) ? data.message.join(', ') : data.message;
      } else if (error.response.statusText) {
        message = error.response.statusText;
      }
      return Promise.reject(new ApiError(message, error.response.status, data?.message));
    }

    if (error.request) {
      return Promise.reject(
        new ApiError(
          `Cannot connect to backend server. Make sure it is running. (${error.message})`,
          0,
        ),
      );
    }

    return Promise.reject(new ApiError(error.message || 'Network request failed', 0));
  },
);

export const api = {
  get: async <T>(endpoint: string, config?: AxiosRequestConfig): Promise<T> => {
    const response = await axiosInstance.get<T>(endpoint, config);
    return response.data;
  },

  post: async <T>(
    endpoint: string,
    data?: unknown,
    config?: IdempotentRequestConfig,
  ): Promise<T> => {
    const reqConfig = { ...config };
    if (reqConfig.idempotencyKey) {
      reqConfig.headers = {
        ...reqConfig.headers,
        'Idempotency-Key': reqConfig.idempotencyKey,
      };
    }
    const key =
      reqConfig.idempotencyKey ||
      (reqConfig.headers?.['Idempotency-Key'] as string) ||
      `post:${endpoint}`;

    return deduplicateInFlight(key, async () => {
      const response = await axiosInstance.post<T>(endpoint, data, reqConfig);
      return response.data;
    });
  },

  put: async <T>(
    endpoint: string,
    data?: unknown,
    config?: IdempotentRequestConfig,
  ): Promise<T> => {
    const reqConfig = { ...config };
    if (reqConfig.idempotencyKey) {
      reqConfig.headers = {
        ...reqConfig.headers,
        'Idempotency-Key': reqConfig.idempotencyKey,
      };
    }
    const key =
      reqConfig.idempotencyKey ||
      (reqConfig.headers?.['Idempotency-Key'] as string) ||
      `put:${endpoint}`;

    return deduplicateInFlight(key, async () => {
      const response = await axiosInstance.put<T>(endpoint, data, reqConfig);
      return response.data;
    });
  },

  patch: async <T>(
    endpoint: string,
    data?: unknown,
    config?: IdempotentRequestConfig,
  ): Promise<T> => {
    const reqConfig = { ...config };
    if (reqConfig.idempotencyKey) {
      reqConfig.headers = {
        ...reqConfig.headers,
        'Idempotency-Key': reqConfig.idempotencyKey,
      };
    }
    const key =
      reqConfig.idempotencyKey ||
      (reqConfig.headers?.['Idempotency-Key'] as string) ||
      `patch:${endpoint}`;

    return deduplicateInFlight(key, async () => {
      const response = await axiosInstance.patch<T>(endpoint, data, reqConfig);
      return response.data;
    });
  },

  delete: async <T>(endpoint: string, config?: IdempotentRequestConfig): Promise<T> => {
    const reqConfig = { ...config };
    if (reqConfig.idempotencyKey) {
      reqConfig.headers = {
        ...reqConfig.headers,
        'Idempotency-Key': reqConfig.idempotencyKey,
      };
    }
    const key =
      reqConfig.idempotencyKey ||
      (reqConfig.headers?.['Idempotency-Key'] as string) ||
      `delete:${endpoint}`;

    return deduplicateInFlight(key, async () => {
      const response = await axiosInstance.delete<T>(endpoint, reqConfig);
      return response.data;
    });
  },
};

