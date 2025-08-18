/**
 * Configuración de variables de entorno
 */
export const ENV = {
  API_BASE_URL: process.env.API_BASE_URL || 'http://crmv1.test',
  API_TIMEOUT: parseInt(process.env.API_TIMEOUT || '30000'),
  NODE_ENV: process.env.NODE_ENV || 'development'
} as const;
