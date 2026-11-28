import React from 'react';

import {
  cleanup,
  render,
  screen,
  waitFor
} from '@testing-library/react';

import {
  MemoryRouter,
  Route,
  Routes
} from 'react-router-dom';

import {
  AuthProvider,
  useAuthContext
} from '../context/AuthContext';

import {
  guardarSesionAPI
} from '../services/authService';

import {
  apiFetch
} from '../api/httpClient';

import NavbarPrincipal
  from '../components/organisms/NavbarPrincipal';

import RutaProtegida
  from '../components/RutaProtegida';

// ==========================================
// FIXTURES DE SESIÓN (DATOS DE PRUEBA)
// ==========================================

function jwtDePrueba(
  correo,
  rol,
  expiration = Math.floor(Date.now() / 1000) + 3600
) {
  const payload = {
    sub: correo,
    rol,
    exp: expiration
  };

  return `header.${btoa(JSON.stringify(payload))}.firma`;
}

function guardarSesionDePrueba(
  rol,
  correo = 'prueba@duoc.cl'
) {
  guardarSesionAPI({
    token: jwtDePrueba(correo, rol),
    id: 17,
    nombre: 'Usuario',
    apellido: 'Prueba',
    correo,
    rol
  });
}

describe(
  'Sesión única, rutas protegidas y menús por rol',
  () => {

    let fetchOriginal;

    beforeEach(() => {

      localStorage.clear();
      sessionStorage.clear();

      fetchOriginal = window.fetch;

    });

    afterEach(() => {

      cleanup();

      window.fetch = fetchOriginal;

      localStorage.clear();
      sessionStorage.clear();

    });

    // ======================================
    // CONTEXTO ÚNICO
    // ======================================

    it(
      'AuthProvider expone el rol normalizado desde la sesión guardada',
      async () => {

        guardarSesionDePrueba('ADMINISTRADOR');

        function Sonda() {
          const { autenticado, rol } =
            useAuthContext();

          return (
            <div>
              <span data-testid="rol">
                {String(rol)}
              </span>

              <span data-testid="autenticado">
                {String(autenticado)}
              </span>
            </div>
          );
        }

        render(
          <AuthProvider>
            <Sonda />
          </AuthProvider>
        );

        await waitFor(() => {

          expect(
            screen.getByTestId('rol').textContent
          ).toBe('admin');

        });

        expect(
          screen.getByTestId('autenticado').textContent
        ).toBe('true');

      }
    );

    // ======================================
    // RUTAS PROTEGIDAS
    // ======================================

    function crearElementosRuta() {
      return (
        <Routes>

          <Route
            path="/admin"
            element={
              <RutaProtegida rolesPermitidos={['admin']}>
                <p>Contenido de administrador</p>
              </RutaProtegida>
            }
          />

          <Route
            path="/login"
            element={<p>Pantalla de login</p>}
          />

          <Route
            path="/"
            element={<p>Inicio público</p>}
          />

        </Routes>
      );
    }

    function renderRuta(ruta) {
      render(
        <AuthProvider>
          <MemoryRouter initialEntries={[ruta]}>
            {crearElementosRuta()}
          </MemoryRouter>
        </AuthProvider>
      );
    }

    it(
      'RutaProtegida envía a login a un visitante sin sesión',
      async () => {

        renderRuta('/admin');

        expect(
          await screen.findByText(
            'Pantalla de login'
          )
        ).toBeTruthy();

      }
    );

    it(
      'RutaProtegida rechaza a un vendedor en una ruta de administrador',
      async () => {

        guardarSesionDePrueba('VENDEDOR');

        renderRuta('/admin');

        expect(
          await screen.findByText(
            'Inicio público'
          )
        ).toBeTruthy();

      }
    );

    it(
      'RutaProtegida permite el acceso al rol autorizado',
      async () => {

        guardarSesionDePrueba('ADMINISTRADOR');

        renderRuta('/admin');

        expect(
          await screen.findByText(
            'Contenido de administrador'
          )
        ).toBeTruthy();

      }
    );

    // ======================================
    // MENÚ SEGÚN ROL
    // ======================================

    function BarraConSesion() {
      const sesion = useAuthContext();

      return (
        <NavbarPrincipal
          usuario={sesion.usuario}
          autenticado={sesion.autenticado}
          rol={sesion.rol}
          logout={sesion.logout}
          cantidadCarrito={0}
        />
      );
    }

    function renderBarra() {
      render(
        <AuthProvider>
          <MemoryRouter>
            <BarraConSesion />
          </MemoryRouter>
        </AuthProvider>
      );
    }

    it(
      'el menú de administrador muestra Reportes y oculta el carrito',
      async () => {

        guardarSesionDePrueba('ADMINISTRADOR');

        renderBarra();

        expect(
          await screen.findByRole('link', {
            name: 'Reportes'
          })
        ).toBeTruthy();

        expect(
          screen.queryByText(/Carrito/)
        ).toBeNull();

      }
    );

    it(
      'el menú de vendedor muestra Órdenes y oculta el acceso público',
      async () => {

        guardarSesionDePrueba('VENDEDOR');

        renderBarra();

        expect(
          await screen.findByRole('link', {
            name: 'Órdenes'
          })
        ).toBeTruthy();

        expect(
          screen.queryByText('Iniciar sesión')
        ).toBeNull();

      }
    );

    it(
      'el menú de cliente conserva catálogo público y no muestra Administración',
      async () => {

        guardarSesionDePrueba('CLIENTE');

        renderBarra();

        expect(
          await screen.findByRole('link', {
            name: 'Inicio'
          })
        ).toBeTruthy();

        expect(
          screen.queryByText('Administración')
        ).toBeNull();

        expect(
          screen.queryByText(/Carrito/)
        ).toBeTruthy();

      }
    );

    // ======================================
    // RENOVACIÓN ANTE 401
    // ======================================

    it(
      'apiFetch renueva el JWT una vez y reintenta con el token nuevo',
      async () => {

        const correo = 'renovacion@duoc.cl';

        const tokenViejo =
          jwtDePrueba(correo, 'CLIENTE');

        // `exp` distinto garantiza un JWT visiblemente nuevo.
        const tokenNuevo =
          jwtDePrueba(
            correo,
            'CLIENTE',
            Math.floor(Date.now() / 1000) + 7200
          );

        guardarSesionAPI({
          token: tokenViejo,
          id: 23,
          nombre: 'Natalia',
          apellido: 'Prueba',
          correo,
          rol: 'CLIENTE'
        });

        const autorizaciones = [];
        let refrescos = 0;

        window.fetch = async (url, opciones = {}) => {

          const cabeceras = new Headers(
            opciones.headers || {}
          );

          if (String(url).endsWith('/auth/refresh')) {

            refrescos += 1;

            return {
              ok: true,
              status: 200,
              json: async () => ({
                token: tokenNuevo,
                tipo: 'Bearer'
              })
            };
          }

          const tokenEnviado =
            cabeceras.get('Authorization');

          autorizaciones.push(tokenEnviado);

          if (autorizaciones.length === 1) {
            return {
              ok: false,
              status: 401,
              text: async () => '{}'
            };
          }

          return {
            ok: true,
            status: 200,
            text: async () => '{"ok":true}'
          };
        };

        const respuesta =
          await apiFetch(
            'http://localhost:8080/api/v1/productos'
          );

        expect(respuesta.ok).toBeTrue();
        expect(refrescos).toBe(1);
        expect(autorizaciones.length).toBe(2);
        expect(autorizaciones[0]).toBe(
          `Bearer ${tokenViejo}`
        );
        expect(autorizaciones[1]).toBe(
          `Bearer ${tokenNuevo}`
        );

      }
    );

  }
);
