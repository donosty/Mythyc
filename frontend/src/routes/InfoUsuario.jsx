import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';

const InfoUsuario = () => {

    const [usuario, setUsuario] = useState(null);
    const [error, setError]     = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const obtenerUsuario = async () => {
            try {
                const { data } = await axios.get('http://localhost:4000/api/info-usuario', {
                    withCredentials: true,
                });
                setUsuario(data.user);
            } catch (err) {
                console.error('Error al obtener la información del usuario:', err);
                setError('No se pudo obtener la información del usuario.');
            }
        };
        obtenerUsuario();
    }, []);

    const cerrarSesion = async () => {
        try {
            await axios.post('http://localhost:4000/api/logout', {}, { withCredentials: true });
            setTimeout(() => navigate('/api/login'), 500);
        } catch (err) {
            console.error('Error al cerrar sesión:', err);
        }
    };

    if (error) {
        return (
            <>
                <Header />
                <p className="text-center mt-14 text-2xl text-red-500">{error}</p>
            </>
        );
    }

    if (!usuario) {
        return (
            <>
                <Header />
                <p className="text-center mt-14 text-2xl">Cargando perfil...</p>
            </>
        );
    }

    const { id_cuenta, nombre_usuario, correo, nombre, apellido, telefono } = usuario;

    // Iniciales para el avatar
    const iniciales = `${nombre?.[0] ?? ''}${apellido?.[0] ?? ''}`.toUpperCase() || '?';

    return (
        <>
            <Header />

            <div className="min-h-screen bg-gray-100 py-12 px-4">
                <div className="max-w-lg mx-auto">

                    {/* ── Avatar y saludo ── */}
                    <div className="flex flex-col items-center mb-8">
                        <div className="w-24 h-24 rounded-full bg-sky-500 flex items-center justify-center shadow-lg mb-4">
                            <span className="text-white text-4xl font-extrabold">{iniciales}</span>
                        </div>
                        <h1 className="text-4xl font-extrabold text-gray-900">
                            {nombre} {apellido}
                        </h1>
                        <p className="text-sky-500 font-semibold text-lg mt-1">@{nombre_usuario}</p>
                        <p className="text-gray-400 text-sm mt-1">ID de cuenta: #{id_cuenta}</p>
                    </div>

                    {/* ── Card de información ── */}
                    <div className="bg-white rounded-2xl shadow-xl border-x-4 border-sky-300 overflow-hidden mb-6">

                        <div className="bg-sky-500 px-6 py-3">
                            <p className="text-white font-bold text-sm uppercase tracking-widest">
                                Información de la cuenta
                            </p>
                        </div>

                        <div className="divide-y divide-gray-100">

                            <div className="flex justify-between items-center px-6 py-4">
                                <span className="text-gray-500 text-sm font-semibold uppercase tracking-wide">Nombre</span>
                                <span className="text-gray-900 font-bold">{nombre}</span>
                            </div>

                            <div className="flex justify-between items-center px-6 py-4">
                                <span className="text-gray-500 text-sm font-semibold uppercase tracking-wide">Apellido</span>
                                <span className="text-gray-900 font-bold">{apellido}</span>
                            </div>

                            <div className="flex justify-between items-center px-6 py-4">
                                <span className="text-gray-500 text-sm font-semibold uppercase tracking-wide">Usuario</span>
                                <span className="text-sky-500 font-bold">@{nombre_usuario}</span>
                            </div>

                            <div className="flex justify-between items-center px-6 py-4">
                                <span className="text-gray-500 text-sm font-semibold uppercase tracking-wide">Correo</span>
                                <span className="text-gray-900 font-bold">{correo}</span>
                            </div>

                            <div className="flex justify-between items-center px-6 py-4">
                                <span className="text-gray-500 text-sm font-semibold uppercase tracking-wide">Teléfono</span>
                                <span className="text-gray-900 font-bold">{telefono ?? '—'}</span>
                            </div>

                            <div className="flex justify-between items-center px-6 py-4">
                                <span className="text-gray-500 text-sm font-semibold uppercase tracking-wide">Contraseña</span>
                                <span className="text-gray-400 text-sm">No visible desde esta vista</span>
                            </div>

                        </div>
                    </div>

                    {/* ── Acciones ── */}
                    <div className="grid grid-cols-2 gap-3">

                        <Link
                            to="/api/favoritos"
                            className="flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-sky-500 text-sky-500 font-bold hover:bg-sky-500 hover:text-white transition-colors duration-300"
                        >
                            ♥ Wishlist
                        </Link>

                        <Link
                            to="/api/carrito"
                            className="flex items-center justify-center gap-2 py-3 rounded-xl bg-sky-500 text-white font-bold border-2 border-sky-500 hover:bg-sky-600 transition-colors duration-300"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6h11M10 21a1 1 0 100-2 1 1 0 000 2zm7 0a1 1 0 100-2 1 1 0 000 2z" />
                            </svg>
                            Mi carrito
                        </Link>

                        <Link
                            to="/api/actualizar-usuario"
                            className="flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-gray-400 text-gray-700 font-bold hover:bg-gray-200 transition-colors duration-300"
                        >
                            ✏ Modificar datos
                        </Link>

                        <button
                            onClick={cerrarSesion}
                            className="flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-red-500 text-red-500 font-bold hover:bg-red-500 hover:text-white transition-colors duration-300"
                        >
                            Cerrar sesión
                        </button>

                    </div>

                </div>
            </div>
        </>
    );
};

export default InfoUsuario;
