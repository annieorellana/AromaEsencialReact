# Informe técnico — cierre de la Evaluación Parcial 3

## 1. Estado verificado

| Componente | Comando | Salida real |
|---|---|---|
| Backend | `.\mvnw.cmd -B clean test` | `Tests run: 71, Failures: 0, Errors: 0, Skipped: 0`; `BUILD SUCCESS` |
| Frontend | `npm test` | `TOTAL: 22 SUCCESS` |
| Frontend | `npm run build` | `Compiled successfully.` |
| Instalación | `npm ci` | `added 1448 packages`; `38 vulnerabilities (9 low, 9 moderate, 20 high)` |

Las salidas están en `C:\Proyectos\AromaEsencial\backend-test-final.txt`, `frontend-test-reportes-categoria.txt`, `frontend-build-reportes-categoria.txt` y `frontend-npm-ci.txt`.

## 2. Decisiones técnicas del cierre

1. **URL única:** `src/api/config.js` define `API_BASE_URL`; todos los servicios la consumen. `.env.example` documenta `REACT_APP_API_URL` y `.env` queda ignorado.
2. **Renovación coordinada:** `httpClient.js` reintenta una sola vez tras `401` y comparte la renovación entre peticiones simultáneas.
3. **Sesión única:** `AuthProvider` reemplaza las instancias independientes de `useAuth` en `MainLayout`, `RutaProtegida` y barras laterales.
4. **Roles:** normalización estricta; un rol ausente es `null`. Menús y rutas derivan del mismo estado.
5. **Reportes:** se usa el DTO real (`detalles`, `nombreProducto`, `total`) y se normalizan estados para excluir canceladas/rechazadas.
6. **Contratos alineados:** `categoriaNombre || categoria` y contraseña 8–72 en registro y login.

## 3. Riesgos y pendientes honestos

- `npm audit` informa 38 vulnerabilidades; no se afirma que estén resueltas.
- La evidencia de autorización del docente y las capturas CP-03, CP-04, CP-05, CP-12, CP-14, CP-17, CP-18, Swagger y manual 2.2 siguen pendientes de aporte del usuario.
- No se realizó `push` ni `merge` nuevo durante este cierre; las ramas de trabajo son locales hasta confirmación.
- El PDF de manual 2.1 no tiene DOCX fuente y contiene “IntegranteA”; para publicar la 2.2 se necesita el fuente o autorización para regenerarlo desde `MANUAL_USUARIO_2_2.md`.

## 4. Responsables

Anastasia Orellana (base backend y README), Tamara Gutiérrez (integración catálogo, CRUD usuarios y pruebas), Martina Aedo (boletas, vendedor, dashboard, PRs y merges) y Natalia Yañez (JWT, roles, sesiones y rutas protegidas).

Equipo de 4 integrantes, con autorización del docente. La evidencia se solicita en `Proyecto/evidencias/`.
