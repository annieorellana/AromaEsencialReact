# Pruebas del frontend

## Cómo ejecutar

```powershell
npm ci
npm test
npm run build
```

Karma usa Chrome Headless y `webpack.DefinePlugin` para definir `process.env.REACT_APP_API_URL` dentro del navegador. Sin esa definición, los servicios que leen la configuración fallaban con `ReferenceError: process is not defined`.

## Resultado real de la ejecución final

```text
TOTAL: 22 SUCCESS
Statements   : 65.03% ( 266/409 )
Branches     : 58.21% ( 202/347 )
Functions    : 66.98% ( 71/106 )
Lines        : 64.95% ( 265/408 )
```

`npm run build`: `Compiled successfully.`

Las salidas completas están en `C:\Proyectos\AromaEsencial\frontend-test-reportes-categoria.txt` y `frontend-build-reportes-categoria.txt`. La línea base anterior quedó registrada en `frontend-test-base.txt` (fallaba por `process is not defined`) y `frontend-test-karma-fix.txt` (primer arreglo, 10/10).

La instalación con `npm ci` informó `added 1448 packages` y `38 vulnerabilities (9 low, 9 moderate, 20 high)`. Es un dato real de npm audit; no se afirma que estén corregidas.

## Cobertura de los casos

| Archivo | Casos cubiertos |
|---|---|
| `componentesAtomsMolecules.test.js` | Render e interacción de `ProductCard` y `Button` |
| `componentesOrganisms.test.js` | Listado de productos desde props |
| `cartServiceComplete.test.js` | Agregar, incrementar y limitar por stock |
| `serviciosCore.test.js` | Dominios de correo, JWT, login, catálogo y normalización de rol ausente |
| `sesionYRoles.test.js` | `AuthProvider`, rutas protegidas, menú por rol y renovación ante 401 |
| `reportesYCategoria.test.js` | Ventas/ticket/productos más vendidos, `categoriaNombre` y contraseña 8–72 |

## Fixture de reportes

`reportesYCategoria.test.js` usa datos **de prueba**, no ventas reales: tres órdenes válidas por `150.000 + 120.000 + 172.170 = 442.170` y una cancelada de `99.999` que debe excluirse. El ticket promedio esperado es `147.390`. La finalidad es comprobar el cálculo, no presentar cifras comerciales reales.

## Trazabilidad

Las correcciones de pruebas y código están en los commits:

- `b11d10c fix(test): define process.env en Karma y corrige fixtures de JWT`
- `a5b41b3 feat(api): centraliza URL base y renovacion JWT ante 401`
- `8d390b0 feat(auth): proveedor unico de sesion, rutas y menu por rol`
- `27e53bc fix(reportes): corrige metricas, categoria y longitud de contraseña`
