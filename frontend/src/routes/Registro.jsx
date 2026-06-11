import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Alerta from '../components/Alerta.jsx';
import Footer from '../components/Footer.jsx';

function Registro() {

    const navigate = useNavigate();
    const [nombre_usuario, setNombreUsuario] = useState('');
    const [nombre, setNombre]               = useState('');
    const [apellido, setApellido]           = useState('');
    const [correo, setCorreo]               = useState('');
    const [password, setPassword]           = useState('');
    const [repetirPassword, setRepetirPassword] = useState('');
    const [alerta, setAlerta]               = useState({});

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!nombre_usuario || !nombre || !apellido || !correo || !password || !repetirPassword) {
            setAlerta({ message: 'Por favor completa todos los campos', type: 'error' });
            return;
        }

        if (nombre_usuario.length < 3) {
            setAlerta({ message: 'El nombre de usuario debe tener al menos 3 caracteres', type: 'error' });
            return;
        }

        if (nombre.length < 2) {
            setAlerta({ message: 'El nombre es muy corto', type: 'error' });
            return;
        }

        if (apellido.length < 2) {
            setAlerta({ message: 'El apellido es muy corto', type: 'error' });
            return;
        }

        if (!/\S+@\S+\.\S+/.test(correo)) {
            setAlerta({ message: 'Por favor ingresa un correo válido', type: 'error' });
            return;
        }

        if (password.length < 6) {
            setAlerta({ message: 'La contraseña debe tener al menos 6 caracteres', type: 'error' });
            return;
        }

        if (password !== repetirPassword) {
            setAlerta({ message: 'Las contraseñas no coinciden', type: 'error' });
            return;
        }

        try {
            const response = await axios.post(
                'http://localhost:4000/api/registro',
                { nombre_usuario, nombre, apellido, correo, password },
                { withCredentials: true }
            );

            setAlerta({ message: response.data.message, type: 'exito' });

            setTimeout(() => navigate('/api/login'), 2000);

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
                        to="/api/login"
                    >
                        Iniciar Sesión
                    </Link>
                </nav>
            </header>

            <div className="text-center my-8">
                <h3 className="text-2xl">
                    Crea tu cuenta en{' '}
                    <span className="font-bold text-3xl text-sky-500">Mythic</span>
                </h3>
            </div>

            <div className="flex justify-center">
                <div className="w-full max-w-md px-6">
                    <form className="flex flex-col space-y-6" onSubmit={handleSubmit}>

                        <div>
                            <label className="block mb-1">Nombre de usuario</label>
                            <input
                                type="text"
                                placeholder="spiderfan99"
                                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-sky-300"
                                value={nombre_usuario}
                                onChange={(e) => setNombreUsuario(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block mb-1">Nombre</label>
                            <input
                                type="text"
                                placeholder="Peter"
                                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-sky-300"
                                value={nombre}
                                onChange={(e) => setNombre(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block mb-1">Apellido</label>
                            <input
                                type="text"
                                placeholder="Parker"
                                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-sky-300"
                                value={apellido}
                                onChange={(e) => setApellido(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block mb-1">Correo electrónico</label>
                            <input
                                type="email"
                                placeholder="ejemplo@gmail.com"
                                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-sky-300"
                                value={correo}
                                onChange={(e) => setCorreo(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block mb-1">Contraseña</label>
                            <input
                                type="password"
                                placeholder="Mínimo 6 caracteres"
                                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-sky-300"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block mb-1">Repetir contraseña</label>
                            <input
                                type="password"
                                placeholder="Repite tu contraseña"
                                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-sky-300"
                                value={repetirPassword}
                                onChange={(e) => setRepetirPassword(e.target.value)}
                            />
                        </div>

                        <button
                            type="submit"
                            className="bg-sky-400 text-xl hover:bg-sky-500 transition-colors duration-300 text-white py-2 rounded cursor-pointer"
                        >
                            Registrarse
                        </button>

                        <p className="text-center text-lg">
                            ¿Ya tienes cuenta? Da click en{' '}
                            <span className="font-bold">"Iniciar Sesión"</span>
                        </p>

                        <Alerta message={alerta.message} type={alerta.type} />

                    </form>
                </div>
            </div>

            <Footer fixed={false} />
        </>
    );
}

export default Registro;
