/**
 * @file environment.local.ts
 *
 * @description
 * Configuración para entorno de desarrollo local.
 * Apunta a servicios locales (localhost) o mocks.
 *
 * Uso: npm run start:local
 */

export const environment = {
  production: false,
  environmentName: 'local',

  /**
   * APIs locales o backend local
   */
  apiUrl: 'http://localhost:3000/api',
  apiAuth: 'http://localhost:3000/api/auth',
  apiReports: 'http://localhost:3000/api/reports',

  /**
   * Configuración de desarrollo local
   */
  tokenExpirationMinutes: 120, // Token más largo para desarrollo
  enableDebugLogs: true,

  pagination: {
    defaultPageSize: 10,
    pageSizeOptions: [5, 10, 25, 50, 100],
  },
};
