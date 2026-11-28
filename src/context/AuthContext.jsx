import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react';

import {
  obtenerSesion,
  haySesionGuardada,
  renovarSesion,
  cerrarSesionCompleta,
  normalizarRol,
  EVENTO_SESION
} from '../services/authService';

// ==========================================
// SESIÓN ÚNICA DE AROMAESENCIAL
// ==========================================

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {

  const [usuario, setUsuario] = useState(
    () => obtenerSesion()
  );

  const [
    verificandoSesion,
    setVerificandoSesion
  ] = useState(true);

  const actualizarSesion = useCallback(() => {

    const sesionActual = obtenerSesion();

    setUsuario(
      sesionActual || null
    );

    return sesionActual;

  }, []);

  // ========================================
  // VERIFICACIÓN Y RENOVACIÓN INICIAL
  // ========================================

  useEffect(() => {

    let componenteActivo = true;

    const comprobarSesion = async () => {

      try {

        let sesion = obtenerSesion();

        if (
          !sesion &&
          haySesionGuardada()
        ) {

          // Solo se intenta la cookie HttpOnly si antes
          // existió un inicio de sesión en este navegador.
          sesion = await renovarSesion();

        }

        if (!componenteActivo) {
          return;
        }

        // Volver a leer el almacenamiento: pudo cambiar
        // mientras se renovaba el token.
        setUsuario(
          obtenerSesion() || sesion || null
        );

      } catch (error) {

        console.warn(
          'No fue posible verificar la sesión:',
          error
        );

        if (componenteActivo) {
          setUsuario(obtenerSesion() || null);
        }

      } finally {

        if (componenteActivo) {
          setVerificandoSesion(false);
        }

      }
    };

    const manejarCambioSesion = () => {

      if (!componenteActivo) {
        return;
      }

      actualizarSesion();
      setVerificandoSesion(false);

    };

    // Login, renovación o logout en esta pestaña.
    window.addEventListener(
      EVENTO_SESION,
      manejarCambioSesion
    );

    // Cambios realizados en otra pestaña.
    window.addEventListener(
      'storage',
      manejarCambioSesion
    );

    comprobarSesion();

    return () => {

      componenteActivo = false;

      window.removeEventListener(
        EVENTO_SESION,
        manejarCambioSesion
      );

      window.removeEventListener(
        'storage',
        manejarCambioSesion
      );

    };

  }, [actualizarSesion]);

  // ========================================
  // CIERRE DE SESIÓN
  // ========================================

  const logout = useCallback(async () => {

    try {

      // Revoca el refresh token en Spring Boot
      // y limpia el almacenamiento local.
      await cerrarSesionCompleta();

    } catch (error) {

      console.error(
        'Error al cerrar sesión:',
        error
      );

    } finally {

      setUsuario(null);
      setVerificandoSesion(false);

    }

  }, []);

  // ========================================
  // VALOR COMPARTIDO
  // ========================================

  const valor = useMemo(() => {

    const autenticado =
      usuario !== null &&
      Boolean(usuario?.id);

    const rol =
      autenticado
        ? normalizarRol(usuario.rol)
        : null;

    return {
      usuario,
      autenticado,
      rol,
      verificandoSesion,
      logout,
      actualizarSesion
    };

  }, [
    usuario,
    verificandoSesion,
    logout,
    actualizarSesion
  ]);

  return (
    <AuthContext.Provider value={valor}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const contexto = useContext(AuthContext);

  if (!contexto) {
    throw new Error(
      'useAuth debe usarse dentro de AuthProvider.'
    );
  }

  return contexto;
}

export default AuthProvider;
