import {
  obtenerToken,
  renovarSesion
} from '../services/authService';

import {
  API_BASE_URL,
  API_AUTH_URL,
  urlApi
} from './config';

// ==========================================
// CLIENTE HTTP ÚNICO DE AROMAESENCIAL
// ==========================================
// La configuración vive en ./config y se reexporta aquí
// para que los servicios existentes no cambien de import.

export {
  API_BASE_URL,
  API_AUTH_URL,
  urlApi
};

// ==========================================
// RENOVACIÓN COORDINADA DEL JWT
// ==========================================
// Varias peticiones que reciben 401 al mismo tiempo
// comparten una sola renovación de la cookie HttpOnly.

let renovacionEnCurso = null;

function obtenerTokenRenovado() {

  if (!renovacionEnCurso) {

    renovacionEnCurso = (async () => {

      const tokenAnterior = obtenerToken();

      const sesionRenovada = await renovarSesion();

      // authService guarda el nuevo JWT en sessionStorage.
      const tokenActual = obtenerToken();

      if (
        tokenActual &&
        tokenActual !== tokenAnterior
      ) {
        return tokenActual;
      }

      // Compatibilidad con una respuesta que entregue el token directo.
      const tokenDevuelto = sesionRenovada?.token;

      return (
        tokenDevuelto &&
        tokenDevuelto !== tokenAnterior
      )
        ? tokenDevuelto
        : null;

    })().finally(() => {
      renovacionEnCurso = null;
    });
  }

  return renovacionEnCurso;
}

// ==========================================
// PETICIÓN AUTENTICADA CON REINTENTO ÚNICO
// ==========================================

export async function apiFetch(
  url,
  opciones = {}
) {

  const realizarPeticion = (token) => {

    const headers = new Headers(
      opciones.headers || {}
    );

    headers.set(
      'Authorization',
      `Bearer ${token}`
    );

    return fetch(url, {
      ...opciones,
      credentials: 'include',
      headers
    });
  };

  let tokenUsado = obtenerToken();

  if (!tokenUsado) {
    tokenUsado = await obtenerTokenRenovado();
  }

  if (!tokenUsado) {
    throw new Error(
      'No hay una sesión válida. Debes iniciar sesión.'
    );
  }

  let respuesta =
    await realizarPeticion(tokenUsado);

  if (respuesta.status === 401) {

    // Otra petición pudo renovar el JWT mientras esperábamos.
    const tokenEnAlmacenamiento =
      obtenerToken();

    const tokenParaReintento =
      tokenEnAlmacenamiento &&
      tokenEnAlmacenamiento !== tokenUsado

        ? tokenEnAlmacenamiento

        : await obtenerTokenRenovado();

    if (tokenParaReintento) {
      respuesta = await realizarPeticion(
        tokenParaReintento
      );
    }
  }

  return respuesta;
}

/** Versión corta para rutas relativas a /api/v1. */
export function apiFetchRuta(
  ruta,
  opciones = {}
) {
  return apiFetch(urlApi(ruta), opciones);
}

export default apiFetch;
