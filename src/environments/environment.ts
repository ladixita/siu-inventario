/**
 * @file environment.ts
 *
 * @description
 * Archivo de configuración de entorno por defecto.
 * Este archivo es reemplazado durante el build según la configuración especificada.
 *
 * Para desarrollo local, usa: npm run start:local
 * Para desarrollo remoto, usa: npm run start:develop
 */

export const environment = {
  /**
   * Indica si la aplicación está en modo producción
   * @type {boolean}
   */
  production: false,

  /**
   * Nombre del entorno actual
   * @type {string}
   */
  environmentName: 'default',

  /**
   * URL base de la API principal del sistema de inventario
   * @type {string}
   */
  apiUrl: 'http://localhost:3000/api',

  /**
   * URL base de la API de autenticación y seguridad
   * @type {string}
   */
  apiAuth: 'http://localhost:3000/api/auth',

  /**
   * URL base de la API de reportes
   * @type {string}
   */
  apiReports: 'http://localhost:3000/api/reports',

  /**
   * Tiempo de expiración del token en minutos
   * @type {number}
   */
  tokenExpirationMinutes: 60,

  /**
   * Habilitar logs en consola para desarrollo
   * @type {boolean}
   */
  enableDebugLogs: true,

  /**
   * Configuración de paginación por defecto
   */
  pagination: {
    defaultPageSize: 10,
    pageSizeOptions: [5, 10, 25, 50, 100],
  },
};
