-- ============================================================
--  SEED DATA: Tienda de Coleccionables Mythic
--  Ejecutar después de 01_db_comercio_superheroes_v2.sql
-- ============================================================

-- ─────────────────────────────────────────────
--  UNIVERSOS
-- ─────────────────────────────────────────────
INSERT INTO universos (nombre, editorial, descripcion) VALUES
    ('Marvel 616',            'marvel',        'Universo principal de Marvel Comics'),
    ('DC Universe',           'dc',            'Universo principal de DC Comics'),
    ('Dragon Ball',           'otro',          'Universo de Akira Toriyama: Dragon Ball, Z, Super'),
    ('Animeverse',            'otro',          'Coleccionables del mundo del anime en general'),
    ('My Hero Academia',      'otro',          'Universo de Kohei Horikoshi — Boku no Hero Academia'),
    ('Pokémon',               'otro',          'Universo de criaturas y entrenadores de Pokémon'),
    ('Fútbol Internacional',  'independiente', 'Coleccionables del mundo del fútbol'),
    ('NBA',                   'independiente', 'Coleccionables de la Liga NBA de baloncesto'),
    ('Cine y TV',             'independiente', 'Figuras y réplicas de películas y series icónicas'),
    ('TMNT',                  'independiente', 'Las Tortugas Ninja en todas sus versiones');

-- ─────────────────────────────────────────────
--  FRANQUICIAS
-- ─────────────────────────────────────────────
INSERT INTO franquicias (id_universo, nombre, descripcion) VALUES
    -- Marvel
    ((SELECT id_universo FROM universos WHERE nombre = 'Marvel 616'),
     'Avengers',               'Los héroes más poderosos de la Tierra'),
    ((SELECT id_universo FROM universos WHERE nombre = 'Marvel 616'),
     'X-Men',                  'Mutantes que luchan por la coexistencia pacífica'),
    ((SELECT id_universo FROM universos WHERE nombre = 'Marvel 616'),
     'Spider-Man',             'El amigable vecino arácnido de Nueva York'),
    ((SELECT id_universo FROM universos WHERE nombre = 'Marvel 616'),
     'Guardians of the Galaxy','Los guardianes del cosmos'),
    ((SELECT id_universo FROM universos WHERE nombre = 'Marvel 616'),
     'The Amazing Spider-Man', 'Línea del traje clásico de Spider-Man'),
    ((SELECT id_universo FROM universos WHERE nombre = 'Marvel 616'),
     'Marvel''s Spider-Man 2', 'Coleccionables del videojuego de Insomniac Games'),
    -- DC
    ((SELECT id_universo FROM universos WHERE nombre = 'DC Universe'),
     'Justice League',         'Los héroes más icónicos de DC'),
    ((SELECT id_universo FROM universos WHERE nombre = 'DC Universe'),
     'Batman',                 'El caballero oscuro de Ciudad Gótica'),
    ((SELECT id_universo FROM universos WHERE nombre = 'DC Universe'),
     'Absolute Batman',        'Línea de lujo de Batman de Hot Toys'),
    ((SELECT id_universo FROM universos WHERE nombre = 'DC Universe'),
     'Superman Action Comics',  'Primera aparición de Superman en cómics'),
    -- Dragon Ball
    ((SELECT id_universo FROM universos WHERE nombre = 'Dragon Ball'),
     'Dragon Ball Z',          'Saga de Goku y los guerreros Z'),
    -- Anime
    ((SELECT id_universo FROM universos WHERE nombre = 'Animeverse'),
     'Anime Collection',       'Figuras genéricas de personajes anime'),
    ((SELECT id_universo FROM universos WHERE nombre = 'Animeverse'),
     'Dragon Collection',      'Colección de figuras tipo dragón anime'),
    ((SELECT id_universo FROM universos WHERE nombre = 'Animeverse'),
     'Manga Heroes',           'Héroes del manga en formato coleccionable'),
    ((SELECT id_universo FROM universos WHERE nombre = 'Animeverse'),
     'Retro Anime',            'Figuras de series anime clásicas'),
    ((SELECT id_universo FROM universos WHERE nombre = 'Animeverse'),
     'Anime Legends',          'Colección de leyendas del anime'),
    ((SELECT id_universo FROM universos WHERE nombre = 'My Hero Academia'),
     'MHA Season 7',           'Coleccionables de la temporada 7 de MHA'),
    -- Pokémon
    ((SELECT id_universo FROM universos WHERE nombre = 'Pokémon'),
     'XY Evolutions',          'Set de cartas Pokémon XY Evolutions'),
    -- Fútbol
    ((SELECT id_universo FROM universos WHERE nombre = 'Fútbol Internacional'),
     'Mundial 2026',           'Coleccionables del Mundial de Fútbol 2026'),
    ((SELECT id_universo FROM universos WHERE nombre = 'Fútbol Internacional'),
     'Querétaro F.C.',         'Coleccionables del Querétaro FC'),
    ((SELECT id_universo FROM universos WHERE nombre = 'Fútbol Internacional'),
     'Real Madrid C.F.',       'Coleccionables del Real Madrid'),
    -- NBA
    ((SELECT id_universo FROM universos WHERE nombre = 'NBA'),
     'Chicago Bulls',          'Coleccionables de los Chicago Bulls de Jordan'),
    -- Cine y TV
    ((SELECT id_universo FROM universos WHERE nombre = 'Cine y TV'),
     'Back to the Future',     'Figuras y réplicas de Volver al Futuro'),
    -- TMNT
    ((SELECT id_universo FROM universos WHERE nombre = 'TMNT'),
     'Tortugas Ninja',         'Las Tortugas Ninja en formato coleccionable');

