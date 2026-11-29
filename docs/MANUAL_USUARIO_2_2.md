# Manual de usuario AromaEsencial — versión 2.2 (capturas reales)

Este documento describe flujos que existen en el código actual. Las capturas insertadas son **reales**, tomadas con Chrome headless sobre el sistema ejecutándose con **MySQL 8.0.46** el 28/11/2026; no se usaron imágenes inventadas ni texto simulado. El PDF `Manual_Usuario_AromaEsencial.pdf` corresponde a la versión 2.1 y menciona “IntegranteA”; este borrador usa los nombres reales del equipo.

> Alcance de la revisión: antes de guardar cada imagen se comprobó el texto visible del DOM (las 20 capturas pasaron, `21/21` comprobaciones incluida la igualdad Dashboard/Reportes). No se hizo revisión visual ni OCR de las imágenes: el modelo no puede desplegarlas y no hay `tesseract`/`pytesseract`/`cv2` instalados. Detalle e hashes en `evidencias/MANIFEST_CAPTURAS.md` (fuera del repositorio).

## 1. Preparación

1. Backend: definir `JWT_SECRET`, `DB_USER` y `DB_PASSWORD` **en el entorno de la sesión** (la contraseña no se escribe en archivos) y ejecutar `.\iniciar-backend.ps1` desde `C:\Proyectos\AromaEsencial\`. El perfil por defecto usa MySQL 8.0 en `localhost:3306`; el perfil `h2` queda solo para pruebas/arranque sin MySQL y **no se usó** en estas capturas.
2. Frontend: `npm ci`, copiar `.env.example` a `.env` solo si se cambia la URL y ejecutar `npm start` con `REACT_APP_API_URL=http://localhost:8080/api/v1`.
3. Abrir `http://localhost:3000`. La API queda en `http://localhost:8080/api/v1`.

Usuarios de demostración del `DataSeeder` (solo desarrollo): `admin@duoc.cl / admin123`, `vendedor@duoc.cl / vendedor123` y `cliente@duoc.cl / cliente123`.

**M-01 — Inicio con catálogo real (backend MySQL + frontend React).**

![M-01 Inicio](capturas/M01-inicio.png)

## 2. Inicio de sesión y menú por rol

1. Entrar a `/login` y usar un correo permitido (`@duoc.cl`, `@profesor.duoc.cl` o `@gmail.com`) con contraseña de 8 a 72 caracteres.
2. Si las credenciales son válidas, `AuthProvider` guarda el JWT y el perfil; el menú cambia según el rol.
3. Administrador: menú con Dashboard, Productos, Órdenes, Reportes y Usuarios.
4. Vendedor: menú con Productos y Órdenes.
5. Cliente: menú público con catálogo, carrito y opción de cerrar sesión.

**CP-03 — Login válido (cliente).**

![CP-03 Login válido](capturas/CP03-login-valido.png)

**CP-04 — Login inválido: alerta “Correo o contraseña incorrectos.”**

![CP-04 Login inválido](capturas/CP04-login-invalido.png)

**M-02 — Menú de administrador.**

![M-02 Menú admin](capturas/M02-menu-admin.png)

**M-03 — Menú de vendedor.**

![M-03 Menú vendedor](capturas/M03-menu-vendedor.png)

**M-04 — Menú de cliente.**

![M-04 Menú cliente](capturas/M04-menu-cliente.png)

## 3. Administrador

1. **Productos:** `/admin/productos` permite crear, editar y eliminar. La categoría se toma de `categoriaNombre` cuando viene del backend.
2. **Categorías:** `/admin/categorias` administra las categorías usadas por el catálogo.
3. **Stock crítico:** `/admin/stock-critico` lista productos bajo umbral.
4. **Órdenes:** `/admin/ordenes` y `/admin/ordenes/:id` permiten revisar boletas y cambiar el estado.
5. **Usuarios:** `/admin/usuarios` permite administrar cuentas, sin exponer contraseñas.
6. **Reportes:** `/admin/reportes` calcula ventas, ticket promedio, estados y productos más vendidos solo a partir de órdenes recibidas; excluye canceladas y rechazadas.

