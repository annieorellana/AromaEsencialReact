# Manual de usuario AromaEsencial — versión 2.2 (borrador verificable)

Este documento describe flujos que existen en el código actual. No incluye capturas inventadas: cada paso marcado como `[CAPTURA PENDIENTE]` debe completarse con una imagen real tomada en el navegador. El PDF `Manual_Usuario_AromaEsencial.pdf` corresponde a la versión 2.1 y menciona “IntegranteA”; este borrador usa los nombres reales del equipo.

## 1. Preparación

1. Backend: definir `JWT_SECRET` y ejecutar `.\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=h2"`.
2. Frontend: `npm ci`, copiar `.env.example` a `.env` si se cambia la URL y ejecutar `npm start`.
3. Abrir `http://localhost:3000`. La API queda en `http://localhost:8080/api/v1`.

Usuarios de demostración del `DataSeeder` (solo desarrollo): `admin@duoc.cl / admin123`, `vendedor@duoc.cl / vendedor123` y `cliente@duoc.cl / cliente123`.

`[CAPTURA PENDIENTE: pantalla de inicio con el backend y el frontend ejecutándose]`

## 2. Inicio de sesión y menú por rol

1. Entrar a `/login` y usar un correo permitido (`@duoc.cl`, `@profesor.duoc.cl` o `@gmail.com`) con contraseña de 8 a 72 caracteres.
2. Si las credenciales son válidas, `AuthProvider` guarda el JWT y el perfil; el menú cambia según el rol.
3. Administrador: menú con Dashboard, Productos, Órdenes, Reportes y Usuarios.
4. Vendedor: menú con Productos y Órdenes.
5. Cliente: menú público con catálogo, carrito y opción de cerrar sesión.

`[CAPTURA PENDIENTE CP-03: login con credenciales válidas]`
`[CAPTURA PENDIENTE CP-04: login con credenciales inválidas]`
`[CAPTURA PENDIENTE: menú admin]`
`[CAPTURA PENDIENTE: menú vendedor]`
`[CAPTURA PENDIENTE: menú cliente]`

## 3. Administrador

1. **Productos:** `/admin/productos` permite crear, editar y eliminar. La categoría se toma de `categoriaNombre` cuando viene del backend.
2. **Categorías:** `/admin/categorias` administra las categorías usadas por el catálogo.
3. **Stock crítico:** `/admin/stock-critico` lista productos bajo umbral.
4. **Órdenes:** `/admin/ordenes` y `/admin/ordenes/:id` permiten revisar boletas y cambiar el estado.
5. **Usuarios:** `/admin/usuarios` permite administrar cuentas, sin exponer contraseñas.
6. **Reportes:** `/admin/reportes` calcula ventas, ticket promedio, estados y productos más vendidos solo a partir de órdenes recibidas; excluye canceladas y rechazadas.

`[CAPTURA PENDIENTE CP-12: CRUD de producto]`
`[CAPTURA PENDIENTE CP-14: cambio de estado de orden]`
`[CAPTURA PENDIENTE: reportes con datos reales del entorno]`

## 4. Vendedor

1. Entrar a `/vendedor/productos` para consultar el catálogo asignado a su panel.
2. Entrar a `/vendedor/ordenes` y al detalle de una orden para revisar Boletas.
3. Un vendedor no puede entrar a `/admin/*`: `RutaProtegida` lo devuelve a `/`.

`[CAPTURA PENDIENTE CP-05: vista vendedor]`
`[CAPTURA PENDIENTE: acceso denegado a /admin con rol vendedor]`

## 5. Cliente

1. Navegar `/productos`, `/categorias` u `/ofertas`.
2. Agregar productos al carrito desde una tarjeta o el detalle.
3. Revisar `/carrito`, aplicar un cupón válido cuando corresponda y continuar a `/checkout`.
4. El backend calcula totales, valida stock con bloqueo pesimista y devuelve la boleta creada; recién entonces se vacía el carrito.

`[CAPTURA PENDIENTE CP-17: carrito]`
`[CAPTURA PENDIENTE CP-18: compra confirmada con boleta real]`

## 6. Cierre de sesión

El botón “Cerrar sesión” llama a `POST /auth/logout`, revoca la cookie de renovación, limpia `sessionStorage`/`localStorage` y devuelve al inicio. Si una renovación estaba en curso, se descarta para no restaurar la sesión.

`[CAPTURA PENDIENTE: cierre de sesión y retorno a /]`

## 7. Pendiente de publicación

Para entregar la versión 2.2 en DOCX/PDF se necesita el archivo fuente del manual 2.1 o autorización para regenerarlo desde este borrador, además de las capturas reales listadas. No se sustituyen capturas con texto simulado.
