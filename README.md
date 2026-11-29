# AromaEsencial — Frontend React

Cliente React de la tienda de perfumes **AromaEsencial** · DSY1104 Desarrollo Fullstack II · Evaluación Parcial 3.
Backend: repositorio `AromaEsencialBackend`.

**Stack:** React 19 · React Router 7 · React-Bootstrap 5 · Recharts · Jasmine + Karma + React Testing Library · Chrome Headless.

Equipo de 4 integrantes (autorización del docente pendiente de adjuntar). No se inventa fecha ni contenido de autorización.

## Ejecución

```powershell
npm ci
Copy-Item .env.example .env   # opcional: cambiar la URL del backend
npm start
```

La variable `REACT_APP_API_URL` se lee al compilar. El valor por defecto es `http://localhost:8080/api/v1`.
Después de modificar `.env` hay que reiniciar `npm start`. El archivo `.env` está ignorado por Git; `.env.example` es la plantilla versionada.

## Integración con el backend

- `src/api/config.js`: única definición de la URL base (`API_BASE_URL`, `API_AUTH_URL`, `urlApi`).
- `src/api/httpClient.js`: `apiFetch` agrega `Authorization: Bearer <token>`, envía `credentials: 'include'` y renueva el JWT una vez ante un `401`.
- `src/services/apiFetch.js`: re-export de compatibilidad para los servicios existentes.
- `src/services/authApi.js`, `CatalogoApi.js`, `orderService.js`, `usuariosApi.js`, `usuarioApi.js`: consumen la configuración centralizada.

La sesión vive en un único `AuthProvider` (`src/context/AuthContext.jsx`); `useAuth`, `MainLayout`, `RutaProtegida`, barras laterales y `Checkout` comparten ese estado. Los roles del backend `ADMINISTRADOR`, `VENDEDOR` y `CLIENTE` se normalizan a `admin`, `vendedor` y `cliente`. Un rol ausente es `null`, nunca `cliente`.

Detalle de rutas, matriz de permisos y flujo de renovación: `docs/INTEGRACION_API.md` y `docs/SESION_ROLES.md`.

## Pruebas y verificación

```powershell
npm test
npm run build
```

Resultado real de la verificación final:

| Comando | Resultado |
|---|---|
| `npm test` | `TOTAL: 22 SUCCESS` |
| `npm run build` | `Compiled successfully.` |
| Prueba API sobre MySQL 8.0.46 | 21 OK, 0 FAIL |
| Prueba en navegador sobre MySQL | 14 OK, 0 FAIL |
| Capturas de `GUIA_CAPTURAS.md` | 20 PNG reales; 21/21 comprobaciones |

Cobertura informada por Karma en esa misma ejecución:

| Indicador | Valor |
|---|---:|
| Statements | 65,03 % (266/409) |
| Branches | 58,21 % (202/347) |
| Functions | 66,98 % (71/106) |
| Lines | 64,95 % (265/408) |

Las salidas completas quedaron fuera del repositorio, en `C:\Proyectos\AromaEsencial\`:

- `frontend-test-reportes-categoria.txt`
- `frontend-build-reportes-categoria.txt`
- `frontend-npm-ci.txt` (`added 1448 packages`; `38 vulnerabilities (9 low, 9 moderate, 20 high)` informadas por npm, sin corregir en este bloque)

Archivos de prueba:

- `componentesAtomsMolecules.test.js`: componentes básicos y moléculas.
- `componentesOrganisms.test.js`: organismos del catálogo.
- `cartServiceComplete.test.js`: carrito.
- `serviciosCore.test.js`: autenticación JWT y productos.
- `sesionYRoles.test.js`: proveedor único, rutas protegidas, menús por rol y renovación ante 401.
- `reportesYCategoria.test.js`: métricas de reportes, `categoriaNombre` y validación de contraseña 8–72.

Detalle y trazabilidad: `docs/PRUEBAS.md`.

## Equipo

| Integrante | Responsable principal |
|---|---|
| Anastasia Orellana | Base del backend y README |
| Tamara Gutiérrez | Integración React–Spring del catálogo, CRUD de usuarios y pruebas |
| Martina Aedo | Boletas/órdenes, vista vendedor, dashboard, PRs y merges |
| Natalia Yañez | JWT, seguridad por roles, sesiones y rutas protegidas |

La trazabilidad de autores también está en `.mailmap` y en `docs/DIVISION_EQUIPO.md`. Natalia expone en la presentación JWT, seguridad por roles, sesiones y rutas protegidas.

## Documentación

- `docs/INTEGRACION_API.md`
- `docs/SESION_ROLES.md`
- `docs/PRUEBAS.md`
- `docs/DIVISION_EQUIPO.md`
- `docs/MANUAL_USUARIO_2_2.md` (flujos reales con las 20 capturas tomadas sobre MySQL, copiadas en `docs/capturas/`; detalle en `MANIFEST_CAPTURAS.md` de `Proyecto/evidencias/`)