-- ─────────────────────────────────────────────
--  PERSONAJES
-- ─────────────────────────────────────────────
INSERT INTO personajes (id_franquicia, nombre_heroe, nombre_real, descripcion) VALUES
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Spider-Man'),
     'Hombre Araña',        'Peter Parker',    'El arácnido héroe de Nueva York'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Justice League'),
     'Trinity DC',          NULL,              'Batman, Superman y Wonder Woman unidos'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Dragon Ball Z'),
     'Goku',                'Son Goku',        'El guerrero Saiyan más poderoso'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Batman'),
     'Varios DC',           NULL,              'Surtido de figuras del universo Batman'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'X-Men'),
     'Superhéroe Marvel',   NULL,              'Personaje desconocido del universo X-Men'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Justice League'),
     'Superhéroes DC',      NULL,              'Surtido de figuras de la Justice League'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Dragon Ball Z'),
     'Goku Super Saiyan',   'Son Goku',        'Goku en su transformación Super Saiyan'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Anime Collection'),
     'Personaje Anime 5',   NULL,              'Figura anime de la Anime Collection'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Dragon Collection'),
     'Personaje Anime Premium', NULL,          'Figura premium de la Dragon Collection'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Manga Heroes'),
     'Personaje Coleccionable', NULL,          'Personaje coleccionable de Manga Heroes'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Anime Collection'),
     'Personaje Anime 1',   NULL,              'Figura anime de la Anime Collection'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Retro Anime'),
     'Figura Anime Edición Especial', NULL,    'Figura de edición especial retro anime'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Anime Legends'),
     'Personaje Anime Desconocido', NULL,      'Leyenda del anime sin identificar'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Guardians of the Galaxy'),
     'Personaje Premium',   NULL,              'Figura premium de Guardianes de la Galaxia'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'X-Men'),
     'Deadpool',            'Wade Wilson',     'El mercenario bocazas del universo Marvel'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Dragon Ball Z'),
     'Future Trunks',       'Trunks',          'El guerrero del futuro, hijo de Vegeta'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Avengers'),
     'Hulkbuster',          'Tony Stark',      'La armadura antihulk de Iron Man'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'MHA Season 7'),
     'Izuku Midoriya',      'Deku',            'El heredero del One for All'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Absolute Batman'),
     'Batman',              'Bruce Wayne',     'El caballero oscuro en escala Hot Toys'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Mundial 2026'),
     'Lionel Messi',        NULL,              'La Pulga, capitán de la selección argentina'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'The Amazing Spider-Man'),
     'Spider-Man Amazing',  'Peter Parker',    'Spider-Man con el traje del juego MSM2'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Querétaro F.C.'),
     'Ronaldinho',          'Ronaldo de Assis','El cracks brasileño con la camiseta de Querétaro'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Chicago Bulls'),
     'Michael Jordan',      NULL,              'Su Majestad, el mejor basquetbolista de la historia'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'XY Evolutions'),
     'Charizard',           NULL,              'El dragón de fuego más icónico del mundo Pokémon'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Marvel''s Spider-Man 2'),
     'Venom',               'Eddie Brock',     'El simbionte fusionado con Eddie Brock'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Back to the Future'),
     'Marty McFly',         'Martin McFly',    'El joven viajero del tiempo de Hill Valley'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Tortugas Ninja'),
     'Leonardo',            NULL,              'El líder de las Tortugas Ninja, maneja katanas'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Superman Action Comics'),
     'Superman',            'Clark Kent',      'El hombre de acero, símbolo de esperanza'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Dragon Ball Z'),
     'Goku SS3',            'Son Goku',        'Goku en su transformación Super Saiyan 3'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Avengers'),
     'Capitán América',     'Steve Rogers',    'El primer vengador, portador del escudo'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Real Madrid C.F.'),
     'Cristiano Ronaldo',   NULL,              'CR7, leyenda del Real Madrid y Portugal');

