import React, { useEffect, useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import Alerta from '../components/Alerta';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const CONDICION_COLOR = {
    nuevo:      'bg-emerald-500',
    usado:      'bg-amber-500',
    restaurado: 'bg-violet-500',
};

const Favoritos = () => {

    const { credentials, cargando: cargandoAuth } = useContext(AuthContext);
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando]   = useState(true);
    const [alerta, setAlerta]       = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        if (!credentials) return;

        const fetchWishlist = async () => {
            try {
                const { data } = await axios.get('http://localhost:4000/api/wishlist', {
                    withCredentials: true,
                });
                setProductos(data.productos);
            } catch (error) {
                console.error('Error al obtener la wishlist:', error);
                mostrarAlerta('No se pudo cargar la wishlist', 'error');
            } finally {
                setCargando(false);
            }
        };

        fetchWishlist();
    }, [credentials]);

    const mostrarAlerta = (message, type) => {
        setAlerta({ message, type });
        setTimeout(() => setAlerta({}), 3000);
    };

    const agregarAlCarrito = async (id_producto) => {
        try {
            await axios.post(
                'http://localhost:4000/api/carrito',
                { productoID: id_producto },
                { withCredentials: true }
            );
            mostrarAlerta('Artículo agregado al carrito', 'exito');
            setTimeout(() => navigate('/api/carrito'), 1500);
        } catch (error) {
            mostrarAlerta(error.response?.data?.message ?? 'Error al agregar al carrito', 'error');
        }
    };

    const eliminarDeWishlist = async (id_producto) => {
        try {
            await axios.delete(`http://localhost:4000/api/wishlist/${id_producto}`, {
                withCredentials: true,
            });
            setProductos(prev => prev.filter(p => p.id_producto !== id_producto));
            mostrarAlerta('Producto eliminado de la wishlist', 'exito');
        } catch (error) {
            console.error('Error al eliminar de wishlist:', error);
            mostrarAlerta(error.response?.data?.message ?? 'Error al eliminar', 'error');
        }
    };

    if (cargandoAuth || cargando) {
        return (
            <>
                <Header />
                <p className="text-center mt-14 text-2xl">Cargando wishlist...</p>
            </>
        );
    }

    if (!credentials) {
        return (
            <>
                <Header />
                <p className="text-center mt-14 text-2xl">Debes iniciar sesión para ver tu wishlist</p>
            </>
        );
    }

    return (
        <>
            <Header />

            <div className="p-6 mt-8">

                <h1 className="text-4xl font-bold text-center">
                    Mi <span className="text-sky-500">Wishlist</span>
                </h1>

                {alerta.message && (
                    <div className="max-w-md mx-auto mt-4">
                        <Alerta message={alerta.message} type={alerta.type} />
                    </div>
                )}

                {productos.length === 0 ? (
                    <div className="flex flex-col items-center mt-24 gap-4">
                        <p className="text-6xl text-gray-300">♡</p>
                        <p className="text-gray-500 text-xl">Tu wishlist está vacía</p>
                        <Link
                            to="/api/eventos"
                            className="mt-2 px-6 py-2 rounded-xl border-2 border-sky-500 text-sky-500 hover:bg-sky-500 hover:text-white transition-colors duration-300 font-semibold"
                        >
                            Explorar artículos
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-4 gap-14 mt-14">
                        {productos.map((producto) => {
                            const precio    = Number(producto.precio).toLocaleString('es-MX', {
                                style: 'currency', currency: 'MXN',
                            });
                            const sinStock  = producto.stock === 0;
                            const condColor = CONDICION_COLOR[producto.condicion] ?? 'bg-gray-400';

                            return (
                                <div key={producto.id_producto} className="bg-sky-900 p-6 rounded shadow-xl text-white">

                                    <div className="flex items-center justify-center h-48 bg-white rounded mb-4">
                                        {producto.url_imagen ? (
                                            <img
                                                src={producto.url_imagen}
                                                alt={producto.nombre}
                                                className="h-full w-full object-cover object-center"
                                            />
                                        ) : (
                                            <span className="text-gray-300 text-4xl">&#9679;</span>
                                        )}
                                    </div>

                                    <h2 className="font-bold text-lg leading-snug mb-2">{producto.nombre}</h2>

                                    <div className="flex flex-wrap gap-1 mb-2">
                                        <span className={`${condColor} text-white text-xs font-semibold px-2 py-0.5 rounded-full capitalize`}>
                                            {producto.condicion}
                                        </span>
                                        {producto.es_edicion_limitada && (
                                            <span className="bg-yellow-400 text-gray-900 text-xs font-bold px-2 py-0.5 rounded-full">
                                                Ed. Limitada
                                            </span>
                                        )}
                                    </div>

                                    <p className="text-sky-200 text-sm mb-1">{producto.categoria}</p>

                                    <p className="text-xl font-extrabold mt-2">{precio}</p>

                                    <p className={`text-sm font-semibold mt-1 mb-4 ${sinStock ? 'text-red-300' : 'text-emerald-300'}`}>
                                        {sinStock ? 'Sin stock' : `${producto.stock} disponible${producto.stock !== 1 ? 's' : ''}`}
                                    </p>

                                    <Link
                                        to={`/api/articulos/${producto.id_producto}`}
                                        className="block text-center text-black bg-white font-bold border-2 border-white p-1 rounded-xl hover:bg-transparent hover:text-white transition-colors duration-300 mb-2"
                                    >
                                        Ver artículo
                                    </Link>

                                    <button
                                        onClick={() => agregarAlCarrito(producto.id_producto)}
                                        disabled={sinStock}
                                        className={`block w-full font-bold p-1 rounded-xl border-2 transition-colors duration-300 mb-2
                                            ${sinStock
                                                ? 'bg-gray-600 text-gray-400 border-gray-600 cursor-not-allowed'
                                                : 'bg-sky-500 text-white border-sky-500 hover:bg-transparent hover:text-sky-300'
                                            }`}
                                    >
                                        {sinStock ? 'Sin stock' : 'Agregar al carrito'}
                                    </button>

                                    <button
                                        onClick={() => eliminarDeWishlist(producto.id_producto)}
                                        className="block w-full text-white bg-red-500 font-bold p-1 rounded-xl border-2 border-red-500 hover:bg-transparent hover:text-red-400 transition-colors duration-300"
                                    >
                                        Quitar de wishlist
                                    </button>

                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </>
    );
};

export default Favoritos;
