
import express from 'express';
import dotenv from 'dotenv';
import usuarioRouter from './routes/usuario_router.js';
import eventosRouter from './routes/eventos_router.js';
import productosRouter from './routes/productos_router.js';
import cors from 'cors';
import cookieParser from 'cookie-parser';


const app = express();

dotenv.config();

app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
}));

app.use(express.json());

app.use(cookieParser());

// Registrar el router de login
app.use('/api', usuarioRouter);


//Registrar el router de eventos
app.use('/api', eventosRouter);

//Registrar el router de productos/articulos
app.use('/api', productosRouter);



const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`El servidor está corriendo en el puerto ${port}`);
});