-- ─────────────────────────────────────────────
--  FABRICANTES
-- ─────────────────────────────────────────────
INSERT INTO fabricantes (nombre, pais_origen, sitio_web) VALUES
    ('Hero Forge Studios',   'Estados Unidos', NULL),
    ('Panini Collectibles',  'Italia',         'https://www.panini.com'),
    ('Titan Figures',        'China',          NULL),
    ('Action Heroes Co.',    'Estados Unidos', NULL),
    ('Premium Statues',      'China',          NULL),
    ('Collector Arts',       'China',          NULL),
    ('Ultimate Toys',        'China',          NULL),
    ('Ikigai Figures',       'Japón',          'https://ikigaimatsuri.com'),
    ('Anime Masters',        'Japón',          NULL),
    ('Anime Collector',      'México',         'https://animecollector.com.mx'),
    ('Eastern Toys',         'China',          NULL),
    ('Otaku Store Figures',  'México',         'https://otakutienda.com'),
    ('Figure Masters',       'Estados Unidos', NULL),
    ('Elite Collectibles',   'Estados Unidos', NULL),
    ('Bandai',               'Japón',          'https://www.bandai.co.jp'),
    ('Hot Toys',             'Hong Kong',      'https://www.hottoys.com.hk'),
    ('S.H. Figuarts',        'Japón',          'https://tamashiinations.com'),
    ('Panini',               'Italia',         'https://www.panini.com'),
    ('Sony Studios',         'Estados Unidos', 'https://www.sony.com'),
    ('Pirma',                'México',         'https://www.pirma.com.mx'),
    ('Jordan',               'Estados Unidos', 'https://www.nike.com/jordan'),
    ('Pokémon Company',      'Japón',          'https://www.pokemon.com'),
    ('JOYTOY',               'China',          NULL),
    ('Action Comics',        'Estados Unidos', NULL),
    ('Banpresto',            'Japón',          'https://www.banpresto.com'),
    ('Hasbro',               'Estados Unidos', 'https://www.hasbro.com'),
    ('Adidas',               'Alemania',       'https://www.adidas.com'),
    ('Universal Pictures',   'Estados Unidos', 'https://www.universalpictures.com');

