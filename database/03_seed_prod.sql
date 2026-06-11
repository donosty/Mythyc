-- ============================================================
--  SEED DATA v3: Nuevos productos — prod.pdf
--  Ejecutar después de 02_seed_data.sql
-- ============================================================

-- ─────────────────────────────────────────────
--  NUEVOS FABRICANTES
-- ─────────────────────────────────────────────
INSERT INTO fabricantes (nombre, pais_origen, sitio_web) VALUES
    ('Spin Master',      'Canadá',          'https://www.spinmaster.com'),
    ('Eaglemoss',        'Reino Unido',     'https://www.eaglemoss.com'),
    ('Blister',          'China',           NULL),
    ('Funko',            'Estados Unidos',  'https://www.funko.com'),
    ('Marvel',           'Estados Unidos',  'https://www.marvel.com');

-- ─────────────────────────────────────────────
--  NUEVA CATEGORÍA
-- ─────────────────────────────────────────────
INSERT INTO categorias (nombre, tipo_coleccionable, descripcion) VALUES
    ('Funko Pop', 'funko_pop', 'Figuras vinílicas coleccionables de la línea Funko Pop');

-- ─────────────────────────────────────────────
--  NUEVAS FRANQUICIAS
-- ─────────────────────────────────────────────
INSERT INTO franquicias (id_universo, nombre, descripcion) VALUES
    ((SELECT id_universo FROM universos WHERE nombre = 'DC Universe'),
     'Warner Bros. Animation',  'Coleccionables de las series animadas de DC/Warner Bros.'),
    ((SELECT id_universo FROM universos WHERE nombre = 'Marvel 616'),
     'Serie Retro Marvel',      'Línea retro de figuras de los héroes Marvel clásicos'),
    ((SELECT id_universo FROM universos WHERE nombre = 'Marvel 616'),
     'Marvel Legends Series',   'Línea premium de figuras articuladas Hasbro Marvel Legends'),
    ((SELECT id_universo FROM universos WHERE nombre = 'Marvel 616'),
     'Secret Wars',             'El evento cósmico más grande de Marvel: Secret Wars'),
    ((SELECT id_universo FROM universos WHERE nombre = 'Marvel 616'),
     'Marvel Collections',      'Colección oficial de figuras metalicas Marvel de Eaglemoss'),
    ((SELECT id_universo FROM universos WHERE nombre = 'Marvel 616'),
     'Retro Comic',             'Línea basada en el arte retro de los cómics originales Marvel'),
    ((SELECT id_universo FROM universos WHERE nombre = 'Marvel 616'),
     'Aniversario Marvel',      'Ediciones especiales del aniversario del universo Marvel'),
    ((SELECT id_universo FROM universos WHERE nombre = 'Marvel 616'),
     'Strange Tales',           'Personajes del mítico cómic Strange Tales de Marvel');

-- ─────────────────────────────────────────────
--  NUEVOS PERSONAJES
-- ─────────────────────────────────────────────
INSERT INTO personajes (id_franquicia, nombre_heroe, nombre_real, descripcion) VALUES
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Warner Bros. Animation'),
     'Justice League Pack',   NULL,
     'Pack con Superman, Ultraman, Mr. Terrific, Engineer y Robot #4'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Serie Retro Marvel'),
     'Spider-Man Retro',      'Peter Parker',
     'Spider-Man en su traje retro clásico de los años 60'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Marvel Legends Series'),
     'She Hulk',              'Jennifer Walters',
     'La abogada verde, prima de Bruce Banner'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Secret Wars'),
     'Capitán América Secret Wars', 'Steve Rogers',
     'El Capitán América en el evento Secret Wars'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Marvel Collections'),
     'Chitauri',              NULL,
     'Soldados alienígenas del ejército de Thanos'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Retro Comic'),
     'Titania',               'Mary MacPherran',
     'La villana de superforza creada por Doctor Doom en Secret Wars'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Avengers'),
     'Thanos',                NULL,
     'El titán loco en busca de las Gemas del Infinito'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Spider-Man'),
     'Venom Titan Hero',      'Eddie Brock',
     'Venom en la línea de figuras Titan Hero de Marvel'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Aniversario Marvel'),
     'Marvel Collector',      NULL,
     'Figura conmemorativa del aniversario del universo Marvel'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Marvel Legends Series'),
     'Capitán América Legends', 'Steve Rogers',
     'Capitán América en la línea premium Marvel Legends'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Marvel Legends Series'),
     'Wolverine Legends',     'Logan',
     'El indestructible Wolverine en la línea Marvel Legends'),
    ((SELECT id_franquicia FROM franquicias WHERE nombre = 'Strange Tales'),
     'Ghost Rider',           'Johnny Blaze',
     'El espíritu de venganza montado en su motocicleta de fuego');