**CP-12 — Producto `PF-EP3-01` creado y editado en MySQL (`Captura EP3 Editado`).**

![CP-12 CRUD producto](capturas/CP12-crud-producto.png)

**CP-14 — Cambio de estado de una boleta real.**

![CP-14 Cambio de estado](capturas/CP14-cambio-estado.png)

**M-05 — Reportes calculados desde boletas reales.**

![M-05 Reportes](capturas/M05-reportes.png)

**M-06 — Dashboard: “Ventas acumuladas” con el mismo valor que M-05 ($576.750 en la última ejecución de capturas).**

![M-06 Dashboard](capturas/M06-dashboard.png)

**M-07 — Recarga con sesión de administrador activa: permanece en `/admin`.**

![M-07 Recarga con sesión activa](capturas/M07-recarga-sesion.png)

## 4. Vendedor

1. Entrar a `/vendedor/productos` para consultar el catálogo asignado a su panel.
2. Entrar a `/vendedor/ordenes` y al detalle de una orden para revisar boletas.
3. Un vendedor no puede entrar a `/admin/*`: `RutaProtegida` lo devuelve a `/`.

**CP-05 — Vista del vendedor (productos y órdenes).**

![CP-05 Vista vendedor](capturas/CP05-vista-vendedor.png)

**M-08 — Acceso denegado a `/admin` con rol vendedor: redirección a `/`.**

![M-08 Acceso denegado](capturas/M08-acceso-denegado.png)

## 5. Cliente

1. Navegar `/productos`, `/categorias` u `/ofertas`.
2. Agregar productos al carrito desde una tarjeta o el detalle.
3. Revisar `/carrito`, aplicar un cupón válido cuando corresponda y continuar a `/checkout`.
4. El backend calcula totales, valida stock con bloqueo pesimista y devuelve la boleta creada; recién entonces se vacía el carrito.

**CP-17 — Carrito con producto y subtotal.**

![CP-17 Carrito](capturas/CP17-carrito.png)

**CP-18 — Compra confirmada con boleta real creada por Spring Boot.**

![CP-18 Compra confirmada](capturas/CP18-compra-confirmada.png)

## 6. Cierre de sesión

El botón “Cerrar sesión” llama a `POST /auth/logout`, revoca la cookie de renovación, limpia `sessionStorage`/`localStorage` y devuelve al inicio. Si una renovación estaba en curso, se descarta para no restaurar la sesión.

**M-09 — Cierre de sesión y retorno a `/`.**

![M-09 Cierre de sesión](capturas/M09-cierre-sesion.png)

## 7. Swagger / documentación de la API

Las capturas se tomaron en `http://localhost:8080/swagger-ui.html` con el backend sobre MySQL. Los tags mostrados son `Autenticación`, `Boletas`, `Categorías`, `Estado`, `Productos` y `Usuarios`.

**S-01 — Vista general de Swagger.**

![S-01 Swagger general](capturas/S01-swagger-general.png)

**S-02 — Authorize aplicado con un JWT real de administrador (`Logout visible`).**

![S-02 Swagger Authorize](capturas/S02-swagger-authorize.png)

**S-03 — CRUD de Productos (7 operaciones) y Usuarios (5 operaciones).**

![S-03 Swagger CRUD](capturas/S03-swagger-crud.png)

**S-04 — Boletas (4 operaciones) y Autenticación (4 operaciones).**

![S-04 Swagger boletas y auth](capturas/S04-swagger-boletas.png)

## 8. Estado de la documentación

- Las 20 capturas de `GUIA_CAPTURAS.md` están incorporadas: M-01 a M-09, CP-03/04/05/12/14/17/18 y S-01 a S-04. Ninguna quedó pendiente ni fue sustituida.
- Equipo de 4 integrantes (autorización del docente pendiente de adjuntar). No se inventa fecha ni texto de autorización.
- Los totales varían entre ejecuciones reales porque MySQL conserva las boletas: `$176.790` en la prueba de navegador y `$576.750` en la última pasada de capturas; en cada pasada, Dashboard y Reportes coincidieron.