-- ─────────────────────────────────────────────
--  CATEGORÍAS
-- ─────────────────────────────────────────────
INSERT INTO categorias (nombre, tipo_coleccionable, descripcion) VALUES
    ('Figuras de Acción',    'figura_accion', 'Figuras articuladas a escala con accesorios'),
    ('Estatuas y Dioramas',  'estatua',       'Piezas estáticas de alta detalle para exhibición'),
    ('Cómics y Cartas',      'comic',         'Números de cómic, cartas y stickers coleccionables'),
    ('Réplicas',             'replica',       'Réplicas a escala de objetos icónicos'),
    ('Ropa y Accesorios',    'ropa',          'Camisetas, zapatillas y artículos de vestimenta'),
    ('Coleccionables',       'otro',          'Artículos coleccionables de categoría mixta');

-- ─────────────────────────────────────────────
--  PRODUCTOS
-- ─────────────────────────────────────────────
INSERT INTO productos
    (id_categoria, id_fabricante, nombre, descripcion, condicion, precio, stock, es_edicion_limitada)
VALUES

-- 1. Spider-Man (Hombre Araña) — Hero Forge Studios
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Hero Forge Studios'),
 'Spider-Man Figura de Acción Hero Forge',
 'Figura articulada del Hombre Araña con traje clásico rojo y azul. Incluye telarañas intercambiables y base.',
 'nuevo', 1899.00, 12, false),

-- 2. Trinity DC — Panini Collectibles
((SELECT id_categoria FROM categorias WHERE nombre = 'Estatuas y Dioramas'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Panini Collectibles'),
 'Trinity DC Colección Metálica 1/3 Panini',
 'Set de colección metálica escala 1/3 con Batman, Superman y Wonder Woman. Edición especial numerada.',
 'nuevo', 4999.00, 5, true),

-- 3. Goku — Titan Figures
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Titan Figures'),
 'Goku Figura Titan Figures',
 'Figura de Son Goku con postura dinámica de combate. Alta fidelidad al diseño original del manga.',
 'nuevo', 999.00, 18, false),

-- 4. Varios DC — Action Heroes Co.
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Action Heroes Co.'),
 'Surtido Figuras DC Universe Action Heroes',
 'Colección de figuras del universo Batman con múltiples personajes. Ideal para coleccionistas iniciales.',
 'nuevo', 1299.00, 10, false),

-- 5. Superhéroe Marvel — Premium Statues
((SELECT id_categoria FROM categorias WHERE nombre = 'Estatuas y Dioramas'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Premium Statues'),
 'Superhéroe Marvel Estatua Premium',
 'Estatua de edición limitada de un personaje del universo Marvel X-Men. Resina de alta densidad.',
 'nuevo', 3499.00, 4, true),

-- 6. Superhéroes DC — Collector Arts
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Collector Arts'),
 'Superhéroes DC Pack Collector Arts',
 'Paquete de figuras de los principales héroes de la Justice League con accesorios.',
 'nuevo', 1799.00, 8, false),

-- 7. Goku Super Saiyan — Ultimate Toys
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Ultimate Toys'),
 'Goku Super Saiyan Ultimate Toys',
 'Goku en transformación Super Saiyan con aura de energía incluida. Base giratoria de 360°.',
 'nuevo', 1499.00, 15, false),

-- 8. Personaje Anime 5 — Ikigai Figures
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Ikigai Figures'),
 'Personaje Anime 5 Ikigai Figures',
 'Figura articulada de la Anime Collection de Ikigai. Detalle artesanal con pintura a mano.',
 'nuevo', 799.00, 20, false),

-- 9. Personaje Anime Premium — Anime Masters
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Anime Masters'),
 'Personaje Anime Premium Dragon Collection',
 'Figura premium de la Dragon Collection de Anime Masters. PVC de alta calidad con acabado brillante.',
 'nuevo', 1199.00, 9, false),

-- 10. Personaje Anime Coleccionable — Anime Collector
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Anime Collector'),
 'Personaje Anime Coleccionable Manga Heroes',
 'Figura coleccionable de la línea Manga Heroes. Inspirada en los héroes más icónicos del manga japonés.',
 'nuevo', 899.00, 14, false),

-- 11. Personaje Anime 1 — Ikigai Figures
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Ikigai Figures'),
 'Personaje Anime 1 Ikigai Figures',
 'Primera edición de la Anime Collection de Ikigai. Figura con 12 puntos de articulación.',
 'nuevo', 749.00, 11, false),