-- ─────────────────────────────────────────────
--  NUEVOS PRODUCTOS
-- ─────────────────────────────────────────────
INSERT INTO productos
    (id_categoria, id_fabricante, nombre, descripcion, condicion, precio, stock, es_edicion_limitada)
VALUES

-- 1. Justice League Pack - Spin Master
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Spin Master'),
 'Justice League Pack Spin Master DC Universe',
 'Pack de 5 figuras de la Justice League: Superman, DC''s Ultraman, Mr. Terrific, Engineer y Robot #4. Basado en la serie animada de Warner Bros.',
 'nuevo', 1599.00, 8, false),

-- 2. Spider-Man Serie Retro - Hasbro
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Hasbro'),
 'Spider-Man Serie Retro Marvel Hasbro',
 'Figura de Spider-Man de la Serie Retro de Hasbro. Diseño inspirado en el empaque original de los años 70. Articulaciones clásicas.',
 'nuevo', 899.00, 14, false),

-- 3. She Hulk Marvel Legends - Hasbro
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Hasbro'),
 'She Hulk Marvel Legends Series Hasbro',
 'Figura de She Hulk de la línea Marvel Legends Series de Hasbro. 20 puntos de articulación y 3 manos intercambiables.',
 'nuevo', 999.00, 11, false),

-- 4. Capitán América Secret Wars - Hasbro / Disney
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Hasbro'),
 'Capitán América Secret Wars Hasbro Disney',
 'Capitán América en el contexto del evento Secret Wars. Escudo desmontable y traje alternativo incluidos.',
 'nuevo', 849.00, 9, false),

-- 5. Chitauri - Eaglemoss
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Eaglemoss'),
 'Chitauri Marvel Collections Eaglemoss',
 'Figura metálica del guerrero Chitauri de las colecciones oficiales Eaglemoss Marvel. Detalle pintado a mano.',
 'nuevo', 699.00, 6, false),

-- 6. Titania - Marvel (brand)
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Marvel'),
 'Titania Secret Wars Retro Comic Marvel',
 'Titania en su primera aparición en Secret Wars, línea Retro Comic. Figura de PVC basada en el arte de Mike Zeck.',
 'nuevo', 599.00, 7, false),

-- 7. Thanos Funko Pop - Funko
((SELECT id_categoria FROM categorias WHERE nombre = 'Funko Pop'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Funko'),
 'Thanos Funko Pop! Avengers',
 'Thanos con el Guantelete del Infinito completo en formato Funko Pop! Edición estándar de los Avengers.',
 'nuevo', 499.00, 22, false),

-- 8. Venom Titan Hero - Blister
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Blister'),
 'Venom Titan Hero Marvel Spider-Man Blister',
 'Venom de la línea Titan Hero de Marvel. Figura de gran tamaño (30 cm) con textura simbionte y boca articulada.',
 'nuevo', 749.00, 13, false),

-- 9. Marvel Collector Funko - Funko
((SELECT id_categoria FROM categorias WHERE nombre = 'Funko Pop'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Funko'),
 'Marvel Collector Corps Aniversario Funko',
 'Figura exclusiva del Aniversario de Marvel de Funko Collector Corps. Edición limitada numerada con caja de coleccionista.',
 'nuevo', 649.00, 5, true),

-- 10. Capitán América Legends - Marvel (brand)
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Marvel'),
 'Capitán América Marvel Legends Legends Series',
 'Capitán América de la línea Marvel Legends, Legends Series. Traje del MCU con 22 puntos de articulación y escudo magnético.',
 'nuevo', 979.00, 16, false),

