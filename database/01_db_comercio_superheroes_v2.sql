-- ============================================================
--  BASE DE DATOS: Tienda de Coleccionables de Superhéroes
--  Motor: PostgreSQL
--  v2 — Sin pasarela de pago, facturación ni envíos.
--       Ubicación integrada directamente en cuentas.
-- ============================================================

-- ─────────────────────────────────────────────
--  TIPOS ENUMERADOS
-- ─────────────────────────────────────────────

CREATE TYPE condicion_producto   AS ENUM ('nuevo', 'usado', 'restaurado');
CREATE TYPE tipo_movimiento      AS ENUM ('entrada', 'salida', 'ajuste', 'devolucion');
CREATE TYPE tipo_coleccionable   AS ENUM ('figura_accion', 'estatua', 'busto', 'funko_pop', 'comic', 'poster', 'ropa', 'accesorio', 'replica', 'otro');
CREATE TYPE universo_tipo        AS ENUM ('marvel', 'dc', 'dark_horse', 'image', 'independiente', 'otro');


-- ─────────────────────────────────────────────
--  CUENTAS  (incluye ubicación del cliente)
-- ─────────────────────────────────────────────

CREATE TABLE cuentas (
    id_cuenta           SERIAL          PRIMARY KEY,
    nombre_usuario      VARCHAR(100)    NOT NULL UNIQUE,
    correo              VARCHAR(150)    NOT NULL UNIQUE,
    contrasena          VARCHAR(255)    NOT NULL,           -- hash bcrypt/argon2
    -- Ubicación del cliente
    calle               VARCHAR(150),
    num_ext             VARCHAR(10),
    num_int             VARCHAR(10),
    colonia             VARCHAR(100),
    codigo_postal       VARCHAR(10),
    municipio           VARCHAR(100),
    estado              VARCHAR(100),
    pais                VARCHAR(80)     NOT NULL DEFAULT 'México',
    referencias         VARCHAR(255),                       -- ej. "portón azul"
    -- Auditoría
    fecha_creacion      TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    ultimo_login        TIMESTAMPTZ,
    activo              BOOLEAN         NOT NULL DEFAULT TRUE
);


-- ─────────────────────────────────────────────
--  CLIENTES
-- ─────────────────────────────────────────────

CREATE TABLE clientes (
    id_cliente          SERIAL          PRIMARY KEY,
    id_cuenta           INT             NOT NULL UNIQUE REFERENCES cuentas(id_cuenta) ON DELETE CASCADE,
    nombre              VARCHAR(100)    NOT NULL,
    apellido            VARCHAR(100)    NOT NULL,
    telefono            VARCHAR(20),
    fecha_nacimiento    DATE,
    activo              BOOLEAN         NOT NULL DEFAULT TRUE
);


-- ─────────────────────────────────────────────
--  UNIVERSOS Y FRANQUICIAS
-- ─────────────────────────────────────────────

CREATE TABLE universos (
    id_universo         SERIAL          PRIMARY KEY,
    nombre              VARCHAR(100)    NOT NULL UNIQUE,    -- "Marvel 616", "DC New 52", etc.
    editorial           universo_tipo   NOT NULL,
    descripcion         TEXT
);

CREATE TABLE franquicias (
    id_franquicia       SERIAL          PRIMARY KEY,
    id_universo         INT             NOT NULL REFERENCES universos(id_universo),
    nombre              VARCHAR(100)    NOT NULL,           -- "X-Men", "Avengers", "Justice League"
    descripcion         TEXT
);

CREATE TABLE personajes (
    id_personaje        SERIAL          PRIMARY KEY,
    id_franquicia       INT             REFERENCES franquicias(id_franquicia),
    nombre_heroe        VARCHAR(100)    NOT NULL,           -- "Spider-Man"
    nombre_real         VARCHAR(100),                       -- "Peter Parker"
    descripcion         TEXT
);


