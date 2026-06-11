import sequelize from "../config/db.js";


const obtenerEventosYColecciones = async (req, res) => {

    const { categoria, artista, fecha } = req.query;

    try {

        //Actualiza el estado de los eventos en la base de datos
        await sequelize.query(`
            
            UPDATE EVENTOS SET estado = CASE
                WHEN fecha_inicio IS NULL THEN 'pendiente'
                WHEN fecha_inicio < NOW() THEN 'finalizado'
                ELSE 'activo'
            END
        `)

        let query = `
            SELECT
                EVENTOS.id_evento, 
                EVENTOS.img AS imagen,
                EVENTOS.fecha_inicio AS fecha,
                ARTISTAS.nombre AS artista,
                CATEGORIAS.nombre AS categoria
            FROM 
                EVENTOS
            JOIN 
                ARTISTAS ON EVENTOS.id_artista = ARTISTAS.id_artista
            JOIN 
                CATEGORIAS ON EVENTOS.id_categoria = CATEGORIAS.id_categoria
        `

        const replacements = [];

        if (categoria) {

            query += " AND CATEGORIAS.nombre = ?";
            replacements.push(categoria);
        }

        if (artista) {

            query += " AND ARTISTAS.nombre = ?";
            replacements.push(artista);
        }

        if (fecha === "Mas Proximos") {
            query += " ORDER BY EVENTOS.fecha_inicio ASC";

        } else if (fecha === "Mas Lejanos") {
            query += " ORDER BY EVENTOS.fecha_inicio DESC";
        }

        const [eventos] = await sequelize.query(query, { replacements });

        // Consulta para obtener las categorías
        const [categorias] = await sequelize.query("SELECT DISTINCT nombre FROM CATEGORIAS");

        // Consulta para obtener los artistas
        const [artistas] = await sequelize.query("SELECT DISTINCT nombre FROM ARTISTAS");

        res.status(200).json({ eventos, categorias, artistas });

    } catch (error) {

        console.error("Error al obtener los datos:", error);
        res.status(500).json({ message: "Error al obtener los datos." });
    }
};

const obtenerEventoPorID = async (req, res) =>{

    const { id } = req.params;

    try {
        
        const [evento] = await sequelize.query(`
            
            SELECT
                EVENTOS.nombre,
                EVENTOS.descripcion,
                EVENTOS.fecha_inicio AS fecha,
                EVENTOS.ubicacion,
                EVENTOS.estado,
                EVENTOS.img,
                CATEGORIAS.nombre AS categoria,
                ARTISTAS.nombre AS artista
            FROM
                EVENTOS
            INNER JOIN
                CATEGORIAS ON EVENTOS.id_categoria = CATEGORIAS.id_categoria
            INNER JOIN
                ARTISTAS ON EVENTOS.id_artista = ARTISTAS.id_artista
            WHERE
                EVENTOS.id_evento = ?
            
        `,{replacements: [id]})

        if(evento.length === 0){
            return res.status(404).json({message: "Evento no encontrado"});
        }

        res.status(200).json({evento: evento[0]});

    } catch (error) {
        console.error("Error al obtener el evento:", error);
        res.status(500).json({ message: "Error al obtener el evento." });
        
    }
}

const agregarFavoritos = async (req, res) =>{

    const {id} = req.user;
    const {eventoID} = req.body;

    try {
        
        // Verifica si el evento ya está en favoritos
        const [favoritoExistente] = await sequelize.query(`

            SELECT * FROM FAVORITOS WHERE id_usuario = ? AND id_evento = ?`, 
            { replacements: [id, eventoID] });

        if (favoritoExistente.length > 0) {
            return res.status(400).json({ message: "El evento ya está en favoritos." });
        }

        // Agrega el evento a favoritos
        await sequelize.query(`

            INSERT INTO FAVORITOS (id_usuario, id_evento) VALUES (?, ?)`, 
            { replacements: [id, eventoID] });

        res.status(201).json({ message: "Evento agregado a favoritos." });


    } catch (error) {
        console.error("Error al agregar a favoritos:", error);
        res.status(500).json({ message: "Error al agregar a favoritos." });
        
    }
}

const eliminarFavorito = async (req, res) =>{

    const {id} = req.user
    const {id_evento} = req.params
    
    try {

        await sequelize.query(`
            
            DELETE FROM FAVORITOS WHERE id_usuario = ? AND id_evento = ?`, {
                replacements: [id, id_evento]
            })

        res.status(201).json({message: "Evento eliminado de favoritos"})
        
    } catch (error) {
        
        console.error("Error al eliminar favorito: ", error)
        res.status(500).json({message: "Error al eliminar de favoritos"})
    }
}

const obtenerFavoritos = async (req, res) =>{

    const {id} = req.user;

    try {

        const [favoritos] = await sequelize.query(`
            
            SELECT
                EVENTOS.id_evento,
                EVENTOS.img AS imagen,
                EVENTOS.fecha_inicio AS fecha,
                ARTISTAS.nombre AS artista,
                CATEGORIAS.nombre AS categoria
            FROM
                FAVORITOS
            INNER JOIN
                EVENTOS ON FAVORITOS.id_evento = EVENTOS.id_evento
            INNER JOIN
                ARTISTAS ON EVENTOS.id_artista = ARTISTAS.id_artista
            INNER JOIN
                CATEGORIAS ON EVENTOS.id_categoria = CATEGORIAS.id_categoria
            WHERE
                FAVORITOS.id_usuario = ?

        `, { replacements: [id] })

        
        

        res.status(200).json(favoritos);
        
    } catch (error) {
        
        console.error("Error al obtener favoritos:", error);
        res.status(500).json({ message: "Error al obtener favoritos." });
    }
}

const obtenerImagenesCarousel = async (req, res) => {

    try {
        const [imagenes] = await sequelize.query(`
            SELECT p.nombre, pi.url_imagen
            FROM producto_imagenes pi
            JOIN productos p ON pi.id_producto = p.id_producto
            WHERE pi.es_principal = true AND p.activo = true
            ORDER BY RANDOM()
        `);

        res.status(200).json(imagenes);

    } catch (error) {
        console.error("Error al obtener las imágenes del carousel:", error);
        res.status(500).json({ message: "Error al obtener las imágenes" });
    }
}



export { obtenerEventosYColecciones, obtenerEventoPorID, agregarFavoritos, eliminarFavorito, obtenerFavoritos, obtenerImagenesCarousel };