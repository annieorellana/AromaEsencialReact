# Manual de usuario AromaEsencial — versión 2.2 (capturas reales)

Este documento describe flujos que existen en el código actual. Los entregables finales son `Manual_Usuario_AromaEsencial_v2.2.docx` y `Manual_Usuario_AromaEsencial_v2.2.pdf` (**28 páginas**, índice actualizado y **Anexo A. Documentación interactiva de la API (Swagger)** en la página 26). Las capturas son reales; no se usaron imágenes inventadas ni texto simulado.

> Alcance de la revisión: las imágenes se comprobaron por DOM, hash/OCR y orden de `document.xml` + relaciones `r:embed`. La validación final del manual pasó **46/46 comprobaciones**. Figura 5 (registro), Figura 28 (Dashboard) y Figura 38 (Reportes) usan las capturas `Registro-formulario-v2.png`, `M06-dashboard-v2.png` y `M05-reportes-v2.png`, respectivamente.

## 1. Preparación

1. Backend: definir las variables **en el entorno de la sesión** (la contraseña no se escribe en archivos) y ejecutar el perfil por defecto:

   ```powershell
   $env:JWT_SECRET = "una-cadena-aleatoria-de-al-menos-32-caracteres"
   $env:DB_USER = "root"
   $env:DB_PASSWORD = "tu_clave"
   .\mvnw.cmd spring-boot:run
   ```

   El perfil por defecto usa **MySQL 8.0** en `localhost:3306`. El perfil `h2` es solo de pruebas y se usó únicamente para las capturas M-05 y M-06 indicadas más abajo; las demás capturas se tomaron sobre MySQL 8.0.46.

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

**Registro — formulario v2.** La validación visible de contraseña indica “Entre 8 y 72 caracteres.” y corresponde a la Figura 5 del manual.

![Registro formulario v2](capturas/Registro-formulario-v2.png)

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
6. **Reportes:** `/admin/reportes` calcula ventas, ticket promedio, estados y productos más vendidos solo a partir de órdenes recibidas; las ventas excluyen las órdenes canceladas. La tabla “Órdenes por estado” incluye todas las boletas registradas.

**CP-12 — Producto `PF-EP3-01` creado y editado en MySQL (`Captura EP3 Editado`).**

![CP-12 CRUD producto](capturas/CP12-crud-producto.png)

**CP-14 — Cambio de estado de una boleta real.**

![CP-14 Cambio de estado](capturas/CP14-cambio-estado.png)

**M-05 — Reportes calculados desde boletas reales.** Nota: esta captura se tomó con la **base H2 de pruebas**, después de dos compras reales con `cliente@duoc.cl`. Muestra **2 órdenes**, **$116.000** en Ventas acumuladas y ticket promedio de **$58.000**. Las demás capturas del manual usan MySQL 8.0.46.

![M-05 Reportes v2](capturas/M05-reportes-v2.png)

**M-06 — Dashboard con la tarjeta de stock crítico corregida.** Nota: capturado en la **misma ejecución H2** que M-05. La tarjeta “Stock crítico” ya espera la consulta `GET /api/v1/productos/stock-critico` y muestra **3 productos**; Ventas acumuladas (**$116.000**) y Órdenes (**2**) coinciden exactamente con Reportes.

![M-06 Dashboard v2](capturas/M06-dashboard-v2.png)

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

## 7. Anexo A — Documentación interactiva de la API (Swagger)

Las capturas se tomaron en `http://localhost:8080/swagger-ui.html` con el backend sobre MySQL 8.0.46. En el manual final este apartado es el **Anexo A** y aparece en la página 26 del índice. Los tags mostrados son `Autenticación`, `Boletas`, `Categorías`, `Estado`, `Productos` y `Usuarios`.

**S-01 — Vista general de Swagger.**

![S-01 Swagger general](capturas/S01-swagger-general.png)

**S-02 — Authorize aplicado con un JWT real de administrador (`Logout visible`).**

![S-02 Swagger Authorize](capturas/S02-swagger-authorize.png)

**S-03 — CRUD de Productos (7 operaciones) y Usuarios (5 operaciones).**

![S-03 Swagger CRUD](capturas/S03-swagger-crud.png)

**S-04 — Boletas (4 operaciones) y Autenticación (4 operaciones).**

![S-04 Swagger boletas y auth](capturas/S04-swagger-boletas.png)

## 8. Estado de la documentación

- Manual v2.2: **28 páginas**, índice actualizado y Anexo A en la página 26.
- Última ejecución de M-05/M-06 (H2): **2 órdenes**, **$116.000** en ventas, ticket promedio **$58.000** y **3 productos** en stock crítico.
- Las capturas nuevas incorporadas son `Registro-formulario-v2.png`, `M05-reportes-v2.png` y `M06-dashboard-v2.png` (Figuras 5, 38 y 28 del manual).
- Equipo de 4 integrantes.
