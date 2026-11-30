# MYTHIC — E-commerce de coleccionables

**MYTHIC** es una aplicación web full stack para explorar y administrar una tienda de coleccionables inspirados en universos de superhéroes, cómics, anime y cultura pop. Permite a los usuarios consultar un catálogo enriquecido, filtrar artículos, revisar sus especificaciones, mantener una lista de deseos y gestionar un carrito persistente asociado a su cuenta.

El proyecto integra una SPA construida con React, una API REST con Node.js y Express, persistencia relacional en PostgreSQL y un entorno de desarrollo contenerizado con Docker Compose.

> **Alcance:** el repositorio implementa el recorrido de exploración y selección de productos. No incluye actualmente pasarela de pago, procesamiento de pedidos, facturación ni logística de envíos. La recuperación de contraseña está expuesta en la interfaz y en la API, pero sus controladores responden `501 Not Implemented`.

## Características principales

- **Cuentas y sesiones:** registro, inicio y cierre de sesión, consulta del perfil y actualización de datos.
- **Autenticación basada en JWT:** token firmado, con expiración de 24 horas, entregado en cookie `httpOnly`; el middleware también acepta `Authorization: Bearer`.
- **Catálogo dinámico:** consulta de productos activos y filtros por categoría, fabricante, condición y editorial/universo.
- **Ordenamiento:** precio ascendente, precio descendente y nombre A–Z.
- **Detalle del artículo:** descripción, precio, stock, condición, atributos físicos, fabricante, imágenes y personajes/franquicias asociados.
- **Carrito persistente:** un carrito por cliente; al agregar un producto ya presente se incrementa su cantidad. Se comprueba disponibilidad al agregar y se retiran del carrito artículos cuyo stock es cero al consultarlo.
- **Lista de deseos (wishlist):** creación automática al guardar el primer producto, consulta y eliminación de artículos.
- **Eventos y favoritos:** listado y detalle de eventos, filtros por categoría y artista, orden por fecha y gestión de eventos favoritos.
- **Inicio con carrusel:** imágenes principales de productos activos consultadas desde PostgreSQL en orden aleatorio.
- **Interfaz responsive-oriented:** componentes React reutilizables, navegación del lado del cliente y estilos con Tailwind CSS.

## Arquitectura

```text
MYTHIC/
├── backend/
│   ├── src/
│   │   ├── config/          # Conexión Sequelize/PostgreSQL
│   │   ├── controllers/     # Lógica de usuarios, productos y eventos
│   │   ├── helpers/         # Utilidades de correo
│   │   ├── middlewares/     # Verificación JWT
│   │   ├── routes/          # Rutas HTTP de la API
│   │   └── index.js         # Inicialización de Express
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # Header, Footer, Alertas, etc.
│   │   ├── context/         # Contexto global de autenticación
│   │   ├── css/
│   │   ├── routes/          # Vistas de la SPA
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── database/
│   ├── 01_db_comercio_superheroes_v2.sql
│   ├── 02_seed_data.sql
│   └── 03_seed_prod.sql
├── docs/
│   └── documentacion.html   # Documentación funcional y técnica complementaria
└── docker-compose.yml
```

### Flujo de una petición

1. El usuario interactúa con la SPA de React.
2. Axios consume el endpoint correspondiente de la API y, para las operaciones autenticadas, envía las cookies mediante `withCredentials: true`.
3. Express aplica configuración CORS, parseo JSON y lectura de cookies.
4. El router dirige la petición al middleware JWT cuando el endpoint requiere sesión.
5. El controlador consulta o modifica PostgreSQL mediante Sequelize (consultas SQL parametrizadas con `replacements`).
6. La API devuelve una respuesta JSON y React actualiza la vista.

## Stack tecnológico