-- 12. Figura Anime Edición Especial — Eastern Toys
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Eastern Toys'),
 'Figura Anime Edición Especial Retro 2003-2004',
 'Figura de edición especial del periodo retro 2003-2004. 100% original y genuina de Eastern Toys.',
 'nuevo', 2299.00, 3, true),

-- 13. Personaje Anime Desconocido — Otaku Store Figures
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Otaku Store Figures'),
 'Personaje Anime Legends Otaku Store',
 'Figura de la línea Anime Legends de Otaku Store. Personaje misterioso con diseño único.',
 'nuevo', 1099.00, 7, false),

-- 14. Personaje Coleccionable Premium — Figure Masters
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Figure Masters'),
 'Guardians of the Galaxy Figura Premium',
 'Figura premium de la línea Guardians of the Galaxy de Figure Masters. Alta fidelidad al diseño del MCU.',
 'nuevo', 2499.00, 6, false),

-- 15. Deadpool — Elite Collectibles
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Elite Collectibles'),
 'Deadpool Figura Elite Collectibles',
 'El mercenario bocazas en formato coleccionable de lujo. Incluye katanas, pistolas y accesorios cómicos.',
 'nuevo', 2799.00, 8, false),

-- 16. Future Trunks — Bandai
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Bandai'),
 'Future Trunks Dragon Ball Z Bandai',
 'Figura oficial de Future Trunks de Bandai. Capas de detalles fieles al anime con espada incluida.',
 'nuevo', 1699.00, 10, false),

-- 17. Hulkbuster — Hot Toys
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Hot Toys'),
 'Hulkbuster Iron Man Hot Toys 1/6',
 'La imponente armadura Hulkbuster de Iron Man en escala 1/6. Más de 50 cm de altura con efectos de luz LED.',
 'nuevo', 12999.00, 2, true),

-- 18. Izuku Midoriya Deku — S.H. Figuarts
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'S.H. Figuarts'),
 'Izuku Midoriya DEKU S.H. Figuarts MHA Season 7',
 'Figura oficial S.H. Figuarts de Deku en su traje de la temporada 7. Incluye efectos de One for All.',
 'nuevo', 3299.00, 7, false),

-- 19. Batman — Hot Toys
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Hot Toys'),
 'Batman Absolute Hot Toys 1/6',
 'El caballero oscuro en la línea Absolute de Hot Toys. Traje con textura real, capa funcional y 30 accesorios.',
 'nuevo', 9999.00, 3, true),

-- 20. Lionel Messi — Panini
((SELECT id_categoria FROM categorias WHERE nombre = 'Cómics y Cartas'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Panini'),
 'Lionel Messi Colección Panini Mundial 2026',
 'Tarjeta coleccionable oficial de Panini de Messi para el Mundial 2026. Edición brillante holográfica.',
 'nuevo', 899.00, 30, false),

-- 21. Spider-Man Amazing Suit — Sony Studios
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Sony Studios'),
 'Spider-Man Amazing Suit Marvel''s Spider-Man 2',
 'Figura del traje Amazing de Spider-Man del videojuego Marvel''s Spider-Man 2. Render oficial Sony.',
 'nuevo', 2199.00, 5, false),

