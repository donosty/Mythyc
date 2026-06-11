import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import Alerta from '../components/Alerta';

const CONDICION_LABEL = {
    nuevo:      { text: 'Nuevo',      color: 'bg-emerald-500' },
    usado:      { text: 'Usado',      color: 'bg-amber-500'   },
    restaurado: { text: 'Restaurado', color: 'bg-violet-500'  },
};

const EDITORIAL_LABEL = {
    marvel:        'Marvel',
    dc:            'DC',
    dark_horse:    'Dark Horse',
    image:         'Image',
    independiente: 'Independiente',
    otro:          'Otro',
};

const InfoArticulo = () => {

    const { id } = useParams();
    const [producto, setProducto] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [alerta, setAlerta] = useState({});

    useEffect(() => {
        const fetchProducto = async () => {
            try {
                const { data } = await axios.get(
                    `http://localhost:4000/api/articulos/${id}`,
                    { withCredentials: true }
                );
                setProducto(data.producto);
            } catch (error) {
                console.error('Error al obtener el producto:', error);
            } finally {
                setCargando(false);
            }
        };
        fetchProducto();
    }, [id]);

    const mostrarAlerta = (message, type) => {
        setAlerta({ message, type });
        setTimeout(() => setAlerta({}), 3500);
    };

    const agregarAWishlist = async () => {
        try {
            const { data } = await axios.post(
                'http://localhost:4000/api/wishlist',
                { productoID: id },
                { withCredentials: true }
            );
            mostrarAlerta(data.message, 'exito');
        } catch (error) {
            mostrarAlerta(error.response?.data?.message ?? 'Error al agregar a wishlist', 'error');
        }
    };

    const agregarAlCarrito = async () => {
        try {
            const { data } = await axios.post(
                'http://localhost:4000/api/carrito',
                { productoID: id },
                { withCredentials: true }
            );
            mostrarAlerta(data.message, 'exito');
        } catch (error) {
            mostrarAlerta(error.response?.data?.message ?? 'Error al agregar al carrito', 'error');
        }
    };

    if (cargando) {
        return (
            <>
                <Header />
                <p className="text-center mt-14 text-2xl">Cargando artículo...</p>
            </>
        );
    }

    if (!producto) {
        return (
            <>
                <Header />
                <p className="text-center mt-14 text-2xl">Artículo no encontrado</p>
            </>
        );
    }

    const sinStock   = producto.stock === 0;
    const imagenPpal = producto.imagenes?.find(i => i.es_principal)?.url_imagen
                    ?? producto.imagenes?.[0]?.url_imagen
                    ?? null;
    const condicion  = CONDICION_LABEL[producto.condicion] ?? { text: producto.condicion, color: 'bg-gray-400' };

    const precioFormateado = Number(producto.precio).toLocaleString('es-MX', {
        style: 'currency',
        currency: 'MXN',
    });

    const fechaLanzamiento = producto.fecha_lanzamiento
        ? new Date(producto.fecha_lanzamiento).toLocaleDateString('es-ES', {
              year: 'numeric', month: 'long', day: 'numeric',
          })
        : null;

    return (
        <div className="bg-gray-100 min-h-screen pb-16">

            <Header />

            <div className="mt-10 px-4">
                <p className="text-4xl font-bold text-center">
                    DETALLE DEL <span className="text-sky-500">ARTÍCULO</span>
                </p>
            </div>

            <main className="flex justify-center mt-10 px-4">
                <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl border-x-4 border-sky-300 overflow-hidden">

                    {/* ── Cabecera ── */}
                    <div className="bg-sky-500 px-8 pt-8 pb-6 text-center">
                        <h2 className="text-3xl font-bold text-white leading-tight">
                            {producto.nombre}
                        </h2>
                        <div className="flex flex-wrap justify-center gap-2 mt-4">
                            <span className="bg-white text-sky-600 text-sm font-semibold px-3 py-1 rounded-full">
                                {producto.tipo_coleccionable?.replace(/_/g, ' ').toUpperCase()}
                            </span>
                            <span className={`${condicion.color} text-white text-sm font-semibold px-3 py-1 rounded-full`}>
                                {condicion.text}
                            </span>
                            {producto.es_edicion_limitada && (
                                <span className="bg-yellow-400 text-gray-900 text-sm font-bold px-3 py-1 rounded-full">
                                    ★ EDICIÓN LIMITADA
                                    {producto.tiraje_total ? ` — ${producto.tiraje_total} uds.` : ''}
                                </span>
                            )}
                            {producto.numero_serie && (
                                <span className="bg-white text-gray-600 text-sm px-3 py-1 rounded-full">
                                    #{producto.numero_serie}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* ── Imagen ── */}
                    <div className="flex justify-center bg-white py-6 px-8">
                        {imagenPpal ? (
                            <img
                                src={imagenPpal}
                                alt={producto.nombre}
                                className="max-h-80 object-contain rounded-xl border-2 border-sky-200 shadow"
                            />
                        ) : (
                            <div className="w-64 h-64 flex items-center justify-center bg-gray-100 rounded-xl border-2 border-gray-200">
                                <span className="text-gray-400 text-5xl">&#9679;</span>
                            </div>
                        )}
                    </div>

                    {/* ── Personajes ── */}
                    {producto.personajes?.length > 0 && (
                        <div className="px-8 py-4 border-t border-gray-200">
                            <p className="text-sky-500 font-semibold text-sm uppercase tracking-widest mb-3">
                                Personajes
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {producto.personajes.map((per, i) => (
                                    <div key={i} className="bg-sky-50 border border-sky-200 rounded-2xl px-4 py-2 text-sm">
                                        <p className="text-gray-900 font-bold">{per.nombre_heroe}</p>
                                        {per.nombre_real && (
                                            <p className="text-gray-500 text-xs">{per.nombre_real}</p>
                                        )}
                                        {per.universo && (
                                            <p className="text-sky-600 text-xs mt-1">
                                                {per.universo}
                                                {per.editorial ? ` · ${EDITORIAL_LABEL[per.editorial] ?? per.editorial}` : ''}
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* ── Especificaciones ── */}
                    <div className="px-8 py-4 border-t border-gray-200">
                        <p className="text-sky-500 font-semibold text-sm uppercase tracking-widest mb-3">
                            Especificaciones
                        </p>
                        <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                            {producto.fabricante && (
                                <>
                                    <span className="text-gray-500">Fabricante</span>
                                    <span className="text-gray-900 font-medium">
                                        {producto.fabricante}
                                        {producto.fabricante_web && (
                                            <a href={producto.fabricante_web} target="_blank" rel="noreferrer"
                                               className="ml-2 text-sky-500 text-xs hover:underline">
                                                sitio web
                                            </a>
                                        )}
                                    </span>
                                </>
                            )}
                            {producto.escala && (
                                <>
                                    <span className="text-gray-500">Escala</span>
                                    <span className="text-gray-900 font-medium">{producto.escala}</span>
                                </>
                            )}
                            {producto.altura_cm && (
                                <>
                                    <span className="text-gray-500">Altura</span>
                                    <span className="text-gray-900 font-medium">{producto.altura_cm} cm</span>
                                </>
                            )}
                            {producto.peso_g && (
                                <>
                                    <span className="text-gray-500">Peso</span>
                                    <span className="text-gray-900 font-medium">{producto.peso_g} g</span>
                                </>
                            )}
                            {fechaLanzamiento && (
                                <>
                                    <span className="text-gray-500">Lanzamiento</span>
                                    <span className="text-gray-900 font-medium">{fechaLanzamiento}</span>
                                </>
                            )}
                            <span className="text-gray-500">Categoría</span>
                            <span className="text-gray-900 font-medium">{producto.categoria}</span>
                        </div>
                    </div>

                    {/* ── Descripción ── */}
                    {producto.descripcion && (
                        <div className="px-8 py-4 border-t border-gray-200">
                            <p className="text-sky-500 font-semibold text-sm uppercase tracking-widest mb-2">
                                Descripción
                            </p>
                            <p className="text-gray-700 text-base leading-relaxed">{producto.descripcion}</p>
                        </div>
                    )}

                    {/* ── Precio, stock y acciones ── */}
                    <div className="px-8 py-6 border-t border-gray-200">

                        <div className="flex items-center justify-between mb-5">
                            <p className="text-4xl font-extrabold text-gray-900">{precioFormateado}</p>
                            <p className={`font-bold text-lg ${sinStock ? 'text-red-500' : 'text-emerald-600'}`}>
                                {sinStock
                                    ? 'Sin stock'
                                    : `${producto.stock} disponible${producto.stock !== 1 ? 's' : ''}`}
                            </p>
                        </div>

                        <div className="flex gap-4">
                            <button
                                onClick={agregarAWishlist}
                                className="flex-1 py-3 rounded-md font-bold text-lg border-2 transition-colors duration-300 bg-white text-sky-500 border-sky-500 hover:bg-sky-500 hover:text-white"
                            >
                                ♥ Wishlist
                            </button>
                            <button
                                onClick={agregarAlCarrito}
                                disabled={sinStock}
                                className={`flex-1 py-3 rounded-md font-bold text-lg border-2 transition-colors duration-300
                                    ${sinStock
                                        ? 'bg-gray-300 text-gray-500 border-gray-300 cursor-not-allowed'
                                        : 'bg-sky-500 text-white border-sky-500 hover:bg-sky-600'
                                    }`}
                            >
                                {sinStock ? 'Sin stock' : 'Agregar al carrito'}
                            </button>
                        </div>

                        {alerta.message && (
                            <div className="mt-4">
                                <Alerta message={alerta.message} type={alerta.type} />
                            </div>
                        )}

                    </div>

                </div>
            </main>

        </div>
    );
};

export default InfoArticulo;
