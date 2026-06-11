import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import Header from '../components/Header';

const CONDICION_COLOR = {
    nuevo:      'bg-emerald-500',
    usado:      'bg-amber-500',
    restaurado: 'bg-violet-500',
};

const EDITORIAL_LABEL = {
    marvel:        'Marvel',
    dc:            'DC',
    dark_horse:    'Dark Horse',
    image:         'Image',
    independiente: 'Independiente',
    otro:          'Otro',
};

const Catalogo = () => {

    const { credentials, cargando: cargandoAuth } = useContext(AuthContext);

    const [productos,   setProductos]   = useState([]);
    const [categorias,  setCategorias]  = useState([]);
    const [fabricantes, setFabricantes] = useState([]);
    const [universos,   setUniversos]   = useState([]);

    const [filtroCategoria,  setFiltroCategoria]  = useState('');
    const [filtroFabricante, setFiltroFabricante] = useState('');
    const [filtroCondicion,  setFiltroCondicion]  = useState('');
    const [filtroUniverso,   setFiltroUniverso]   = useState('');
    const [orden,            setOrden]            = useState('');

    useEffect(() => {
        if (!credentials) return;

        const fetchProductos = async () => {
            try {
                const { data } = await axios.get('http://localhost:4000/api/productos', {
                    withCredentials: true,
                    params: {
                        categoria:  filtroCategoria  || undefined,
                        fabricante: filtroFabricante || undefined,
                        condicion:  filtroCondicion  || undefined,
                        universo:   filtroUniverso   || undefined,
                        orden:      orden            || undefined,
                    },
                });
                setProductos(data.productos);
                setCategorias(data.categorias);
                setFabricantes(data.fabricantes);
                setUniversos(data.universos);
            } catch (error) {
                console.error('Error al obtener los productos:', error);
            }
        };

        fetchProductos();
    }, [credentials, filtroCategoria, filtroFabricante, filtroCondicion, filtroUniverso, orden]);

    const limpiarFiltros = () => {
        setFiltroCategoria('');
        setFiltroFabricante('');
        setFiltroCondicion('');
        setFiltroUniverso('');
        setOrden('');
    };

    const hayFiltros = filtroCategoria || filtroFabricante || filtroCondicion || filtroUniverso || orden;

    if (cargandoAuth) {
        return (
            <>
                <Header />
                <p className="text-center mt-14 text-2xl">Cargando...</p>
            </>
        );
    }

    if (!credentials) {
        return (
            <>
                <Header />
                <p className="text-center mt-14 text-2xl">Debes iniciar sesión para acceder al catálogo</p>
            </>
        );
    }

    return (
        <>
            <header className="bg-sky-500 py-4 shadow-md fixed top-0 w-full z-50">
                <nav className="flex justify-around items-center">
                    <Link className="text-3xl font-bold text-white hover:text-gray-300 transition-colors duration-300" to="/api/principal">MYTHIC</Link>
                    <Link className="text-xl text-white hover:text-gray-300 transition-colors duration-300 font-semibold" to="/api/eventos">Catálogo</Link>
                    <Link className="text-xl text-white hover:text-gray-300 transition-colors duration-300 font-semibold" to="/api/info-usuario">Mi Perfil</Link>
                </nav>
            </header>

            <main className="w-full p-6 mt-14">

                <p className="text-5xl font-bold text-center">NUESTRO <span className="text-sky-500">CATÁLOGO</span></p>

                {/* ── Filtros ── */}
                <div className="mt-10 p-6 bg-white shadow-md rounded-xl border border-gray-200">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">

                        <div className="flex flex-col gap-1">
                            <label className="text-sky-500 text-sm font-semibold uppercase tracking-wide">Categoría</label>
                            <select
                                className="w-full p-1 border-2 border-gray-200 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                                value={filtroCategoria}
                                onChange={(e) => setFiltroCategoria(e.target.value)}
                            >
                                <option value="">Todas</option>
                                {categorias.map((c, i) => (
                                    <option key={i} value={c.nombre}>{c.nombre}</option>
                                ))}
                            </select>
                        </div>

                        <div className="flex flex-col gap-1">
                            <label className="text-sky-500 text-sm font-semibold uppercase tracking-wide">Fabricante</label>
                            <select
                                className="w-full p-1 border-2 border-gray-200 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                                value={filtroFabricante}
                                onChange={(e) => setFiltroFabricante(e.target.value)}
                            >
                                <option value="">Todos</option>
                                {fabricantes.map((f, i) => (
                                    <option key={i} value={f.nombre}>{f.nombre}</option>
                                ))}
                            </select>
                        </div>

                        <div className="flex flex-col gap-1">
                            <label className="text-sky-500 text-sm font-semibold uppercase tracking-wide">Condición</label>
                            <select
                                className="w-full p-1 border-2 border-gray-200 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                                value={filtroCondicion}
                                onChange={(e) => setFiltroCondicion(e.target.value)}
                            >
                                <option value="">Todas</option>
                                <option value="nuevo">Nuevo</option>
                                <option value="usado">Usado</option>
                                <option value="restaurado">Restaurado</option>
                            </select>
                        </div>

                        <div className="flex flex-col gap-1">
                            <label className="text-sky-500 text-sm font-semibold uppercase tracking-wide">Universo</label>
                            <select
                                className="w-full p-1 border-2 border-gray-200 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                                value={filtroUniverso}
                                onChange={(e) => setFiltroUniverso(e.target.value)}
                            >
                                <option value="">Todos</option>
                                {universos.map((u, i) => (
                                    <option key={i} value={u.editorial}>
                                        {EDITORIAL_LABEL[u.editorial] ?? u.editorial}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="flex flex-col gap-1">
                            <label className="text-sky-500 text-sm font-semibold uppercase tracking-wide">Ordenar</label>
                            <select
                                className="w-full p-1 border-2 border-gray-200 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                                value={orden}
                                onChange={(e) => setOrden(e.target.value)}
                            >
                                <option value="">Relevancia</option>
                                <option value="precio_asc">Precio: menor a mayor</option>
                                <option value="precio_desc">Precio: mayor a menor</option>
                                <option value="nombre_asc">Nombre: A–Z</option>
                            </select>
                        </div>

                    </div>

                    {hayFiltros && (
                        <div className="mt-4 flex justify-end">
                            <button
                                onClick={limpiarFiltros}
                                className="text-sm text-gray-500 hover:text-sky-500 border border-gray-300 hover:border-sky-500 rounded-lg px-4 py-1 transition-colors duration-200"
                            >
                                Limpiar filtros
                            </button>
                        </div>
                    )}
                </div>

                <p className="text-gray-500 text-sm mt-4">
                    {productos.length} {productos.length === 1 ? 'artículo' : 'artículos'} encontrado{productos.length !== 1 ? 's' : ''}
                </p>

                {/* ── Grid ── */}
                {productos.length === 0 ? (
                    <div className="flex flex-col items-center mt-24 gap-4">
                        <p className="text-gray-400 text-xl">No se encontraron artículos con esos filtros</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-4 gap-14 mt-10 text-white">
                        {productos.map((producto) => {
                            const precio    = Number(producto.precio).toLocaleString('es-MX', {
                                style: 'currency', currency: 'MXN',
                            });
                            const sinStock  = producto.stock === 0;
                            const condColor = CONDICION_COLOR[producto.condicion] ?? 'bg-gray-400';

                            return (
                                <div key={producto.id_producto} className="bg-sky-800 p-6 rounded shadow-xl">

                                    <div className="relative">
                                        <div className="flex items-center justify-center h-48 bg-white rounded mb-4 overflow-hidden">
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
                                        {producto.es_edicion_limitada && (
                                            <span className="absolute top-2 right-2 bg-yellow-400 text-gray-900 text-xs font-bold px-2 py-0.5 rounded-full">
                                                Ed. Limitada
                                            </span>
                                        )}
                                    </div>

                                    <h2 className="font-bold text-lg leading-snug mb-2">{producto.nombre}</h2>

                                    <div className="flex flex-wrap gap-1 mb-2">
                                        <span className={`${condColor} text-white text-xs font-semibold px-2 py-0.5 rounded-full capitalize`}>
                                            {producto.condicion}
                                        </span>
                                        <span className="bg-sky-600 text-white text-xs px-2 py-0.5 rounded-full">
                                            {producto.tipo_coleccionable?.replace(/_/g, ' ')}
                                        </span>
                                    </div>

                                    {producto.fabricante && (
                                        <p className="text-sky-200 text-sm">{producto.fabricante}</p>
                                    )}

                                    <p className="text-sky-100 text-sm mb-2">{producto.categoria}</p>

                                    <p className="text-xl font-extrabold mt-1">{precio}</p>

                                    <p className={`text-sm font-semibold mt-1 mb-5 ${sinStock ? 'text-red-300' : 'text-emerald-300'}`}>
                                        {sinStock ? 'Sin stock' : `${producto.stock} disp.`}
                                    </p>

                                    <Link
                                        to={`/api/articulos/${producto.id_producto}`}
                                        className="text-xl font-bold text-black bg-white font-sans border-2 border-white p-2 rounded-2xl hover:bg-transparent hover:text-white transition-colors duration-300"
                                    >
                                        Ver más...
                                    </Link>

                                </div>
                            );
                        })}
                    </div>
                )}

            </main>
        </>
    );
};

export default Catalogo;