-- 22. Ronaldinho — Pirma
((SELECT id_categoria FROM categorias WHERE nombre = 'Ropa y Accesorios'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Pirma'),
 'Camiseta Ronaldinho Querétaro F.C. Pirma',
 'Camiseta oficial de Ronaldinho con el Querétaro F.C. Marca Pirma. Edición de colección.',
 'usado', 1499.00, 1, true),

-- 23. Michael Jordan — Jordan
((SELECT id_categoria FROM categorias WHERE nombre = 'Réplicas'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Jordan'),
 'Air Jordan 1 Chicago Bulls 1985 Firma Michael Jordan',
 'Réplica de los icónicos Air Jordan 1 de los Chicago Bulls con firma de Michael Jordan. Con certificado.',
 'nuevo', 18999.00, 1, true),

-- 24. Charizard — Pokémon Company
((SELECT id_categoria FROM categorias WHERE nombre = 'Cómics y Cartas'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Pokémon Company'),
 'Charizard Pokémon TCG XY Evolutions Holográfico',
 'Carta holográfica de Charizard del set XY Evolutions. Una de las cartas más buscadas del TCG moderno.',
 'nuevo', 4999.00, 2, true),

-- 25. Venom — Hot Toys
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Hot Toys'),
 'Venom Marvel''s Spider-Man 2 Hot Toys 1/6',
 'El simbionte Venom en escala 1/6. Lengua articulada, textura simbionte detallada y base interactiva.',
 'nuevo', 11499.00, 3, true),

-- 26. Marty McFly — Universal Pictures
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Universal Pictures'),
 'Marty McFly Volver al Futuro Universal Pictures',
 'Figura oficial de Marty McFly con chaleco naranja y guitarra eléctrica. Edición coleccionista.',
 'nuevo', 3799.00, 4, false),

-- 27. Leonardo TMNT — JOYTOY
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'JOYTOY'),
 'Leonardo Tortugas Ninja JOYTOY',
 'Leonardo con katanas dobles y armadura completa. Figura articulada con 20+ puntos de movimiento.',
 'nuevo', 1899.00, 9, false),

-- 28. Superman — Action Comics
((SELECT id_categoria FROM categorias WHERE nombre = 'Cómics y Cartas'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Action Comics'),
 'Superman Action Comics DC Coleccionable',
 'Cómic y figura conmemorativa de Superman Action Comics. Edición especial del primer superhéroe.',
 'nuevo', 2999.00, 6, false),

-- 29. Goku SS3 — Banpresto
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Banpresto'),
 'Goku Super Saiyan 3 Banpresto Dragon Ball Z',
 'Goku en transformación SS3 de Banpresto. Cabello dorado hasta las rodillas y aura de energía incluida.',
 'nuevo', 1299.00, 16, false),

-- 30. Capitán América — Hasbro
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Hasbro'),
 'Capitán América Marvel Avengers Hasbro',
 'Figura oficial de Hasbro del Capitán América con escudo magnético extraíble y traje del MCU.',
 'nuevo', 1099.00, 22, false),

