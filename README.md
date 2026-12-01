# commerce-app · TiendaTech

E-commerce de tecnología (tipo Coolbox) desarrollado para el curso **Desarrollo de Servicios Web**.

- **Backend:** API RESTful generada con **JHipster 9** (Java 21 · Spring Boot · H2 en desarrollo / PostgreSQL en producción) y ampliada con un servicio de negocio propio para la tienda.
- **Frontend:** **Blazor Web App** en **.NET 10 (C#)** que consume la API.

> Repositorio del backend: `<<ENLACE DEL REPOSITORIO BACKEND>>`
> Repositorio del front (TiendaTech): `<<ENLACE DEL REPOSITORIO FRONT>>`

---

## Contenido

1. [Arquitectura](#arquitectura)
2. [Requisitos](#requisitos)
3. [Instalación y ejecución](#instalación-y-ejecución)
4. [Estructura del repositorio](#estructura-del-repositorio)
5. [Modelo de datos](#modelo-de-datos)
6. [Reglas de negocio](#reglas-de-negocio)
7. [API: endpoints](#api-endpoints)
8. [Ejemplos de uso](#ejemplos-de-uso)
9. [Manejo de errores](#manejo-de-errores)
10. [Pruebas con Postman](#pruebas-con-postman)
11. [Usuarios de prueba](#usuarios-de-prueba)
12. [Alcance](#alcance)
13. [Equipo](#equipo)

---

## Arquitectura

```
┌──────────────────────┐   HTTP + JWT   ┌──────────────────────────────┐   JPA   ┌──────────────┐
│  TiendaTech (Blazor) │ ─────────────► │ commerce-app (JHipster)      │ ──────► │ H2 (archivo) │
│  .NET 10 · C#        │                │  web.rest   → CRUD generado  │         │ target/h2db  │
│  localhost:5080      │ ◄───────────── │  tienda     → negocio propio │ ◄────── │ /h2-console  │
└──────────────────────┘     JSON       │  service / repository / domain│        └──────────────┘
                                         └──────────────────────────────┘
```

Capas del backend:

| Capa               | Paquete                                        | Responsabilidad                                                 |
| ------------------ | ---------------------------------------------- | --------------------------------------------------------------- |
| Controladores REST | `web.rest` (generado) · `tienda.VentaResource` | Rutas HTTP, validación de entrada (`@Valid`), códigos de estado |
| Servicios          | `service` (generado) · `tienda.VentaService`   | Lógica de negocio y transacciones                               |
| DTOs               | `service.dto` (generado) · `tienda.VentaDtos`  | Contratos de entrada y salida, desacoplados de las entidades    |
| Repositorios       | `repository`                                   | Acceso a datos con Spring Data JPA                              |
| Dominio            | `domain`                                       | Entidades JPA con auditoría automática                          |
| Tareas programadas | `tienda.ExpiracionPedidosJob`                  | Expira los pedidos no pagados cada minuto                       |

---

## Requisitos

| Herramienta | Versión                             |
| ----------- | ----------------------------------- |
| Java        | 21                                  |
| Node.js     | 22 o superior (para JHipster)       |
| JHipster    | 9.4 (`npm i -g generator-jhipster`) |
| .NET SDK    | 10                                  |
| Postman     | cualquier versión reciente          |

---

## Instalación y ejecución

### 1. Backend (commerce-app)

```powershell
cd commerce-app
jhipster jdl commerce-app-v3.jdl          # solo si se regenera el proyecto
powershell -ExecutionPolicy Bypass -File .\ajustes.ps1
.\mvnw
```

`ajustes.ps1` reaplica la configuración propia después de cada regeneración:
API en el puerto 9999, carga de datos de prueba, consola H2, catálogo y API de tienda públicos, roles `ROLE_SUPERVISOR` / `ROLE_OPERADOR` y auditoría automática en todas las entidades.

En modo `dev` la base de datos es **H2 en archivo** (`target/h2db`): no se necesita PostgreSQL ni Docker.
Liquibase crea las tablas y carga los datos de prueba al primer arranque.
Esperar el mensaje `Application 'commerceApp' is running!` → http://localhost:9999

En http://localhost:9999 está la interfaz de administración de JHipster (Angular): ingresar con `admin` / `admin`.
Incluye CRUD de entidades y el menú *Administration* (usuarios, métricas, salud, logs, API y *Database* → consola H2).

### 2. Datos de prueba y consola H2

Se cargan solos al primer arranque desde `src/main/resources/config/liquibase/data/seed-datos-h2.sql`:
63 productos con imágenes, 15 categorías, 18 marcas, 5 tiendas e inventario, 36 clientes, 11 empleados,
89 pedidos en todos los estados con su detalle, historial, pagos, envíos, comprobantes y reseñas.

Consola de la base de datos: http://localhost:9999/h2-console

| Campo    | Valor                                       |
| -------- | ------------------------------------------- |
| JDBC URL | `jdbc:h2:file:./target/h2db/db/commerceApp` |
| Usuario  | `commerceApp`                               |
| Clave    | (vacía)                                     |

> Para empezar de cero: detener el backend, borrar la carpeta `target/h2db` (o `.\mvnw clean`) y volver a ejecutar `.\mvnw`.

### 3. Frontend (TiendaTech)

El front está en su propio repositorio:

```powershell
git clone <<ENLACE DEL REPOSITORIO FRONT>> TiendaTech
cd TiendaTech
dotnet run
```

Abrir http://localhost:5080. La URL del backend se configura en `appsettings.json` → `Api:BaseUrl`.

---

## Estructura del repositorio

```
commerce-app/                         Backend JHipster
├─ commerce-app-v3.jdl                Modelo de datos (fuente de la generación)
├─ ajustes.ps1 · cargar-datos.ps1 · commerce-app.postman_collection.json
└─ src/main/java/pe/commerce/app/
   ├─ domain/                         Entidades JPA (generadas)
   ├─ repository/                     Repositorios Spring Data (generados)
   ├─ service/ · service/dto/ · service/mapper/   Servicios, DTOs y MapStruct (generados)
   ├─ web/rest/                       CRUD REST por entidad (generado)
   └─ tienda/                         Negocio de la tienda (código propio)
      ├─ VentaResource.java           Endpoints /api/tienda/**
      ├─ VentaService.java            Reglas de negocio
      ├─ VentaDtos.java               Contratos de la API
      ├─ VentaException.java          Errores de negocio → 409
      └─ ExpiracionPedidosJob.java    Expiración de pedidos

TiendaTech/  (repositorio aparte)     Frontend Blazor (.NET 10)
├─ Program.cs · appsettings.json
├─ Services/                          ApiClient, Sesion, Modelos (DTOs), Formato
├─ Components/
│  ├─ App.razor · Routes.razor · _Imports.razor
│  ├─ Layout/MainLayout.razor
│  ├─ Pages/                          Home, Catalogo, ProductoPagina, Login, Registro,
│  │                                  Carrito, Checkout, Pago, MisPedidos, PedidoPagina, MiCuenta
│  └─ Shared/                         TarjetaProducto, Precio, Estrellas, EstadoBadge, Alerta, formularios
└─ wwwroot/                           app.css · Image/Productos

postman/commerce-app.postman_collection.json
```

---

## Modelo de datos

Definido en `commerce-app-v3.jdl` (24 entidades + `User`/`Authority` de JHipster):

| Módulo     | Entidades                                                                                 |
| ---------- | ----------------------------------------------------------------------------------------- |
| Ubicación  | Ubigeo                                                                                    |
| Personas   | Persona, DocumentoIdentidad, MedioContacto, Cliente, Empleado, Direccion, DatoFacturacion |
| Catálogo   | Categoria (jerárquica), Marca, Producto, ProductoImagen                                   |
| Inventario | Tienda, Inventario                                                                        |
| Carrito    | Carrito, CarritoItem                                                                      |
| Ventas     | Cupon, Pedido, PedidoDetalle, PedidoEstadoHistorial, Pago, Envio, Comprobante, Resena     |

Todas las tablas tienen auditoría (`created_by`, `created_date`, `last_modified_by`, `last_modified_date`) que se llena automáticamente.

---

## Reglas de negocio

| Regla                                                                          | Implementación                                                                                                                            |
| ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| El carrito **no reserva stock**                                                | Solo valida que exista stock al agregar                                                                                                   |
| Al confirmar, el pedido nace en `PENDIENTE_PAGO` con **30 minutos** para pagar | `fechaExpiracion = fechaPedido + 30 min`, se reserva `stockReservado`                                                                     |
| Pedidos no pagados se **expiran**                                              | Job cada minuto → `EXPIRADO`, libera stock y devuelve los ítems al carrito                                                                |
| Máximo **3 pedidos pendientes** por cliente                                    | Evita bloqueo de stock por bots                                                                                                           |
| Precio aplicado: la **oferta manda**                                           | `PedidoDetalle.tipoPrecio = OFERTA / LISTA` para trazabilidad                                                                             |
| Cupón: % o monto fijo sobre el total                                           | Valida vigencia, monto mínimo, usos máximos y por cliente                                                                                 |
| Envío                                                                          | Delivery S/ 15, gratis desde S/ 299; recojo en tienda gratis                                                                              |
| IGV                                                                            | Precios con IGV incluido: `igv = total × 18 / 118`                                                                                        |
| Pago (simulado)                                                                | `Pago APROBADO` → pedido `PAGADO`, descuenta stock, emite **boleta B001** o **factura F001** con numeración correlativa                   |
| RUC                                                                            | Valida formato y dígito verificador (módulo 11)                                                                                           |
| Ciclo de estados                                                               | `PENDIENTE_PAGO → PAGADO → EN_PREPARACION → ENVIADO / LISTO_RECOJO → ENTREGADO`; cierres: `EXPIRADO`, `CANCELADO`, `ANULADO`, `RECHAZADO` |

---

## API: endpoints

Base: `http://localhost:9999`. Autenticación: header `Authorization: Bearer <id_token>`.

### Autenticación (JHipster)

| Método | Ruta                | Descripción                     |
| ------ | ------------------- | ------------------------------- |
| POST   | `/api/authenticate` | Login → `{ "id_token": "..." }` |
| GET    | `/api/account`      | Usuario actual y roles          |

### Tienda · público (sin token)

| Método | Ruta                                   | Descripción                                                                                                                                       |
| ------ | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| GET    | `/api/tienda/publico/categorias`       | Árbol de categorías                                                                                                                               |
| GET    | `/api/tienda/publico/marcas`           | Marcas con productos activos                                                                                                                      |
| GET    | `/api/tienda/publico/productos`        | Catálogo paginado. Parámetros: `categoria`, `marca`, `q`, `ofertas`, `orden` (`recientes`, `precio_asc`, `precio_desc`, `nombre`), `page`, `size` |
| GET    | `/api/tienda/publico/productos/{slug}` | Detalle con imágenes, stock y reseñas                                                                                                             |
| GET    | `/api/tienda/publico/tiendas`          | Tiendas de recojo                                                                                                                                 |
| GET    | `/api/tienda/publico/ubigeos`          | Distritos                                                                                                                                         |
| POST   | `/api/tienda/publico/registro`         | Registro de cliente → **201**                                                                                                                     |

### Tienda · cliente (con token)

| Método     | Ruta                             | Descripción                                                  |
| ---------- | -------------------------------- | ------------------------------------------------------------ |
| GET        | `/api/tienda/perfil`             | Datos del cliente                                            |
| GET / POST | `/api/tienda/direcciones`        | Direcciones de entrega                                       |
| GET / POST | `/api/tienda/facturacion`        | RUC para factura                                             |
| GET        | `/api/tienda/carrito`            | Carrito                                                      |
| POST       | `/api/tienda/carrito/items`      | Agregar producto                                             |
| PUT        | `/api/tienda/carrito/items/{id}` | Cambiar cantidad, selección o estado (`ACTIVO` / `GUARDADO`) |
| DELETE     | `/api/tienda/carrito/items/{id}` | Eliminar del carrito                                         |
| POST       | `/api/tienda/checkout/resumen`   | Totales sin crear el pedido                                  |
| POST       | `/api/tienda/checkout`           | Confirmar pedido → **201**, `PENDIENTE_PAGO`                 |
| POST       | `/api/tienda/pedidos/{id}/pago`  | Pagar (simulado) → `PAGADO`                                  |
| GET        | `/api/tienda/pedidos`            | Mis pedidos                                                  |
| GET        | `/api/tienda/pedidos/{id}`       | Detalle con historial, pagos, comprobantes y envío           |

### CRUD generado por JHipster

Para cada entidad (`/api/productos`, `/api/marcas`, `/api/pedidos`, `/api/clientes`, ...):

| Método      | Ruta                                           | Descripción                                      |
| ----------- | ---------------------------------------------- | ------------------------------------------------ |
| GET         | `/api/{entidad}?page=0&size=20&sort=campo,asc` | Listado paginado (header `X-Total-Count`)        |
| GET         | `/api/{entidad}?campo.equals=valor`            | Filtros (Producto, Pedido, Cliente, Comprobante) |
| GET         | `/api/{entidad}/{id}`                          | Obtener uno                                      |
| POST        | `/api/{entidad}`                               | Crear → **201**                                  |
| PUT / PATCH | `/api/{entidad}/{id}`                          | Actualizar                                       |
| DELETE      | `/api/{entidad}/{id}`                          | Eliminar → **204**                               |

La lectura del catálogo (`productos`, `categorias`, `marcas`, `producto-imagens`) es pública; su escritura requiere `ROLE_ADMIN`.

---

## Ejemplos de uso

### Login

```http
POST /api/authenticate
Content-Type: application/json

{ "username": "jorge.gonzales@example.com", "password": "user", "rememberMe": true }
```

```json
{ "id_token": "eyJhbGciOiJIUzUxMiJ9..." }
```

### Catálogo filtrado

```http
GET /api/tienda/publico/productos?categoria=celulares&orden=precio_asc&size=2
```

```json
{
  "items": [
    {
      "id": 104012,
      "sku": "CEL-MOT-001",
      "nombre": "Motorola Moto G85 5G 256GB",
      "slug": "motorola-moto-g85-5g-256gb",
      "marca": "Motorola",
      "categoria": "Celulares",
      "precioLista": 999.0,
      "precioOferta": 849.0,
      "imagen": "/Image/Productos/celulares/cel-mot-001-1.svg",
      "rating": 4.5,
      "resenas": 2
    }
  ],
  "total": 10,
  "page": 0,
  "size": 2
}
```

### Registro de cliente

```http
POST /api/tienda/publico/registro
Content-Type: application/json

{ "email": "lucia@test.pe", "password": "Clave123", "nombres": "Lucía", "apellidos": "Prueba",
  "tipoDocumento": "DNI", "numeroDocumento": "45678912", "celular": "987654321", "aceptaPublicidad": true }
```

```json
{
  "clienteId": 105001,
  "codigo": "CLI-000037",
  "nombres": "Lucía",
  "apellidos": "Prueba",
  "email": "lucia@test.pe",
  "tipoDocumento": "DNI",
  "numeroDocumento": "45678912",
  "celular": "987654321"
}
```

### Agregar al carrito

```http
POST /api/tienda/carrito/items
Authorization: Bearer <token>
Content-Type: application/json

{ "productoId": 104012, "cantidad": 1 }
```

### Confirmar pedido

```http
POST /api/tienda/checkout
Authorization: Bearer <token>
Content-Type: application/json

{ "tipoEntrega": "DELIVERY", "direccionId": 105100, "tipoComprobante": "BOLETA",
  "cuponCodigo": "BIENVENIDA10", "observaciones": "Llamar antes de llegar" }
```

```json
{
  "id": 105200,
  "nroPedido": "PED-2026-000090",
  "estado": "PENDIENTE_PAGO",
  "tipoEntrega": "DELIVERY",
  "fechaPedido": "2026-11-02T23:10:00Z",
  "fechaExpiracion": "2026-11-02T23:40:00Z",
  "subtotal": 849.0,
  "descuento": 84.9,
  "costoEnvio": 0.0,
  "igv": 116.56,
  "total": 764.1,
  "lineas": [
    { "sku": "CEL-MOT-001", "cantidad": 1, "tipoPrecio": "OFERTA", "precioUnitario": 999.0, "descuento": 150.0, "subtotal": 849.0 }
  ],
  "historial": [{ "estado": "PENDIENTE_PAGO", "comentario": "Pedido registrado desde la web. Tienes 30 minutos para pagar." }]
}
```

### Pagar

```http
POST /api/tienda/pedidos/105200/pago
Authorization: Bearer <token>
Content-Type: application/json

{ "metodo": "BILLETERA_DIGITAL", "subMetodo": "YAPE" }
```

Respuesta: el pedido con `estado: "PAGADO"`, el pago `APROBADO` y la boleta `B001-000000NN`.

> Los IDs de los ejemplos son ilustrativos; en Postman se toman automáticamente de las respuestas.

---

## Manejo de errores

| Código | Cuándo                                                                   | Cuerpo                                        |
| ------ | ------------------------------------------------------------------------ | --------------------------------------------- |
| 400    | Datos inválidos (`@Valid`: `@NotBlank`, `@Email`, `@Pattern`, `@Min`...) | Problem Details de JHipster con `fieldErrors` |
| 401    | Sin token o token vencido / credenciales incorrectas                     | —                                             |
| 403    | Rol insuficiente (p. ej. cliente modificando el catálogo)                | —                                             |
| 404    | Recurso CRUD inexistente                                                 | Problem Details                               |
| 409    | Regla de negocio no cumplida                                             | `{ "mensaje": "..." }`                        |

Ejemplos de 409: _"Solo hay 3 unidades disponibles de ..."_, _"El cupón requiere una compra mínima de S/ 100.00"_,
_"El tiempo para pagar el pedido PED-2026-000090 venció..."_, _"El RUC no es válido (dígito verificador)"_.

- Errores de negocio: `VentaException` → `@ExceptionHandler` en `VentaResource` (409 con mensaje claro).
- Resto de errores: `ExceptionTranslator` de JHipster (`@ControllerAdvice` centralizado, formato RFC 7807).

---

## Pruebas con Postman

1. Importar `postman/commerce-app.postman_collection.json`.
2. Verificar la variable `baseUrl` = `http://localhost:9999`.
3. Ejecutar la colección completa con **Run collection** (en orden). Cada request tiene tests automáticos y guarda en variables lo que usa el siguiente.

| Carpeta                      | Qué prueba                                                                                                               |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| 01 Autenticación             | Login admin, contraseña incorrecta (401), cuenta                                                                         |
| 02 Catálogo público          | Categorías, marcas, filtros, orden, ofertas, búsqueda, detalle, producto inexistente (409)                               |
| 03 Registro y login          | Registro (201), duplicado (409), inválido (400), login, perfil, sin token (401)                                          |
| 04 Direcciones y facturación | Alta de dirección y RUC, validaciones (400) y dígito verificador (409)                                                   |
| 05 Carrito                   | Agregar, cantidad, guardar para después, exceso de stock (409), cantidad inválida (400)                                  |
| 06 Checkout y pago           | Resumen, cupón válido e inválido, factura sin RUC (409), confirmar (201), pagar, pagar dos veces (409), recojo en tienda |
| 07 Mis pedidos               | Listado, detalle con historial, pedido ajeno (409)                                                                       |
| 08 CRUD JHipster             | Paginación, filtros, crear/actualizar/eliminar marca, auditoría, validación (400), permisos (403)                        |

---

## Usuarios de prueba

| Usuario                                                                   | Contraseña | Rol                                          |
| ------------------------------------------------------------------------- | ---------- | -------------------------------------------- |
| `admin`                                                                   | `admin`    | ROLE_ADMIN                                   |
| `jorge.gonzales@example.com` (y cualquier `<login>@example.com` del seed) | `user`     | ROLE_USER (cliente con historial de pedidos) |

---

## Alcance

Incluido: catálogo, clientes, carrito, pedidos, pagos (registro del resultado), envíos y comprobantes.

Fuera de alcance (servicios externos): procesamiento real de pagos (pasarela), gestión de inventario
(el stock lo alimentaría el servicio de logística) y postventa (reclamos y devoluciones).

---

## Equipo

| Integrante                      | Rol                                    | Responsabilidades                                                                                                     |
| ------------------------------- | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Lucio Calderón Cáceres          | Jefe de proyecto y analista de negocio | Alcance, reglas de negocio, incorporación del feedback del docente, coordinación y revisión de entregables            |
| Jairo Aranya Haman              | Arquitecto y modelador de datos        | Modelo JDL, generación con JHipster, H2, Liquibase, configuración (`ajustes.ps1`) y diagrama E-R                      |
| Gino Llanes Calero              | Desarrollador backend                  | API de tienda (`VentaResource`, `VentaService`), validaciones, manejo de errores, job de expiración y datos de prueba |
| Esteffen Medina Silva           | Desarrollador frontend                 | Front Blazor: layout, páginas, componentes, integración con la API y sesión JWT                                       |
| Edwin Cristhian Huertas Arriaga | QA y documentación                     | Colección Postman y pruebas, README, informe técnico y repositorios en GitHub                                         |