| Capa | Tecnologías |
|---|---|
| Frontend | React 19, React DOM 19, React Router DOM 7 |
| Construcción frontend | Vite 6, plugin React de Vite |
| Estilos | Tailwind CSS 3, PostCSS, Autoprefixer y CSS |
| Cliente HTTP | Axios |
| Backend | Node.js 20, Express 5 |
| Persistencia / ORM | PostgreSQL 16, Sequelize 6, `pg`, `pg-hstore` |
| Autenticación | JSON Web Token (`jsonwebtoken`), bcrypt |
| Middleware | CORS, cookie-parser, dotenv |
| Correo | Nodemailer (helper preparado para SMTP/Gmail) |
| Calidad de frontend | ESLint 9, eslint-plugin-react-hooks, eslint-plugin-react-refresh |
| Contenedores | Docker, Docker Compose |
| Servidor web frontend | Nginx (imagen Alpine) |

Las versiones indicadas corresponden a las dependencias declaradas en los manifiestos y a las imágenes especificadas en los Dockerfiles/Compose; no representan una auditoría de versiones instaladas en un entorno de producción.

## Modelo de datos

El esquema SQL define un dominio de comercio de coleccionables con relaciones normalizadas. Entre las entidades principales se encuentran:

- **Identidad:** `cuentas` y `clientes`, con separación entre credenciales y perfil.
- **Catálogo:** `universos`, `franquicias`, `personajes`, `fabricantes`, `categorias`, `productos`, `productos_personajes`, `producto_imagenes` y `producto_etiquetas`.
- **Experiencia de compra:** `carritos`, `carritos_detalle`, `wishlists` y `wishlists_detalle`.
- **Operación y extensibilidad:** `inventario_movimientos`, `cupones` y `resenas`.
- **Eventos:** entidades de eventos, artistas, categorías y favoritos, utilizadas por los controladores de eventos.

El diseño contempla claves primarias y foráneas, restricciones de unicidad, validaciones `CHECK`, tipos enumerados para condición y tipo de coleccionable, y relaciones N:M para asociar un producto con uno o varios personajes. El esquema contiene estructuras para inventario, cupones y reseñas; la existencia de estas tablas no implica que todos esos procesos tengan una interfaz o lógica operativa terminada.

Los scripts de `database/` crean el esquema e insertan datos de demostración y datos adicionales de catálogo.

## API REST

Todos los endpoints del backend están montados bajo el prefijo `/api`. Las rutas marcadas como protegidas utilizan `authMiddleware`.

### Usuarios y autenticación

| Método | Endpoint | Acceso | Descripción |
|---|---|---|---|
| POST | `/api/registro` | Público | Registra cuenta y perfil de cliente; crea sesión. |
| POST | `/api/login` | Público | Valida credenciales y emite JWT. |
| GET | `/api/info-usuario` | Protegido | Obtiene la información de la cuenta autenticada. |
| PUT | `/api/actualizar-usuario` | Protegido | Actualiza datos de cuenta/perfil; solicita contraseña actual. |
| POST | `/api/logout` | Público | Limpia la cookie de sesión. |
| POST | `/api/olvide-password` | Público | Endpoint reservado; actualmente responde 501. |
| POST | `/api/nueva-contrasena/:token` | Público | Endpoint reservado; actualmente responde 501. |

### Productos, carrito y wishlist

| Método | Endpoint | Acceso | Descripción |
|---|---|---|---|
| GET | `/api/productos` | Protegido | Lista productos activos y devuelve opciones de filtros. |
| GET | `/api/articulos/:id` | Protegido | Devuelve detalle, imágenes y personajes del producto. |
| POST | `/api/wishlist` | Protegido | Agrega un producto a la lista de deseos (`productoID` en el body). |
| GET | `/api/wishlist` | Protegido | Consulta la wishlist del cliente autenticado. |
| DELETE | `/api/wishlist/:id_producto` | Protegido | Elimina un producto de la wishlist. |
| POST | `/api/carrito` | Protegido | Agrega un producto (`productoID` en el body) o incrementa su cantidad. |
| GET | `/api/carrito` | Protegido | Consulta el carrito y depura artículos sin stock. |
| DELETE | `/api/carrito/:id_producto` | Protegido | Elimina un producto del carrito. |

Parámetros de consulta de `GET /api/productos`:

| Parámetro | Función |
|---|---|
| `categoria` | Filtra por nombre de categoría. |
| `fabricante` | Filtra por nombre de fabricante. |
| `condicion` | Filtra por `nuevo`, `usado` o `restaurado`. |
| `universo` | Filtra por editorial/universo. |
| `orden` | Acepta `precio_asc`, `precio_desc` o `nombre_asc`. |

