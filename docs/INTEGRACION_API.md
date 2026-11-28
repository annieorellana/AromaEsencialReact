# Integración React ↔ Spring Boot

Base de la API: `http://localhost:8080/api/v1`. El cliente la define una sola vez en `src/api/config.js` y puede sobreescribirla con `REACT_APP_API_URL` (ver `.env.example`).

## Cliente HTTP

`src/api/httpClient.js` concentran las peticiones protegidas:

1. Lee el JWT con `obtenerToken()` y lo envía como `Authorization: Bearer <token>`.
2. Envía `credentials: 'include'` para que el navegador adjunte la cookie `refreshToken` HttpOnly.
3. Si la respuesta es `401`, usa `renovarSesion()` una sola vez y reintenta con el JWT nuevo.
4. `apiFetchRuta('productos')` es el atajo para rutas relativas a `/api/v1`.

`src/services/apiFetch.js` solo re-exporta esa implementación para no romper importaciones antiguas.

## Endpoints consumidos por el frontend

| Servicio React | Rutas | Uso |
|---|---|---|
| `authApi.js` | `POST /auth/login`, `/auth/registro`, `/auth/refresh`, `/auth/logout` | Sesión y alta de clientes |
| `CatalogoApi.js` | `GET/POST/PUT/DELETE /productos`, `/categorias`, `/productos/ofertas`, `/productos/stock-critico` | Catálogo, ofertas y stock crítico |
| `orderService.js` | `POST /boletas`, `GET /boletas`, `GET /boletas/{id}`, `PATCH /boletas/{id}/estado` | Compra, historial y cambios de estado |
| `usuariosApi.js`, `usuarioApi.js` | `GET/POST/PUT/DELETE /usuarios` | Administración de usuarios y datos del dashboard |

Prueba mínima de integración: `GET /estado` es pública y responde sin JWT.

## Contrato de autenticación

- `POST /auth/login` responde `{ token, tipo: "Bearer", id, nombre, correo, rol }` y establece la cookie `refreshToken`.
- `POST /auth/refresh` rota la cookie y responde `{ token, tipo }`. Reutilizar una cookie ya rotada da `401`.
- `POST /auth/logout` revoca la cookie y limpia la sesión.
- `RutaProtegida`, las barras laterales, el menú principal y `Checkout` leen la sesión desde `AuthProvider`.

## Roles

| Pantalla / acción | `admin` | `vendedor` | `cliente` |
|---|:-:|:-:|:-:|
| Catálogo público y compra | ✔ | ✔ | ✔ |
| Panel `/admin` | ✔ | — | — |
| Panel `/vendedor` | — | ✔ | — |
| Productos: crear / editar / eliminar | ✔ | — | — |
| Usuarios, reportes y stock crítico | ✔ | — | — |
| Cambiar estado de órdenes | ✔ | — | — |
| Ver sus propias órdenes | ✔ | ✔ | ✔ |

Los roles del backend se normalizan en `normalizarRol()`: `ADMINISTRADOR → admin`, `VENDEDOR → vendedor`, `CLIENTE → cliente`. Un valor ausente devuelve `null` y no habilita rutas.

## Errores

El backend responde con `ApiError` (`timestamp`, `status`, `error`, `mensaje`, `ruta`, `detalles[]`). Los servicios React leen `mensaje`, `message`, `detail` o `error` y muestran el texto en la interfaz.

Un `Origin` externo es bloqueado por CORS antes del controlador, con cuerpo plano `Invalid CORS request`. Sin cabecera `Origin`, `AuthController` valida el `Referer` y responde `403` con `ApiError`.

## Validaciones alineadas

- Correo: `@duoc.cl`, `@profesor.duoc.cl` o `@gmail.com`.
- Contraseña: 8 a 72 caracteres (`src/utils/validarPassword.js`).
- Categoría: se muestra `categoriaNombre || categoria` (`src/utils/categoriaProducto.js`), porque el DTO del backend usa `categoriaNombre`.
- Órdenes: `detalles[].nombreProducto` y `total` del DTO; los estados cancelados/rechazados no cuentan como venta.
