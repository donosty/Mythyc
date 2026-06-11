import sequelize from "../config/db.js";

const obtenerProductos = async (req, res) => {

    const { categoria, fabricante, condicion, universo, orden } = req.query;

    try {
        const conditions   = ["p.activo = true"];
        const replacements = [];

        if (categoria) {
            conditions.push("c.nombre = ?");
            replacements.push(categoria);
        }
        if (fabricante) {
            conditions.push("f.nombre = ?");
            replacements.push(fabricante);
        }
        if (condicion) {
            conditions.push("p.condicion = ?");
            replacements.push(condicion);
        }
        if (universo) {
            conditions.push(`p.id_producto IN (
                SELECT pp2.id_producto FROM productos_personajes pp2
                JOIN personajes  per2 ON pp2.id_personaje  = per2.id_personaje
                JOIN franquicias fr2  ON per2.id_franquicia = fr2.id_franquicia
                JOIN universos   u2   ON fr2.id_universo    = u2.id_universo
                WHERE u2.editorial = ?
            )`);
            replacements.push(universo);
        }

        const whereClause = conditions.join(" AND ");

        const ordenMap = {
            precio_asc:  "p.precio ASC",
            precio_desc: "p.precio DESC",
            nombre_asc:  "p.nombre ASC",
        };
        const orderBy = ordenMap[orden] ?? "p.nombre ASC";

        const [productos] = await sequelize.query(`
            SELECT
                p.id_producto,
                p.nombre,
                p.precio,
                p.stock,
                p.condicion,
                p.es_edicion_limitada,
                c.nombre            AS categoria,
                c.tipo_coleccionable,
                f.nombre            AS fabricante,
                pi.url_imagen
            FROM productos p
            JOIN  categorias c   ON p.id_categoria  = c.id_categoria
            LEFT JOIN fabricantes f   ON p.id_fabricante = f.id_fabricante
            LEFT JOIN producto_imagenes pi
                ON pi.id_producto = p.id_producto AND pi.es_principal = true
            WHERE ${whereClause}
            ORDER BY ${orderBy}
        `, { replacements });

        const [categorias] = await sequelize.query(
            "SELECT nombre FROM categorias ORDER BY nombre"
        );
        const [fabricantes] = await sequelize.query(
            "SELECT nombre FROM fabricantes WHERE activo = true ORDER BY nombre"
        );
        const [universos] = await sequelize.query(
            "SELECT DISTINCT editorial FROM universos ORDER BY editorial"
        );

        res.status(200).json({ productos, categorias, fabricantes, universos });

    } catch (error) {
        console.error("Error al obtener productos:", error);
        res.status(500).json({ message: "Error al obtener los productos" });
    }
};


const obtenerProductoPorID = async (req, res) => {
    const { id } = req.params;

    try {
        const [productos] = await sequelize.query(`
            SELECT
                p.id_producto,
                p.nombre,
                p.descripcion,
                p.condicion,
                p.escala,
                p.altura_cm,
                p.peso_g,
                p.precio,
                p.stock,
                p.es_edicion_limitada,
                p.tiraje_total,
                p.numero_serie,
                p.fecha_lanzamiento,
                c.nombre        AS categoria,
                c.tipo_coleccionable,
                f.nombre        AS fabricante,
                f.sitio_web     AS fabricante_web
            FROM productos p
            JOIN  categorias  c ON p.id_categoria  = c.id_categoria
            LEFT JOIN fabricantes f ON p.id_fabricante = f.id_fabricante
            WHERE p.id_producto = ? AND p.activo = true
        `, { replacements: [id] });

        if (productos.length === 0) {
            return res.status(404).json({ message: "Producto no encontrado" });
        }

        const [imagenes] = await sequelize.query(
            `SELECT url_imagen, es_principal
             FROM producto_imagenes
             WHERE id_producto = ?
             ORDER BY es_principal DESC, orden ASC`,
            { replacements: [id] }
        );

        const [personajes] = await sequelize.query(`
            SELECT
                per.nombre_heroe,
                per.nombre_real,
                fr.nombre  AS franquicia,
                univ.nombre    AS universo,
                univ.editorial AS editorial
            FROM productos_personajes pp
            JOIN  personajes  per  ON pp.id_personaje  = per.id_personaje
            LEFT JOIN franquicias  fr   ON per.id_franquicia = fr.id_franquicia
            LEFT JOIN universos    univ ON fr.id_universo    = univ.id_universo
            WHERE pp.id_producto = ?
        `, { replacements: [id] });

        const producto = { ...productos[0], imagenes, personajes };

        res.status(200).json({ producto });

    } catch (error) {
        console.error("Error al obtener el producto:", error);
        res.status(500).json({ message: "Error al obtener el producto" });
    }
};