### Eventos y favoritos

| Método | Endpoint | Acceso | Descripción |
|---|---|---|---|
| GET | `/api/eventos` | Protegido | Lista eventos y opciones de categorías/artistas; admite filtros. |
| GET | `/api/eventos/:id` | Protegido | Obtiene el detalle de un evento. |
| POST | `/api/favoritos` | Protegido | Agrega un evento (`eventoID` en el body). |
| GET | `/api/favoritos` | Protegido | Lista los eventos favoritos del usuario. |
| DELETE | `/api/favoritos/:id_evento` | Protegido | Elimina un evento de favoritos. |
| GET | `/api/principal` | Protegido | Obtiene imágenes para el carrusel principal. |

Para `GET /api/eventos`, los controladores contemplan los parámetros `categoria`, `artista` y `fecha`; este último permite `Mas Proximos` y `Mas Lejanos`.

## Autenticación y controles de seguridad

- **Hash de contraseñas:** bcrypt con generación de salt (10 rondas) durante el registro y comparación mediante `bcrypt.compare()` en el inicio de sesión.
- **JWT:** el backend firma tokens con `JWT_SECRET`, con payload de identificador de cuenta y correo, y expiración de 24 horas.
- **Cookie:** el token se establece como `httpOnly`, `SameSite=Strict` y `Secure` cuando `NODE_ENV=production`.
- **Middleware:** valida JWT desde la cookie o desde un encabezado Bearer, verifica firma/expiración y adjunta el usuario a `req.user`.
- **CORS:** se configura con origen permitido mediante `FRONTEND_URL` y `credentials: true`.
- **Consultas:** los valores proporcionados por el usuario se pasan mediante replacements de Sequelize en las consultas parametrizadas.

**Nota técnica:** estas medidas describen los controles presentes en el código inspeccionado; no equivalen a una auditoría de seguridad. Antes de un despliegue público conviene revisar, entre otros puntos, CSRF según el modelo de cookies, validación de entradas, límites de intentos, gestión de secretos y consistencia transaccional de operaciones que modifican varias tablas.

## Ejecución local con Docker Compose

### Requisitos

- Docker Engine.
- Docker Compose v2 (comando `docker compose`).
- Puertos locales disponibles: `5433` para PostgreSQL, `3000` (o el valor configurado) para backend y `5173` para Vite.

### 1. Configurar variables de entorno

Crea un archivo `.env` en la raíz del repositorio. No subas este archivo ni credenciales reales a Git.

```dotenv
DB_USER=mythic_user
DB_PASSWORD=change_me
DB_NAME=mythic_db
DB_HOST=db
PORT=3000
FRONTEND_URL=http://localhost:5173
JWT_SECRET=replace_with_a_long_random_secret
NODE_ENV=development
```

El servicio PostgreSQL publica el puerto del contenedor `5432` como `5433` en el host. Dentro de la red de Compose, el backend debe conectarse al servicio `db` en el puerto por defecto de PostgreSQL.

### 2. Construir e iniciar los servicios

```bash
docker compose up --build
```

Para iniciar en segundo plano:

```bash
docker compose up --build -d
```

Compose define tres servicios:

| Servicio | Imagen / build | Puerto |
|---|---|---|
| `db` | `postgres:16` | Host `5433` → contenedor `5432` |
| `backend` | `backend/Dockerfile`, target `dev` | `${PORT}:${"${PORT}"}` |
| `frontend` | `frontend/Dockerfile`, target `dev` | `5173:5173` |

El servicio de base de datos utiliza el volumen nombrado `postgres_data` y monta, en orden, el esquema y los scripts de seed en `/docker-entrypoint-initdb.d`. PostgreSQL ejecuta esos scripts de inicialización al crear un directorio de datos vacío por primera vez.

### 3. Acceso

- Frontend (Vite): http://localhost:5173
- API (Express): http://localhost:3000 (o el puerto definido por `PORT`)
- PostgreSQL desde el host: `localhost:5433`

### 4. Comandos útiles