-- 31. Cristiano Ronaldo — Adidas
((SELECT id_categoria FROM categorias WHERE nombre = 'Ropa y Accesorios'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Adidas'),
 'Cristiano Ronaldo Real Madrid C.F. Camiseta Adidas',
 'Camiseta oficial de Cristiano Ronaldo con el Real Madrid. Firma impresa. Edición de colección.',
 'usado', 2499.00, 1, true);

-- ─────────────────────────────────────────────
--  PRODUCTOS ↔ PERSONAJES
-- ─────────────────────────────────────────────
INSERT INTO productos_personajes (id_producto, id_personaje) VALUES
    ((SELECT id_producto FROM productos WHERE nombre = 'Spider-Man Figura de Acción Hero Forge'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Hombre Araña')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Trinity DC Colección Metálica 1/3 Panini'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Trinity DC')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Goku Figura Titan Figures'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Goku')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Surtido Figuras DC Universe Action Heroes'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Varios DC')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Superhéroe Marvel Estatua Premium'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Superhéroe Marvel')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Superhéroes DC Pack Collector Arts'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Superhéroes DC')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Goku Super Saiyan Ultimate Toys'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Goku Super Saiyan')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Personaje Anime 5 Ikigai Figures'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Personaje Anime 5')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Personaje Anime Premium Dragon Collection'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Personaje Anime Premium')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Personaje Anime Coleccionable Manga Heroes'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Personaje Coleccionable')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Personaje Anime 1 Ikigai Figures'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Personaje Anime 1')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Figura Anime Edición Especial Retro 2003-2004'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Figura Anime Edición Especial')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Personaje Anime Legends Otaku Store'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Personaje Anime Desconocido')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Guardians of the Galaxy Figura Premium'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Personaje Premium')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Deadpool Figura Elite Collectibles'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Deadpool')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Future Trunks Dragon Ball Z Bandai'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Future Trunks')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Hulkbuster Iron Man Hot Toys 1/6'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Hulkbuster')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Izuku Midoriya DEKU S.H. Figuarts MHA Season 7'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Izuku Midoriya')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Batman Absolute Hot Toys 1/6'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Batman')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Lionel Messi Colección Panini Mundial 2026'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Lionel Messi')),
    ((SELECT id_producto FROM productos WHERE nombre LIKE 'Spider-Man Amazing Suit%'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Spider-Man Amazing')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Camiseta Ronaldinho Querétaro F.C. Pirma'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Ronaldinho')),
    ((SELECT id_producto FROM productos WHERE nombre LIKE 'Air Jordan 1%'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Michael Jordan')),
    ((SELECT id_producto FROM productos WHERE nombre LIKE 'Charizard%'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Charizard')),
    ((SELECT id_producto FROM productos WHERE nombre LIKE 'Venom%'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Venom')),
    ((SELECT id_producto FROM productos WHERE nombre LIKE 'Marty McFly%'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Marty McFly')),
    ((SELECT id_producto FROM productos WHERE nombre LIKE 'Leonardo%'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Leonardo')),
    ((SELECT id_producto FROM productos WHERE nombre LIKE 'Superman Action Comics%'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Superman')),
    ((SELECT id_producto FROM productos WHERE nombre LIKE 'Goku Super Saiyan 3%'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Goku SS3')),
    ((SELECT id_producto FROM productos WHERE nombre LIKE 'Capitán América%'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Capitán América')),
    ((SELECT id_producto FROM productos WHERE nombre LIKE 'Cristiano Ronaldo%'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Cristiano Ronaldo'));

-- ─────────────────────────────────────────────
--  IMÁGENES (todas con es_principal = true → aparecen en el carrusel)
-- ─────────────────────────────────────────────
INSERT INTO producto_imagenes (id_producto, url_imagen, es_principal, orden) VALUES
    ((SELECT id_producto FROM productos WHERE nombre = 'Spider-Man Figura de Acción Hero Forge'),
     'https://tse4.mm.bing.net/th/id/OIP.xnLiz1y6pHrUvDMSjy80lgHaHZ', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Trinity DC Colección Metálica 1/3 Panini'),
     'https://http2.mlstatic.com/dc-figuras-trinity-coleccion-superheroes-panini-1-3-metalica-D_NQ_NP_230911-MLM20666902554_042016-F.jpg', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Goku Figura Titan Figures'),
     'https://m.media-amazon.com/images/I/71+y0i6GmTL._AC_SL1500_.jpg', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Surtido Figuras DC Universe Action Heroes'),
     'https://tse1.mm.bing.net/th/id/OIP.v9FU7b64VLUJSIfdzbyAXQHaGC', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Superhéroe Marvel Estatua Premium'),
     'https://i.pinimg.com/originals/2c/55/f8/2c55f810c1fab513e5467b64a05233d9.jpg', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Superhéroes DC Pack Collector Arts'),
     'https://cdnx.jumpseller.com/mylserena/image/57998847/resize/610/610', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Goku Super Saiyan Ultimate Toys'),
     'https://i5.walmartimages.com.mx/mg/gm/3pp/asr/8bf2a1d5-d5ed-4cea-9b8d-18deeb0512d2.00d50f1a643bbb092ef07110e0fd29cc.jpeg', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Personaje Anime 5 Ikigai Figures'),
     'https://ikigaimatsuri.com/wp-content/uploads/2020/12/anime5.jpg', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Personaje Anime Premium Dragon Collection'),
     'https://i5.walmartimages.com.mx/mg/gm/3pp/asr/e6ea7917-cc12-4b9b-a475-07f755f553b2.e460a276bbcbdbc267b3418dc365e6ea.jpeg', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Personaje Anime Coleccionable Manga Heroes'),
     'https://animecollector.com.mx/wp-content/uploads/2022/07/anime-collectible-figure_t20_YV1RP4.jpg', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Personaje Anime 1 Ikigai Figures'),
     'https://ikigaimatsuri.com/wp-content/uploads/2020/12/anime1.jpg', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Figura Anime Edición Especial Retro 2003-2004'),
     'https://ae01.alicdn.com/kf/S85a2ab9f88f840958f913e24384abc88H/Modelo-de-colecci-n-de-figuras-de-Anime-2003-y-2004-100-originales-y-genuinas.jpg', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Personaje Anime Legends Otaku Store'),
     'https://otakutienda.com/cdn/shop/files/17.IMAGENESFIGURAS-12.png', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Guardians of the Galaxy Figura Premium'),
     'https://i5.walmartimages.com/asr/c395ea0c-b937-4d13-b770-637c4f3b08fd.5dc4cebcad2bc9f2b007a520b7c085bd.jpeg', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Deadpool Figura Elite Collectibles'),
     'https://m.media-amazon.com/images/I/71e+NfGLlTL._AC_SL1300_.jpg', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Future Trunks Dragon Ball Z Bandai'),
     'https://otakutienda.com/cdn/shop/files/FutureTrunks_2.png', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Hulkbuster Iron Man Hot Toys 1/6'),
     'https://m.media-amazon.com/images/I/71ikzdHnXFL.jpg', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Izuku Midoriya DEKU S.H. Figuarts MHA Season 7'),
     'https://animexico-online.com/wp-content/uploads/2025/01/SHF-Izuku-Midoriya_DEKU_01.jpg', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Batman Absolute Hot Toys 1/6'),
     'https://thelasttoy.com/wp-content/uploads/2025/12/x_hot915198_a.jpg', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Lionel Messi Colección Panini Mundial 2026'),
     'https://http2.mlstatic.com/D_NQ_NP_672646-MLM111602011151_052026-O.webp', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre LIKE 'Spider-Man Amazing Suit%'),
     'https://static.wikia.nocookie.net/amazingspiderman/images/5/5c/Amazing_Suit_from_MSM2_render.png/revision/latest/scale-to-width-down/985?cb=20240706101919', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Camiseta Ronaldinho Querétaro F.C. Pirma'),
     'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeT96Iilb1WNfNUbIIWGHZwuKQR5fq0657pA&s', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre LIKE 'Air Jordan 1%'),
     'https://upload.wikimedia.org/wikipedia/commons/0/0d/1985_Air_Jordan_1s_signature.jpg', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre LIKE 'Charizard%'),
     'https://m.media-amazon.com/images/I/71nbfl-JklS._AC_UF894,1000_QL80_.jpg', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre LIKE 'Venom%'),
     'https://http2.mlstatic.com/D_NQ_NP_936283-MLA92041124935_092025-O.webp', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre LIKE 'Marty McFly%'),
     'https://www.iconicauctions.com/ItemImages/000081/81700a_lg.jpeg', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre LIKE 'Leonardo%'),
     'https://www.iconicauctions.com/ItemImages/000081/81700a_lg.jpeg', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre LIKE 'Superman Action Comics%'),
     'https://www.iconicauctions.com/ItemImages/000081/81700a_lg.jpeg', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre LIKE 'Goku Super Saiyan 3%'),
     'https://tooys.mx/media/catalog/product/cache/74c1057f7991b4edb2bc7bdaa94de933/g/o/goku-ss3-banpresto_0_1.jpg', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre LIKE 'Capitán América%'),
     'https://limited-edition-store.com/storage/images/image?remote=https%3A%2F%2Flimited-edition-store.com%2FWebRoot%2FStore20%2FShops%2Ffe536838-6e29-449f-80a5-246a29042bfc%2F5C91%2F3591%2FE601%2F5909%2F6BB9%2F0A48%2F3549%2FB46E%2FIMG3795-1.jpg&shop=fe536838-6e29-449f-80a5-246a29042bfc', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre LIKE 'Cristiano Ronaldo%'),
     'https://i.etsystatic.com/59757673/r/il/53b104/7391090380/il_fullxfull.7391090380_9bnn.jpg', true, 0);
