# Sesión y seguridad por roles en el frontend

## Proveedor único

`src/context/AuthContext.jsx` es la única fuente del estado de sesión. `src/hooks/useAuth.js` solo re-exporta `useAuthContext`, por lo que `MainLayout`, `RutaProtegida`, barras laterales, `Checkout` y las páginas de administración comparten el mismo objeto.

`index.js` envuelve la aplicación en `AuthProvider`:

```jsx
<React.StrictMode>
  <AuthProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </AuthProvider>
</React.StrictMode>
```

## Datos guardados

- `sessionStorage.aromaesencial_token`: JWT vigente de la pestaña.
- `sessionStorage.aromaesencial_sesion`: perfil del usuario.
- `localStorage.aromaesencial_perfil`: perfil mínimo para recuperar la sesión tras `refresh`; nunca guarda contraseñas.

`guardarSesionAPI()` exige un JWT con `exp` y `sub` coherente con el correo del perfil. Un token sin claims legibles se entrega al backend para que lo valide, pero no habilita una sesión falsa en React.

## Recuperación y renovación

Al montar, `AuthProvider` intenta `obtenerSesion()`. Solo si no hay sesión pero existe un perfil previo, solicita `POST /auth/refresh` mediante la cookie HttpOnly. `verificandoSesion` mantiene las rutas protegidas en espera mientras termina esa comprobación.

`apiFetch` renueva una vez cuando una petición protegida responde `401`. Varias peticiones simultáneas comparten la renovación en curso; si otra ya cambió el token, se reintenta con el nuevo sin volver a llamar a `/auth/refresh`.

## Menús por rol

- `admin`: menú de administrador (Dashboard, Productos, Órdenes, Reportes, Usuarios); carrito oculto.
- `vendedor`: menú de vendedor (Productos, Órdenes); carrito oculto.
- `cliente` o visitante: menú público (Inicio, Productos, Categorías, Ofertas, Nosotros, Blog, Contacto) y carrito.

El acceso a `/admin/*` y `/vendedor/*` está protegido por `RutaProtegida`. Un visitante va a `/login`; un usuario con rol distinto vuelve a `/`.

## Cierre de sesión

`logout()` llama a `POST /auth/logout` para revocar la cookie, limpia almacenamiento y notifica a todos los consumidores mediante `EVENTO_SESION`. El cierre también incrementa una versión interna para impedir que una renovación pendiente restaure la sesión.
