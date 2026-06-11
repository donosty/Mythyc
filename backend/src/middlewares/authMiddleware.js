import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
    // 1. Intenta obtener el token desde la cookie
    let token = req.cookies?.token;

    // 2. Si no hay cookie, intenta desde Authorization header
    if (!token && req.headers.authorization) {
        const authHeader = req.headers.authorization;
        if (authHeader.startsWith("Bearer ")) {
            token = authHeader.slice(7); // Quita el "Bearer "
        }
    }

    // 3. Si aún no hay token, deniega el acceso
    if (!token) {
        return res.status(401).json({ message: "Acceso a vista denegado. No se proporcionó un token." });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // Aquí guardas los datos del usuario (como id, correo)
        next();
    } catch (error) {
        return res.status(401).json({ message: "Token inválido o expirado." });
    }
};

export default authMiddleware;