-- ─────────────────────────────────────────────
--  FABRICANTES
-- ─────────────────────────────────────────────

CREATE TABLE fabricantes (
    id_fabricante       SERIAL          PRIMARY KEY,
    nombre              VARCHAR(100)    NOT NULL,           -- "Hot Toys", "Sideshow", "Hasbro"
    pais_origen         VARCHAR(80),
    sitio_web           VARCHAR(255),
    activo              BOOLEAN         NOT NULL DEFAULT TRUE
);


-- ─────────────────────────────────────────────
--  CATEGORÍAS Y PRODUCTOS
-- ─────────────────────────────────────────────

CREATE TABLE categorias (
    id_categoria        SERIAL          PRIMARY KEY,
    nombre              VARCHAR(100)    NOT NULL UNIQUE,
    tipo_coleccionable  tipo_coleccionable NOT NULL,
    descripcion         TEXT
);

CREATE TABLE productos (
    id_producto         SERIAL          PRIMARY KEY,
    id_categoria        INT             NOT NULL REFERENCES categorias(id_categoria),
    id_fabricante       INT             REFERENCES fabricantes(id_fabricante),
    nombre              VARCHAR(150)    NOT NULL,
    descripcion         TEXT,
    condicion           condicion_producto NOT NULL DEFAULT 'nuevo',
    escala              VARCHAR(20),                        -- "1/6", "1/4", "1:1"
    altura_cm           NUMERIC(6,2),                       -- altura de la figura en cm
    peso_g              INT,                                -- peso en gramos
    precio              NUMERIC(10,2)   NOT NULL CHECK (precio >= 0),
    stock               INT             NOT NULL DEFAULT 0 CHECK (stock >= 0),
    es_edicion_limitada BOOLEAN         NOT NULL DEFAULT FALSE,
    tiraje_total        INT,                                -- null = sin límite
    numero_serie        VARCHAR(50),                        -- para piezas numeradas
    fecha_lanzamiento   DATE,
    activo              BOOLEAN         NOT NULL DEFAULT TRUE
);

-- Relación producto ↔ personaje (un producto puede representar varios personajes)
CREATE TABLE productos_personajes (
    id_producto         INT             NOT NULL REFERENCES productos(id_producto) ON DELETE CASCADE,
    id_personaje        INT             NOT NULL REFERENCES personajes(id_personaje) ON DELETE CASCADE,
    PRIMARY KEY (id_producto, id_personaje)
);

CREATE TABLE producto_imagenes (
    id_imagen           SERIAL          PRIMARY KEY,
    id_producto         INT             NOT NULL REFERENCES productos(id_producto) ON DELETE CASCADE,
    url_imagen          VARCHAR(500)    NOT NULL,
    es_principal        BOOLEAN         NOT NULL DEFAULT FALSE,
    orden               SMALLINT        NOT NULL DEFAULT 0
);

CREATE TABLE producto_etiquetas (
    id_producto         INT             NOT NULL REFERENCES productos(id_producto) ON DELETE CASCADE,
    etiqueta            VARCHAR(60)     NOT NULL,           -- "hot-toys", "primera-edicion", "exclusivo"
    PRIMARY KEY (id_producto, etiqueta)
);


-- ─────────────────────────────────────────────
--  INVENTARIO
-- ─────────────────────────────────────────────

CREATE TABLE inventario_movimientos (
    id_movimiento       SERIAL          PRIMARY KEY,
    id_producto         INT             NOT NULL REFERENCES productos(id_producto),
    tipo                tipo_movimiento NOT NULL,
    cantidad            INT             NOT NULL,           -- positivo o negativo según tipo
    stock_resultante    INT             NOT NULL,
    fecha               TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    motivo              VARCHAR(255),
    id_usuario          INT             REFERENCES cuentas(id_cuenta)  -- quién registró
);


-- ─────────────────────────────────────────────
--  CARRITO
-- ─────────────────────────────────────────────

