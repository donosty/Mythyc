import sequelize from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const login = async (req, res) => {

    const { correo, password } = req.body;

    try {
        const [results] = await sequelize.query(
            "SELECT id_cuenta, correo, contrasena FROM cuentas WHERE correo = ?",
            { replacements: [correo] }
        );

        if (results.length === 0) {
            return res.status(401).json({ message: "El usuario no existe" });
        }

        const cuenta = results[0];

        const passwordCorrecto = await bcrypt.compare(password, cuenta.contrasena);
        if (!passwordCorrecto) {
            return res.status(401).json({ message: "Contraseña incorrecta" });
        }

        await sequelize.query(
            "UPDATE cuentas SET ultimo_login = NOW() WHERE id_cuenta = ?",
            { replacements: [cuenta.id_cuenta] }
        );

        const token = jwt.sign(
            { id: cuenta.id_cuenta, correo: cuenta.correo },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: "Strict",
            maxAge: 24 * 60 * 60 * 1000,
        });

        res.status(200).json({ message: "Inicio de sesión exitoso" });

    } catch (error) {
        console.error("Error al iniciar sesión:", error);
        res.status(500).json({ message: "Error del servidor" });
    }
};


const registro = async (req, res) => {

    const { nombre_usuario, nombre, apellido, correo, password } = req.body;

    try {
        const [existing] = await sequelize.query(
            "SELECT id_cuenta FROM cuentas WHERE correo = ? OR nombre_usuario = ?",
            { replacements: [correo, nombre_usuario] }
        );

        if (existing.length > 0) {
            return res.status(400).json({ message: "El correo o nombre de usuario ya está registrado" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const [cuentaResult] = await sequelize.query(
            "INSERT INTO cuentas (nombre_usuario, correo, contrasena) VALUES (?, ?, ?) RETURNING id_cuenta",
            { replacements: [nombre_usuario, correo, hashedPassword] }
        );

        const id_cuenta = cuentaResult[0].id_cuenta;

        await sequelize.query(
            "INSERT INTO clientes (id_cuenta, nombre, apellido) VALUES (?, ?, ?)",
            { replacements: [id_cuenta, nombre, apellido] }
        );

        const token = jwt.sign(
            { id: id_cuenta, correo },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: "Strict",
            maxAge: 24 * 60 * 60 * 1000,
        });

        res.status(201).json({ message: "Usuario registrado exitosamente" });

    } catch (error) {
        console.error("Error al registrar el usuario:", error);
        res.status(500).json({ message: "Error en el servidor" });
    }
};


const infoUsuario = async (req, res) => {

    try {
        const { id } = req.user;

        const [result] = await sequelize.query(
            `SELECT c.id_cuenta, c.nombre_usuario, c.correo,
                    cl.nombre, cl.apellido, cl.telefono
             FROM cuentas c
             LEFT JOIN clientes cl ON cl.id_cuenta = c.id_cuenta
             WHERE c.id_cuenta = ?`,
            { replacements: [id] }
        );

        if (result.length === 0) {
            return res.status(404).json({ message: "Usuario no encontrado" });
        }

        res.status(200).json({ message: "Información del usuario obtenida exitosamente", user: result[0] });

    } catch (error) {
        console.error("Error al obtener la información del usuario:", error);
        res.status(500).json({ message: "Error en el servidor" });
    }
};


const actualizarUsuario = async (req, res) => {
    try {
        const { id } = req.user;
        const { nombre_usuario, nombre, apellido, correo, currentPassword } = req.body;

        const [cuentaResult] = await sequelize.query(
            "SELECT contrasena FROM cuentas WHERE id_cuenta = ?",
            { replacements: [id] }
        );

        if (cuentaResult.length === 0) {
            return res.status(404).json({ message: "Usuario no encontrado." });
        }

        const passwordCorrecto = await bcrypt.compare(currentPassword, cuentaResult[0].contrasena);
        if (!passwordCorrecto) {
            return res.status(401).json({ message: "La contraseña actual es incorrecta." });
        }

        if (correo || nombre_usuario) {
            const [conflicto] = await sequelize.query(
                "SELECT id_cuenta FROM cuentas WHERE (correo = ? OR nombre_usuario = ?) AND id_cuenta != ?",
                { replacements: [correo ?? '', nombre_usuario ?? '', id] }
            );
            if (conflicto.length > 0) {
                return res.status(400).json({ message: "El correo o nombre de usuario ya está en uso." });
            }
        }

        const cuentaUpdates = [];
        const cuentaReplacements = [];
        if (nombre_usuario) { cuentaUpdates.push("nombre_usuario = ?"); cuentaReplacements.push(nombre_usuario); }
        if (correo)         { cuentaUpdates.push("correo = ?");         cuentaReplacements.push(correo); }
        if (cuentaUpdates.length > 0) {
            cuentaReplacements.push(id);
            await sequelize.query(
                `UPDATE cuentas SET ${cuentaUpdates.join(", ")} WHERE id_cuenta = ?`,
                { replacements: cuentaReplacements }
            );
        }

        const clienteUpdates = [];
        const clienteReplacements = [];
        if (nombre)   { clienteUpdates.push("nombre = ?");   clienteReplacements.push(nombre); }
        if (apellido) { clienteUpdates.push("apellido = ?"); clienteReplacements.push(apellido); }
        if (clienteUpdates.length > 0) {
            clienteReplacements.push(id);
            await sequelize.query(
                `UPDATE clientes SET ${clienteUpdates.join(", ")} WHERE id_cuenta = ?`,
                { replacements: clienteReplacements }
            );
        }

        res.status(200).json({ message: "Datos actualizados correctamente." });

    } catch (error) {
        console.error("Error al actualizar los datos del usuario:", error);
        res.status(500).json({ message: "Error en el servidor." });
    }
};


const cerrarSesion = (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: "Strict",
    });
    res.status(200).json({ message: "Cierre de sesión exitoso" });
};


const olvidePassword = async (req, res) => {
    res.status(501).json({ message: "Función de recuperación de contraseña no disponible aún." });
};

const restablecerPassword = async (req, res) => {
    res.status(501).json({ message: "Función de recuperación de contraseña no disponible aún." });
};


export {
    login,
    registro,
    infoUsuario,
    actualizarUsuario,
    cerrarSesion,
    olvidePassword,
    restablecerPassword,
};
