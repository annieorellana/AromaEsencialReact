// Compatibilidad con los servicios existentes.
// La implementación única vive en src/api/httpClient.js.

export {
  apiFetch,
  apiFetchRuta,
  API_BASE_URL,
  API_AUTH_URL,
  urlApi
} from '../api/httpClient';

export { apiFetch as default } from '../api/httpClient';
