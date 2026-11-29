# Informe técnico — cierre de la Evaluación Parcial 3

## 1. Estado verificado

| Componente | Comando | Salida real |
|---|---|---|
| Backend | `.\mvnw.cmd -B clean test` | `Tests run: 71, Failures: 0, Errors: 0, Skipped: 0`; `BUILD SUCCESS` (H2 solo en pruebas unitarias) |
| Frontend | `npm test` | `TOTAL: 22 SUCCESS` |
| Frontend | `npm run build` | `Compiled successfully.` |
| Instalación | `npm ci` | `added 1448 packages`; `38 vulnerabilities (9 low, 9 moderate, 20 high)` |
| API sobre MySQL 8.0.46 | `manual_api_test.py` | **21 OK, 0 FAIL** (`manual-api-test.txt`) |
| Navegador sobre MySQL | `manual_browser_test.mjs` | **14 OK, 0 FAIL** (`manual-browser-test.txt`) |
| Capturas de la guía | `guias_capturas.mjs` | **21/21 OK**; 20 PNG reales (`guias-capturas.log`, `MANIFEST_CAPTURAS.md`) |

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
- Las 20 capturas de `GUIA_CAPTURAS.md` ya están tomadas sobre MySQL 8.0 e incorporadas al manual y al Anexo 2; no quedó ninguna pendiente ni se sustituyó por texto. No se hizo revisión visual ni OCR: solo se verificó el DOM al capturar y la integridad de los archivos.
- Sigue pendiente únicamente la autorización del docente para el equipo de 4 integrantes. No se inventa fecha ni contenido.
- Los cambios de esta revisión se publican en `main` en ambos repositorios y los zips se regeneran con `git archive main`.
- El PDF de manual 2.1 no tiene DOCX fuente y contiene “IntegranteA”; la versión 2.2 se documenta desde `MANUAL_USUARIO_2_2.md` sin reclamar un fuente inexistente.

## 4. Responsables

Anastasia Orellana (base backend y README), Tamara Gutiérrez (integración catálogo, CRUD usuarios y pruebas), Martina Aedo (boletas, vendedor, dashboard, PRs y merges) y Natalia Yañez (JWT, roles, sesiones y rutas protegidas).

Equipo de 4 integrantes (autorización del docente pendiente de adjuntar).