const agregarAWishlist = async (req, res) => {
    const { id } = req.user;
    const { productoID } = req.body;

    try {
        const [clienteResult] = await sequelize.query(
            "SELECT id_cliente FROM clientes WHERE id_cuenta = ?",
            { replacements: [id] }
        );

        if (clienteResult.length === 0) {
            return res.status(404).json({ message: "Perfil de cliente no encontrado" });
        }

        const id_cliente = clienteResult[0].id_cliente;

        let id_wishlist;
        const [wishlistResult] = await sequelize.query(
            "SELECT id_wishlist FROM wishlists WHERE id_cliente = ? LIMIT 1",
            { replacements: [id_cliente] }
        );

        if (wishlistResult.length === 0) {
            const [newWishlist] = await sequelize.query(
                "INSERT INTO wishlists (id_cliente, nombre) VALUES (?, 'Mi wishlist') RETURNING id_wishlist",
                { replacements: [id_cliente] }
            );
            id_wishlist = newWishlist[0].id_wishlist;
        } else {
            id_wishlist = wishlistResult[0].id_wishlist;
        }

        const [existing] = await sequelize.query(
            "SELECT 1 FROM wishlists_detalle WHERE id_wishlist = ? AND id_producto = ?",
            { replacements: [id_wishlist, productoID] }
        );

        if (existing.length > 0) {
            return res.status(400).json({ message: "El producto ya está en tu wishlist" });
        }

        await sequelize.query(
            "INSERT INTO wishlists_detalle (id_wishlist, id_producto) VALUES (?, ?)",
            { replacements: [id_wishlist, productoID] }
        );

        res.status(201).json({ message: "Producto agregado a wishlist" });

    } catch (error) {
        console.error("Error al agregar a wishlist:", error);
        res.status(500).json({ message: "Error al agregar a wishlist" });
    }
};


const agregarAlCarrito = async (req, res) => {
    const { id } = req.user;
    const { productoID } = req.body;

    try {
        const [stockResult] = await sequelize.query(
            "SELECT stock FROM productos WHERE id_producto = ? AND activo = true",
            { replacements: [productoID] }
        );

        if (stockResult.length === 0 || stockResult[0].stock === 0) {
            return res.status(400).json({ message: "El producto no tiene stock disponible" });
        }

        const [clienteResult] = await sequelize.query(
            "SELECT id_cliente FROM clientes WHERE id_cuenta = ?",
            { replacements: [id] }
        );

        if (clienteResult.length === 0) {
            return res.status(404).json({ message: "Perfil de cliente no encontrado" });
        }

        const id_cliente = clienteResult[0].id_cliente;

        let id_carrito;
        const [carritoResult] = await sequelize.query(
            "SELECT id_carrito FROM carritos WHERE id_cliente = ?",
            { replacements: [id_cliente] }
        );

        if (carritoResult.length === 0) {
            const [newCarrito] = await sequelize.query(
                "INSERT INTO carritos (id_cliente) VALUES (?) RETURNING id_carrito",
                { replacements: [id_cliente] }
            );
            id_carrito = newCarrito[0].id_carrito;
        } else {
            id_carrito = carritoResult[0].id_carrito;
        }

        const [existente] = await sequelize.query(
            "SELECT cantidad FROM carritos_detalle WHERE id_carrito = ? AND id_producto = ?",
            { replacements: [id_carrito, productoID] }
        );

        if (existente.length > 0) {
            await sequelize.query(
                "UPDATE carritos_detalle SET cantidad = cantidad + 1, agregado_en = NOW() WHERE id_carrito = ? AND id_producto = ?",
                { replacements: [id_carrito, productoID] }
            );
            return res.status(200).json({ message: "Cantidad actualizada en el carrito" });
        }

        await sequelize.query(
            "INSERT INTO carritos_detalle (id_carrito, id_producto, cantidad) VALUES (?, ?, 1)",
            { replacements: [id_carrito, productoID] }
        );

        res.status(201).json({ message: "Producto agregado al carrito" });

    } catch (error) {
        console.error("Error al agregar al carrito:", error);
        res.status(500).json({ message: "Error al agregar al carrito" });
    }
};


const obtenerWishlist = async (req, res) => {
    const { id } = req.user;

    try {
        const [clienteResult] = await sequelize.query(
            "SELECT id_cliente FROM clientes WHERE id_cuenta = ?",
            { replacements: [id] }
        );

        if (clienteResult.length === 0) {
            return res.status(404).json({ message: "Perfil de cliente no encontrado" });
        }

        const id_cliente = clienteResult[0].id_cliente;

        const [wishlistResult] = await sequelize.query(
            "SELECT id_wishlist FROM wishlists WHERE id_cliente = ? LIMIT 1",
            { replacements: [id_cliente] }
        );

        if (wishlistResult.length === 0) {
            return res.status(200).json({ productos: [] });
        }

        const id_wishlist = wishlistResult[0].id_wishlist;

        const [productos] = await sequelize.query(`
            SELECT
                p.id_producto,
                p.nombre,
                p.precio,
                p.stock,
                p.condicion,
                p.es_edicion_limitada,
                c.nombre            AS categoria,
                c.tipo_coleccionable,
                pi.url_imagen,
                wd.agregado_en
            FROM wishlists_detalle wd
            JOIN productos         p  ON wd.id_producto  = p.id_producto
            JOIN categorias        c  ON p.id_categoria  = c.id_categoria
            LEFT JOIN producto_imagenes pi
                ON pi.id_producto = p.id_producto AND pi.es_principal = true
            WHERE wd.id_wishlist = ?
            ORDER BY wd.agregado_en DESC
        `, { replacements: [id_wishlist] });

        res.status(200).json({ productos });

    } catch (error) {
        console.error("Error al obtener wishlist:", error);
        res.status(500).json({ message: "Error al obtener la wishlist" });
    }
};


