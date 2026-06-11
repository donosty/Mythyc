import express from "express";

import { 

    login, 
    registro, 
    infoUsuario, 
    actualizarUsuario, 
    cerrarSesion, 
    olvidePassword,
    restablecerPassword 

} from "../controllers/usuario_controller.js";

import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

//USUARIO

router.post("/login", login)
router.post("/registro", registro)

router.get("/info-usuario", authMiddleware, infoUsuario)
router.put("/actualizar-usuario", authMiddleware, actualizarUsuario)
router.post("/logout", cerrarSesion)
router.post("/olvide-password", olvidePassword)
router.post("/nueva-contrasena/:token", restablecerPassword)


export default router;