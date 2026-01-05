/**
 * @file environment.prod.ts
 *
 * @description
 * Configuración para entorno de producción.
 * Apunta a servidores de producción.
 *
 * Uso: npm run build:prod
 */

export const environment = {
  production: true,
  environmentName: 'production',

  /**
   * APIs de producción
   * TODO: Reemplazar con las URLs reales del servidor de producción
   */
  apiUrl: 'https://api.siu-inventario.gob.pe/api',
  apiAuth: 'https://api.siu-inventario.gob.pe/api/auth',
  apiReports: 'https://api.siu-inventario.gob.pe/api/reports',

  tokenExpirationMinutes: 30,
  enableDebugLogs: false,

  pagination: {
    defaultPageSize: 10,
    pageSizeOptions: [5, 10, 25, 50, 100],
  },
};
