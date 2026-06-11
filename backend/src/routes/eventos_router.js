import express from "express";

import { obtenerEventosYColecciones, 
        obtenerEventoPorID, 
        agregarFavoritos, 
        obtenerFavoritos,
        obtenerImagenesCarousel,
        eliminarFavorito
    } from "../controllers/eventos_controller.js";

import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/eventos", authMiddleware, obtenerEventosYColecciones);
router.get("/eventos/:id", authMiddleware, obtenerEventoPorID);
router.post("/favoritos", authMiddleware, agregarFavoritos);
router.get("/favoritos", authMiddleware, obtenerFavoritos);
router.delete("/favoritos/:id_evento", authMiddleware, eliminarFavorito)
router.get("/principal", authMiddleware, obtenerImagenesCarousel)

export default router;