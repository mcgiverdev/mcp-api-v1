import { ENV } from './env.js';

/**
 * Configuración de la API
 */
export const API_CONFIG = {
  baseURL: ENV.API_BASE_URL,
  timeout: ENV.API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
};

/**
 * Endpoints de la API
 */
export const API_ENDPOINTS = {
  companies: '/api/companies',
  users: '/api/users'
} as const;
