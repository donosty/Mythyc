import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: 'postgres',
        logging: false,
    }
);

const testConnection = async () => {

    let retries = 20;

    while (retries > 0) {
        try {
            await sequelize.authenticate();
            console.log('Conexión a la base de datos exitosa.');
            return;
        } catch (error) {
            console.error(`La BD no está lista aún, reintentando en 5s... (Intentos restantes: ${retries})`);
            retries -= 1;
            await new Promise(res => setTimeout(res, 5000));
        }
    }

    console.error('No se pudo conectar a la base de datos después de varios intentos.');
};

testConnection();

export default sequelize;
