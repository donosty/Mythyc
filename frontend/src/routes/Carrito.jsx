import React, { useEffect, useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import Alerta from '../components/Alerta';
import { AuthContext } from '../context/AuthContext';

const CONDICION_COLOR = {
    nuevo:      'bg-emerald-500',
    usado:      'bg-amber-500',
    restaurado: 'bg-violet-500',
};

const Carrito = () => {

    const { credentials, cargando: cargandoAuth } = useContext(AuthContext);
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando]   = useState(true);
    const [alerta, setAlerta]       = useState({});

    useEffect(() => {
        if (!credentials) return;
        fetchCarrito();
    }, [credentials]);

    const fetchCarrito = async () => {
        try {
            const { data } = await axios.get('http://localhost:4000/api/carrito', {
                withCredentials: true,
            });
            setProductos(data.productos);
        } catch (error) {
            console.error('Error al obtener el carrito:', error);
            mostrarAlerta('No se pudo cargar el carrito', 'error');
        } finally {
            setCargando(false);
        }
    };

    const mostrarAlerta = (message, type) => {
        setAlerta({ message, type });
        setTimeout(() => setAlerta({}), 3000);
    };

    const eliminarDelCarrito = async (id_producto) => {
        try {
            await axios.delete(`http://localhost:4000/api/carrito/${id_producto}`, {
                withCredentials: true,
            });
            setProductos(prev => prev.filter(p => p.id_producto !== id_producto));
            mostrarAlerta('Artículo eliminado del carrito', 'exito');
        } catch (error) {
            mostrarAlerta(error.response?.data?.message ?? 'Error al eliminar', 'error');
        }
    };

    if (cargandoAuth || cargando) {
        return (
            <>
                <Header />
                <p className="text-center mt-14 text-2xl">Cargando carrito...</p>
            </>
        );
    }

    if (!credentials) {
        return (
            <>
                <Header />
                <p className="text-center mt-14 text-2xl">Debes iniciar sesión para ver tu carrito</p>
            </>
        );
    }

    const total = productos.reduce(
        (sum, p) => sum + Number(p.precio) * p.cantidad, 0
    );

    const totalFormateado = total.toLocaleString('es-MX', {
        style: 'currency', currency: 'MXN',
    });

    return (
        <>
            <Header />

            <div className="p-6 mt-8 max-w-5xl mx-auto">

                <h1 className="text-4xl font-bold text-center mb-2">
                    Mi <span className="text-sky-500">Carrito</span>
                </h1>

                {alerta.message && (
                    <div className="max-w-md mx-auto mt-4 mb-2">
                        <Alerta message={alerta.message} type={alerta.type} />
                    </div>
                )}

                {productos.length === 0 ? (
                    <div className="flex flex-col items-center mt-24 gap-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6h11M10 21a1 1 0 100-2 1 1 0 000 2zm7 0a1 1 0 100-2 1 1 0 000 2z" />
                        </svg>
                        <p className="text-gray-500 text-xl">Tu carrito está vacío</p>
                        <Link
                            to="/api/eventos"
                            className="mt-2 px-6 py-2 rounded-xl border-2 border-sky-500 text-sky-500 hover:bg-sky-500 hover:text-white transition-colors duration-300 font-semibold"
                        >
                            Explorar catálogo
                        </Link>
                    </div>
                ) : (
                    <div className="mt-10 flex flex-col gap-6">

                        {/* ── Items ── */}
                        {productos.map((producto) => {
                            const precioUnit = Number(producto.precio).toLocaleString('es-MX', {
                                style: 'currency', currency: 'MXN',
                            });
                            const subtotal = (Number(producto.precio) * producto.cantidad).toLocaleString('es-MX', {
                                style: 'currency', currency: 'MXN',
                            });
                            const condColor = CONDICION_COLOR[producto.condicion] ?? 'bg-gray-400';

                            return (
                                <div key={producto.id_producto} className="bg-sky-800 rounded-xl shadow-xl text-white flex gap-4 p-4">

                                    {/* Imagen */}
                                    <div className="w-32 h-32 flex-shrink-0 bg-white rounded-lg flex items-center justify-center">
                                        {producto.url_imagen ? (
                                            <img
                                                src={producto.url_imagen}
                                                alt={producto.nombre}
                                                className="h-full w-full object-cover object-center rounded-lg"
                                            />
                                        ) : (
                                            <span className="text-gray-300 text-3xl">&#9679;</span>
                                        )}
                                    </div>

                                    {/* Info */}
                                    <div className="flex flex-col justify-between flex-1">
                                        <div>
                                            <h2 className="font-bold text-xl leading-snug">{producto.nombre}</h2>
                                            <div className="flex flex-wrap gap-2 mt-1">
                                                <span className={`${condColor} text-white text-xs font-semibold px-2 py-0.5 rounded-full capitalize`}>
                                                    {producto.condicion}
                                                </span>
                                                <span className="bg-sky-600 text-white text-xs px-2 py-0.5 rounded-full">
                                                    {producto.tipo_coleccionable?.replace(/_/g, ' ')}
                                                </span>
                                                {producto.es_edicion_limitada && (
                                                    <span className="bg-yellow-400 text-gray-900 text-xs font-bold px-2 py-0.5 rounded-full">
                                                        Ed. Limitada
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-sky-200 text-sm mt-1">{producto.categoria}</p>
                                        </div>

                                        <div className="flex items-end justify-between mt-3">
                                            <div>
                                                <p className="text-sky-200 text-sm">
                                                    {precioUnit} × {producto.cantidad} {producto.cantidad === 1 ? 'unidad' : 'unidades'}
                                                </p>
                                                <p className="text-2xl font-extrabold">{subtotal}</p>
                                            </div>
                                            <button
                                                onClick={() => eliminarDelCarrito(producto.id_producto)}
                                                className="border-2 border-red-400 text-red-300 font-semibold px-4 py-1 rounded-xl hover:bg-red-500 hover:text-white hover:border-red-500 transition-colors duration-300 text-sm"
                                            >
                                                Eliminar
                                            </button>
                                        </div>
                                    </div>

                                </div>
                            );
                        })}

                        {/* ── Resumen ── */}
                        <div className="bg-white border-2 border-gray-200 rounded-xl shadow p-6 mt-2">
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="text-gray-500 text-sm">
                                        {productos.length} {productos.length === 1 ? 'artículo' : 'artículos'} en tu carrito
                                    </p>
                                    <p className="text-gray-900 text-3xl font-extrabold mt-1">
                                        Total: <span className="text-sky-500">{totalFormateado}</span>
                                    </p>
                                </div>
                                <Link
                                    to="/api/eventos"
                                    className="border-2 border-sky-500 text-sky-500 font-semibold px-6 py-2 rounded-xl hover:bg-sky-500 hover:text-white transition-colors duration-300"
                                >
                                    Seguir comprando
                                </Link>
                            </div>
                        </div>

                    </div>
                )}
            </div>
        </>
    );
};

export default Carrito;
