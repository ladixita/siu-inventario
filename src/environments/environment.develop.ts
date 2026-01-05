/**
 * @file environment.develop.ts
 *
 * @description
 * Configuración para entorno de desarrollo remoto.
 * Apunta a servidores de desarrollo compartidos.
 *
 * Uso: npm run start:develop
 */

export const environment = {
  production: false,
  environmentName: 'develop',

  /**
   * APIs de desarrollo remoto
   * TODO: Reemplazar con las URLs reales del servidor de desarrollo
   */
  apiUrl: 'https://dev-api.siu-inventario.gob.pe/api',
  apiAuth: 'https://dev-api.siu-inventario.gob.pe/api/auth',
  apiReports: 'https://dev-api.siu-inventario.gob.pe/api/reports',

  tokenExpirationMinutes: 60,
  enableDebugLogs: true,

  pagination: {
    defaultPageSize: 10,
    pageSizeOptions: [5, 10, 25, 50, 100],
  },
};
