// Configuración de la API sin dependencias (evita ciclos de importación).
// REACT_APP_API_URL se lee en tiempo de compilación; reiniciar `npm start`
// después de cambiar .env.

export const API_BASE_URL = (
  process.env.REACT_APP_API_URL ||
  'http://localhost:8080/api/v1'
).replace(/\/+$/, '');

export const urlApi = (ruta = '') =>
  `${API_BASE_URL}/${String(ruta).replace(/^\/+/, '')}`;

export const API_AUTH_URL = urlApi('auth');
