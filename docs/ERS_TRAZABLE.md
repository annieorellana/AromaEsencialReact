# ERS trazable de AromaEsencial (borrador derivado del código)

Este ERS no sustituye la plantilla oficial del docente. Registra requisitos verificables en el código y en las salidas de prueba reales. La plantilla definitiva queda pendiente de confirmación.

## 1. Alcance

Tienda de perfumes con catálogo público, compra con cálculo en backend, panel de administrador, panel de vendedor, autenticación JWT con renovación por cookie HttpOnly y control por roles.

Actores: visitante, CLIENTE, VENDEDOR y ADMINISTRADOR. Nombres de roles del backend: `CLIENTE`, `VENDEDOR`, `ADMINISTRADOR`; en React se normalizan a `cliente`, `vendedor` y `admin`.

## 2. Requisitos funcionales

| ID | Requisito | Evidencia |
|---|---|---|
| RF-01 | Registro de clientes con RUN módulo 11, correo permitido y contraseña 8–72 | `ValidadorChilenoTest`, `AuthControllerTest`, `validarPassword.js` |
| RF-02 | Login con JWT y cookie `refreshToken` HttpOnly | `AuthControllerTest`, `authApi.js`, `AuthContext.jsx` |
| RF-03 | Renovación del JWT ante `401` sin perder la petición original | `apiFetch` en `httpClient.js`; `sesionYRoles.test.js` |
| RF-04 | Cierre de sesión que revoca la cookie y limpia el cliente | `cerrarSesionCompleta()`, `authService.js` |
| RF-05 | Catálogo y categorías consumidas desde `/api/v1` | `CatalogoApi.js`, `componentesOrganisms.test.js` |
| RF-06 | Creación de boleta con validación de stock por bloqueo pesimista | `BoletaService.java`, `BoletaServiceTest`, `orderService.js` |
| RF-07 | Listado y detalle de órdenes según rol | `BoletaControllerTest`, `SeguridadRolesTest`, `orderService.js` |
| RF-08 | Cambio de estado de órdenes solo para ADMINISTRADOR | `BoletaController`, `SeguridadRolesTest` |
| RF-09 | CRUD de usuarios y productos solo para ADMINISTRADOR | `SeguridadRolesTest`, `CatalogoControllerTest`, `usuariosApi.js` |
| RF-10 | Panel de vendedor con productos y órdenes | `SellerRoutes.jsx`, `PlantillaSeller.jsx`, `sesionYRoles.test.js` |
| RF-11 | Reportes con ventas, ticket, estados y productos más vendidos, sin canceladas | `ResumenReportes.jsx`, `reportesYCategoria.test.js` |
| RF-12 | Menús y rutas protegidas según rol | `AuthProvider`, `RutaProtegida`, `NavbarPrincipal.jsx`, `sesionYRoles.test.js` |

## 3. Requisitos no funcionales

| ID | Requisito | Evidencia |
|---|---|---|
| RNF-01 | JWT con `exp`, `sub` y firma verificada por el backend | `JwtServiceTest` |
| RNF-02 | Contraseñas BCrypt; nunca se devuelven en respuestas | DTOs y `AuthControllerTest` |
| RNF-03 | Errores uniformes `ApiError` | `GlobalExceptionHandler`, `CONTRATO_API.md` |
| RNF-04 | CORS con orígenes permitidos y validación de `Referer` | `CorsConfig`, `AuthControllerTest` |
| RNF-05 | Concurrencia de stock con `PESSIMISTIC_WRITE` | `ProductoRepository.findByIdForUpdate`, `BoletaServiceTest` |
| RNF-06 | Configuración de API centralizada y secreta fuera del repositorio | `src/api/config.js`, `.env.example`, `JWT_SECRET` obligatorio |
| RNF-07 | Pruebas automatizadas backend y frontend | `backend-test-final.txt` (71), `frontend-test-reportes-categoria.txt` (22) |
| RNF-08 | Trazabilidad por commits y `.mailmap` | Historial de ambos repositorios |

## 4. Trazabilidad de entrega

- Base de datos de la ejecución final: MySQL 8.0.46, base `aromaesencial`, verificación cruda en `evidencias\mysql-verificacion.txt`. H2 se usa solo en pruebas unitarias.
- Backend: `main`; salida final `.\mvnw.cmd -B clean test` → 71 pruebas, 0 fallos, 0 errores, `BUILD SUCCESS`.
- Frontend: `main`; `npm test` → `TOTAL: 22 SUCCESS`; `npm run build` → `Compiled successfully.`
- Pruebas reales sobre MySQL: API 21 OK / 0 FAIL; navegador 14 OK / 0 FAIL.
- Capturas reales: M-01 a M-09, CP-03/04/05/12/14/17/18 y S-01 a S-04 (20 PNG, `guias-capturas.log` → 21/21 OK). Detalle en `MANIFEST_CAPTURAS.md`.
- Contrato de API: `AromaEsencialBackend/docs/CONTRATO_API.md`.
- Modelo de datos: `AromaEsencialBackend/docs/MODELO_DATOS.md`.

## 5. Pendientes formales

- Adjuntar la autorización del docente para el equipo de 4 integrantes en `Proyecto/evidencias/`; no se inventa fecha ni texto.
- Confirmar la plantilla oficial de ERS y volcar este contenido si el docente la exige.
- Las capturas reales ya están incorporadas en `MANUAL_USUARIO_2_2.md`, en el Anexo 2 y en `Proyecto/evidencias/`. Queda como limitación declarada la revisión visual/OCR de las imágenes.