-- 11. Wolverine Legends - Marvel (brand)
((SELECT id_categoria FROM categorias WHERE nombre = 'Figuras de Acción'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Marvel'),
 'Wolverine Marvel Legends Series',
 'Wolverine en la línea Marvel Legends Series. Garras de adamantio extraíbles, traje amarillo clásico y 3 expresiones de rostro.',
 'nuevo', 949.00, 10, false),

-- 12. Ghost Rider Funko Pop - Funko
((SELECT id_categoria FROM categorias WHERE nombre = 'Funko Pop'),
 (SELECT id_fabricante FROM fabricantes WHERE nombre = 'Funko'),
 'Ghost Rider Funko Pop! Strange Tales',
 'Ghost Rider en su moto de fuego, formato Funko Pop! Deluxe de la línea Strange Tales. Con llamas translúcidas incluidas.',
 'nuevo', 549.00, 18, false);

-- ─────────────────────────────────────────────
--  PRODUCTOS ↔ PERSONAJES
-- ─────────────────────────────────────────────
INSERT INTO productos_personajes (id_producto, id_personaje) VALUES
    ((SELECT id_producto FROM productos WHERE nombre = 'Justice League Pack Spin Master DC Universe'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Justice League Pack')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Spider-Man Serie Retro Marvel Hasbro'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Spider-Man Retro')),
    ((SELECT id_producto FROM productos WHERE nombre = 'She Hulk Marvel Legends Series Hasbro'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'She Hulk')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Capitán América Secret Wars Hasbro Disney'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Capitán América Secret Wars')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Chitauri Marvel Collections Eaglemoss'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Chitauri')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Titania Secret Wars Retro Comic Marvel'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Titania')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Thanos Funko Pop! Avengers'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Thanos')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Venom Titan Hero Marvel Spider-Man Blister'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Venom Titan Hero')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Marvel Collector Corps Aniversario Funko'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Marvel Collector')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Capitán América Marvel Legends Legends Series'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Capitán América Legends')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Wolverine Marvel Legends Series'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Wolverine Legends')),
    ((SELECT id_producto FROM productos WHERE nombre = 'Ghost Rider Funko Pop! Strange Tales'),
     (SELECT id_personaje FROM personajes WHERE nombre_heroe = 'Ghost Rider'));

-- ─────────────────────────────────────────────
--  IMÁGENES (todas principales → aparecen en carrusel)
-- ─────────────────────────────────────────────
INSERT INTO producto_imagenes (id_producto, url_imagen, es_principal, orden) VALUES
    ((SELECT id_producto FROM productos WHERE nombre = 'Justice League Pack Spin Master DC Universe'),
     'https://i.ebayimg.com/images/g/Pt4AAeSw4hlpVzZQ/s-l1600.webp', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Spider-Man Serie Retro Marvel Hasbro'),
     'https://m.media-amazon.com/images/I/71ZBXgkObSL._AC_SL1500_.jpg', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'She Hulk Marvel Legends Series Hasbro'),
     'https://www.juguetibicicollectors.com/cdn/shop/files/G2082_PROD_MVL_Legends_Green_2_021_Black_tif_2000px_300DPI_780x825_crop_top.jpg', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Capitán América Secret Wars Hasbro Disney'),
     'https://i.ebayimg.com/images/g/DRsAAeSwrWhpn-hg/s-l1600.webp', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Chitauri Marvel Collections Eaglemoss'),
     'https://www.toynk.com/cdn/shop/files/EMS-MMFUK022-Z48-CA_1000x.jpg?v=1701531826', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Titania Secret Wars Retro Comic Marvel'),
     'https://m.media-amazon.com/images/I/316W3AU88OL._AC_SY300_SX300_QL70_ML2_.jpg', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Thanos Funko Pop! Avengers'),
     'https://i5-mx.walmartimages.com/mg/gm/3pp/asr/32309fae-bc70-4e44-a805-44d77ca77df3.6009265afe161425fda15862d0b55301.jpeg', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Venom Titan Hero Marvel Spider-Man Blister'),
     'https://opcionashop.com/wp-content/uploads/2024/12/venom-2.png', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Marvel Collector Corps Aniversario Funko'),
     'https://m.media-amazon.com/images/I/61svhsMrTqL._AC_SX466_.jpg', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Capitán América Marvel Legends Legends Series'),
     'https://m.media-amazon.com/images/I/61qWagH-JbL._AC_SX425_.jpg', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Wolverine Marvel Legends Series'),
     'https://m.media-amazon.com/images/I/71MTyHXBy0L._AC_SY300_SX300_QL70_ML2_.jpg', true, 0),

    ((SELECT id_producto FROM productos WHERE nombre = 'Ghost Rider Funko Pop! Strange Tales'),
     'https://m.media-amazon.com/images/I/71GHV8W-23L._AC_SX466_.jpg', true, 0);