const eliminarDeWishlist = async (req, res) => {
    const { id } = req.user;
    const { id_producto } = req.params;

    try {
        const [clienteResult] = await sequelize.query(
            "SELECT id_cliente FROM clientes WHERE id_cuenta = ?",
            { replacements: [id] }
        );

        if (clienteResult.length === 0) {
            return res.status(404).json({ message: "Perfil de cliente no encontrado" });
        }

        const id_cliente = clienteResult[0].id_cliente;

        const [wishlistResult] = await sequelize.query(
            "SELECT id_wishlist FROM wishlists WHERE id_cliente = ? LIMIT 1",
            { replacements: [id_cliente] }
        );

        if (wishlistResult.length === 0) {
            return res.status(404).json({ message: "Wishlist no encontrada" });
        }

        await sequelize.query(
            "DELETE FROM wishlists_detalle WHERE id_wishlist = ? AND id_producto = ?",
            { replacements: [wishlistResult[0].id_wishlist, id_producto] }
        );

        res.status(200).json({ message: "Producto eliminado de la wishlist" });

    } catch (error) {
        console.error("Error al eliminar de wishlist:", error);
        res.status(500).json({ message: "Error al eliminar de la wishlist" });
    }
};


const obtenerCarrito = async (req, res) => {
    const { id } = req.user;

    try {
        const [clienteResult] = await sequelize.query(
            "SELECT id_cliente FROM clientes WHERE id_cuenta = ?",
            { replacements: [id] }
        );
        if (clienteResult.length === 0) {
            return res.status(200).json({ productos: [], total: 0 });
        }

        const id_cliente = clienteResult[0].id_cliente;

        const [carritoResult] = await sequelize.query(
            "SELECT id_carrito FROM carritos WHERE id_cliente = ?",
            { replacements: [id_cliente] }
        );
        if (carritoResult.length === 0) {
            return res.status(200).json({ productos: [], total: 0 });
        }

        const id_carrito = carritoResult[0].id_carrito;

        // Eliminar automáticamente items sin stock
        await sequelize.query(
            `DELETE FROM carritos_detalle
             WHERE id_carrito = ?
               AND id_producto IN (SELECT id_producto FROM productos WHERE stock = 0)`,
            { replacements: [id_carrito] }
        );

        const [productos] = await sequelize.query(`
            SELECT
                p.id_producto,
                p.nombre,
                p.precio,
                p.stock,
                p.condicion,
                p.es_edicion_limitada,
                c.nombre            AS categoria,
                c.tipo_coleccionable,
                pi.url_imagen,
                cd.cantidad,
                cd.agregado_en
            FROM carritos_detalle cd
            JOIN productos         p  ON cd.id_producto  = p.id_producto
            JOIN categorias        c  ON p.id_categoria  = c.id_categoria
            LEFT JOIN producto_imagenes pi
                ON pi.id_producto = p.id_producto AND pi.es_principal = true
            WHERE cd.id_carrito = ?
            ORDER BY cd.agregado_en DESC
        `, { replacements: [id_carrito] });

        res.status(200).json({ productos });

    } catch (error) {
        console.error("Error al obtener el carrito:", error);
        res.status(500).json({ message: "Error al obtener el carrito" });
    }
};


const eliminarDelCarrito = async (req, res) => {
    const { id } = req.user;
    const { id_producto } = req.params;

    try {
        const [clienteResult] = await sequelize.query(
            "SELECT id_cliente FROM clientes WHERE id_cuenta = ?",
            { replacements: [id] }
        );
        if (clienteResult.length === 0) {
            return res.status(404).json({ message: "Perfil de cliente no encontrado" });
        }

        const [carritoResult] = await sequelize.query(
            "SELECT id_carrito FROM carritos WHERE id_cliente = ?",
            { replacements: [clienteResult[0].id_cliente] }
        );
        if (carritoResult.length === 0) {
            return res.status(404).json({ message: "Carrito no encontrado" });
        }

        await sequelize.query(
            "DELETE FROM carritos_detalle WHERE id_carrito = ? AND id_producto = ?",
            { replacements: [carritoResult[0].id_carrito, id_producto] }
        );

        res.status(200).json({ message: "Artículo eliminado del carrito" });

    } catch (error) {
        console.error("Error al eliminar del carrito:", error);
        res.status(500).json({ message: "Error al eliminar del carrito" });
    }
};


export { obtenerProductos, obtenerProductoPorID, agregarAWishlist, agregarAlCarrito, obtenerCarrito, eliminarDelCarrito, obtenerWishlist, eliminarDeWishlist };