```bash
# Seguir logs de los servicios
docker compose logs -f

# Seguir logs de un servicio
docker compose logs -f backend

# Detener servicios
docker compose down

# Detener y eliminar también los datos persistidos (acción destructiva)
docker compose down -v
```

> **Importante:** `docker compose down -v` elimina el volumen de PostgreSQL. Úsalo únicamente cuando quieras reinicializar la base de datos y puedas perder los datos locales.

## Ejecución sin contenedores

También se pueden ejecutar frontend y backend por separado. Se requiere Node.js compatible con Node 20 y una instancia PostgreSQL disponible. Configura las variables de entorno para que `DB_HOST` apunte al host accesible desde el proceso backend.

Backend:

```bash
cd backend
npm install
npm run dev
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

Scripts adicionales del frontend:

```bash
npm run build
npm run lint
npm run preview
```

El backend declara `start` y `dev` (con nodemon). El frontend contiene configuración Vite para desarrollo y build de producción.

## Contenedores de producción

Los Dockerfiles separan etapas de desarrollo y producción:

- **Frontend:** compila la SPA con Node 20 y sirve los archivos estáticos generados mediante Nginx en el puerto 80. La configuración de Nginx aplica fallback a `index.html` para las rutas manejadas por React Router.
- **Backend:** define una etapa de producción basada en Node 20 Alpine y ejecuta `node src/index.js` con un usuario no root.

El Compose del repositorio selecciona actualmente los targets `dev`. Las imágenes de producción están definidas en los Dockerfiles, pero el archivo Compose no define un perfil o stack de producción separado.

## Estructura de la interfaz

Las vistas principales de React incluyen:

- `Login.jsx` y `Registro.jsx`: acceso y alta de usuarios.
- `Principal.jsx`: página de inicio y carrusel.
- `Categorias.jsx`: catálogo y filtros.
- `InfoArticulo.jsx`: detalle del producto.
- `Carrito.jsx` y `Favoritos.jsx`: selección de artículos.
- `InfoUsuario.jsx` y `ActualizarUsuario.jsx`: perfil y edición de cuenta.
- `InfoEvento.jsx`: detalle de eventos.
- `OlvidePassword.jsx` y `NuevaContraseña.jsx`: pantallas previstas para recuperación de contraseña, pendiente de implementación backend.

El estado de autenticación se comparte mediante `AuthContext`, que consulta `/api/info-usuario` al montar la aplicación y expone los datos de sesión y el estado de carga a los componentes.

## Estado y limitaciones conocidas

| Área | Estado observado |
|---|---|
| Registro, login, logout | Implementado |
| Perfil y actualización de datos | Implementado |
| Catálogo, filtros y detalle de producto | Implementado |
| Carrito y wishlist | Implementado |
| Eventos y favoritos | Implementado en API y vistas relacionadas |
| Recuperación/restablecimiento de contraseña | Pendiente: controladores responden HTTP 501 |
| Pago, órdenes y envíos | Fuera del alcance actual |
| Cupones y reseñas | Estructura de base de datos presente; flujo funcional no implementado |
| Administración de inventario | Modelo contempla movimientos; panel/operación administrativa no implementados |

## Competencias técnicas demostradas

Este proyecto reúne trabajo de desarrollo full stack y diseño de software aplicado:

- Desarrollo de una SPA modular con React y enrutamiento cliente.
- Integración frontend-backend mediante Axios y API REST.
- Construcción de endpoints y separación por routers, controladores y middleware.
- Modelado relacional en PostgreSQL con claves, restricciones y relaciones N:M.
- Persistencia y consultas SQL mediante Sequelize, incluyendo operaciones parametrizadas.
- Implementación de autenticación y autorización basada en JWT, cookies y middleware.
- Gestión de configuración mediante variables de entorno.
- Contenerización de servicios y orquestación local con Docker Compose.
- Preparación de despliegue frontend con build estático y Nginx.
- Organización de código por responsabilidades y documentación técnica de endpoints y modelo de datos.

## Documentación adicional

En `docs/documentacion.html` se conserva documentación técnica complementaria del sistema, incluyendo explicación funcional, modelo de datos, autenticación, endpoints y alcance.

---

**Repositorio:** [github.com/donosty/Mythyc](https://github.com/donosty/Mythyc)
