import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Alerta from '../components/Alerta.jsx';
import Footer from '../components/Footer.jsx';

function Login() {

    const navigate = useNavigate();
    const [correo, setCorreo]     = useState('');
    const [password, setPassword] = useState('');
    const [alerta, setAlerta]     = useState({});

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!correo || !password) {
            setAlerta({ message: 'Por favor completa todos los campos', type: 'error' });
            return;
        }

        try {
            const response = await axios.post(
                'http://localhost:4000/api/login',
                { correo, password },
                { withCredentials: true }
            );

            setAlerta({ message: response.data.message, type: 'exito' });

            setTimeout(() => navigate('/api/info-usuario'), 2000);

        } catch (error) {
            const msg = error.response?.data?.message ?? 'Error al conectar con el servidor.';
            setAlerta({ message: msg, type: 'error' });
        }
    };

    return (
        <>
            <header className="bg-sky-500 py-4 shadow-md">
                <nav className="flex justify-around items-center">
                    <p className="text-3xl font-bold text-white">Mythic</p>
                    <Link
                        className="text-xl text-white hover:text-gray-300 transition-colors duration-300 font-semibold"
                        to="/api/registro"
                    >
                        Registrarse
                    </Link>
                </nav>
            </header>

            <div className="text-center my-8">
                <h3 className="text-2xl">
                    Ingresa a tu cuenta{' '}
                    <span className="font-bold text-3xl text-sky-500">Mythic</span>
                </h3>
            </div>

            <div className="flex justify-center">
                <div className="w-full max-w-md px-6">
                    <form className="flex flex-col space-y-6" onSubmit={handleSubmit}>

                        <div>
                            <label htmlFor="correo_sesion" className="block mb-1">
                                Correo electrónico
                            </label>
                            <input
                                id="correo_sesion"
                                type="email"
                                placeholder="ejemplo@gmail.com"
                                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-sky-300"
                                value={correo}
                                onChange={(e) => setCorreo(e.target.value)}
                            />
                        </div>

                        <div>
                            <label htmlFor="password_sesion" className="block mb-1">
                                Contraseña
                            </label>
                            <input
                                id="password_sesion"
                                type="password"
                                placeholder="Tu contraseña"
                                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-sky-300"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <button
                            type="submit"
                            className="bg-sky-400 text-xl hover:bg-sky-500 transition-colors duration-300 text-white py-2 rounded cursor-pointer"
                        >
                            Ingresar
                        </button>

                        <p className="text-center text-lg">
                            ¿Sin cuenta? Da click en{' '}
                            <span className="font-bold">"Registrarse"</span>
                        </p>

                        <Link
                            to="/api/olvide-password"
                            className="text-right text-black hover:text-sky-600 transition-colors duration-300"
                        >
                            — Olvidé mi contraseña —
                        </Link>

                        <Alerta message={alerta.message} type={alerta.type} />

                    </form>
                </div>
            </div>

            <Footer />
        </>
    );
}

export default Login;
