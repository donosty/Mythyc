import express from "express";
import { obtenerProductos, obtenerProductoPorID, agregarAWishlist, agregarAlCarrito, obtenerCarrito, eliminarDelCarrito, obtenerWishlist, eliminarDeWishlist } from "../controllers/productos_controller.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/productos",             authMiddleware, obtenerProductos);
router.get("/articulos/:id",         authMiddleware, obtenerProductoPorID);
router.post("/wishlist",      authMiddleware, agregarAWishlist);
router.post("/carrito",              authMiddleware, agregarAlCarrito);
router.get("/wishlist",                 authMiddleware, obtenerWishlist);
router.delete("/wishlist/:id_producto", authMiddleware, eliminarDeWishlist);
router.get("/carrito",                  authMiddleware, obtenerCarrito);
router.delete("/carrito/:id_producto",  authMiddleware, eliminarDelCarrito);

export default router;