CREATE TABLE carritos (
    id_carrito          SERIAL          PRIMARY KEY,
    id_cliente          INT             NOT NULL UNIQUE REFERENCES clientes(id_cliente) ON DELETE CASCADE,
    actualizado_en      TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE TABLE carritos_detalle (
    id_carrito          INT             NOT NULL REFERENCES carritos(id_carrito) ON DELETE CASCADE,
    id_producto         INT             NOT NULL REFERENCES productos(id_producto),
    cantidad            INT             NOT NULL DEFAULT 1 CHECK (cantidad > 0),
    agregado_en         TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    PRIMARY KEY (id_carrito, id_producto)
);


-- ─────────────────────────────────────────────
--  LISTA DE DESEOS (Wishlist)
-- ─────────────────────────────────────────────

CREATE TABLE wishlists (
    id_wishlist         SERIAL          PRIMARY KEY,
    id_cliente          INT             NOT NULL REFERENCES clientes(id_cliente) ON DELETE CASCADE,
    nombre              VARCHAR(100)    NOT NULL DEFAULT 'Mi lista de deseos',
    publica             BOOLEAN         NOT NULL DEFAULT FALSE
);

CREATE TABLE wishlists_detalle (
    id_wishlist         INT             NOT NULL REFERENCES wishlists(id_wishlist) ON DELETE CASCADE,
    id_producto         INT             NOT NULL REFERENCES productos(id_producto),
    agregado_en         TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    PRIMARY KEY (id_wishlist, id_producto)
);


-- ─────────────────────────────────────────────
--  CUPONES Y DESCUENTOS
-- ─────────────────────────────────────────────

CREATE TABLE cupones (
    id_cupon            SERIAL          PRIMARY KEY,
    codigo              VARCHAR(50)     NOT NULL UNIQUE,
    descripcion         VARCHAR(255),
    descuento_pct       NUMERIC(5,2)    CHECK (descuento_pct BETWEEN 0 AND 100),
    descuento_fijo      NUMERIC(10,2)   CHECK (descuento_fijo >= 0),
    monto_minimo        NUMERIC(10,2)   DEFAULT 0,
    usos_maximos        INT,
    usos_actuales       INT             NOT NULL DEFAULT 0,
    fecha_inicio        TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    fecha_fin           TIMESTAMPTZ,
    activo              BOOLEAN         NOT NULL DEFAULT TRUE,
    CONSTRAINT cupon_tipo CHECK (
        (descuento_pct IS NOT NULL AND descuento_fijo IS NULL) OR
        (descuento_pct IS NULL AND descuento_fijo IS NOT NULL)
    )
);


-- ─────────────────────────────────────────────
--  RESEÑAS DE PRODUCTOS
-- ─────────────────────────────────────────────

CREATE TABLE resenas (
    id_resena           SERIAL          PRIMARY KEY,
    id_producto         INT             NOT NULL REFERENCES productos(id_producto) ON DELETE CASCADE,
    id_cliente          INT             NOT NULL REFERENCES clientes(id_cliente) ON DELETE CASCADE,
    calificacion        SMALLINT        NOT NULL CHECK (calificacion BETWEEN 1 AND 5),
    titulo              VARCHAR(150),
    comentario          TEXT,
    fecha               TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    verificada          BOOLEAN         NOT NULL DEFAULT FALSE,  -- indica si compró el producto (referencial, sin FK a venta)
    UNIQUE (id_producto, id_cliente)
);


-- ─────────────────────────────────────────────
--  ÍNDICES PARA RENDIMIENTO
-- ─────────────────────────────────────────────

CREATE INDEX idx_productos_categoria    ON productos(id_categoria);
CREATE INDEX idx_productos_fabricante   ON productos(id_fabricante);
CREATE INDEX idx_productos_activo       ON productos(activo);
CREATE INDEX idx_inventario_producto    ON inventario_movimientos(id_producto);
CREATE INDEX idx_resenas_producto       ON resenas(id_producto);
