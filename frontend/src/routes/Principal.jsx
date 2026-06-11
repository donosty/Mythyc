import React, { useEffect, useState, useContext, useRef } from 'react'
import { Link } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import axios from 'axios'
import Header from '../components/Header'

const FEATURES = [
    {
        icono: '/assets/icons/ranking-star.png',
        titulo: 'Figuras Premium',
        texto: 'Hot Toys, Sideshow, McFarlane y más marcas de nivel mundial, todas en un solo lugar.',
    },
    {
        icono: '/assets/icons/category.png',
        titulo: 'Todos los universos',
        texto: 'Marvel, DC, Dark Horse, Image y franquicias independientes — sin importar tu fandom.',
    },
    {
        icono: '/assets/icons/time-fast.png',
        titulo: 'Ediciones limitadas',
        texto: 'Accede antes que nadie a piezas numeradas y coleccionables de tiraje exclusivo.',
    },
]

const RESENAS = [
    {
        usuario: 'xXSpiderFanXx',
        texto: 'Llevaba meses buscando el Hot Toys de Spider-Man No Way Home y lo encontré aquí. Llegó perfecto, con caja sellada y certificado de autenticidad. Totalmente recomendado.',
        calificacion: 5,
    },
    {
        usuario: 'FunkoQueen_MX',
        texto: 'Mi colección de Funkos se disparó gracias a Mythic. Tienen ediciones exclusivas que no encuentro en ningún otro lado y el proceso de compra es muy sencillo.',
        calificacion: 5,
    },
    {
        usuario: 'elKatacumbas',
        texto: 'Compré una estatua escala 1/4 de Batman y la calidad superó mis expectativas. El embalaje es excelente y el equipo de Mythic resolvió todas mis dudas rápido.',
        calificacion: 5,
    },
]

const Principal = () => {

    const { credentials, cargando } = useContext(AuthContext)
    const carouselTrackRef = useRef(null)
    const [imagenes, setImagenes] = useState([])

    useEffect(() => {
        const fetchImagenes = async () => {
            try {
                const { data } = await axios.get('http://localhost:4000/api/principal', {
                    withCredentials: true,
                })
                setImagenes(data)
            } catch (error) {
                console.error('Error al obtener las imágenes:', error)
            }
        }
        fetchImagenes()
    }, [])

    useEffect(() => {
        if (!carouselTrackRef.current || imagenes.length === 0) return

        const totalWidth = imagenes.length * 640
        carouselTrackRef.current.style.width = `${totalWidth}px`

        const duracion = totalWidth / 100
        const keyframes = `
            @keyframes scroll {
                0%   { transform: translateX(0); }
                100% { transform: translateX(-${totalWidth}px); }
            }
        `
        const sheet = document.styleSheets[0]
        sheet.insertRule(keyframes, sheet.cssRules.length)
        carouselTrackRef.current.style.animation = `scroll ${duracion}s linear infinite`
    }, [imagenes])

    if (cargando) {
        return (
            <>
                <Header />
                <p className="text-center mt-14 text-2xl">Cargando</p>
            </>
        )
    }

    if (!credentials) {
        return (
            <>
                <Header />
                <p className="text-center mt-14 text-2xl">Debes iniciar sesión para acceder a esta página</p>
            </>
        )
    }

    return (
        <>
            <Header />

            {/* ── Hero ── */}
            <section className="mt-14 py-10 text-center px-4 bg-sky-50">
                <p className="text-xs font-bold tracking-widest text-sky-500 uppercase mb-3">
                    Tienda de coleccionables
                </p>
                <h1 className="text-6xl font-extrabold leading-tight">
                    COLECCIONABLES A<br />
                    <span className="text-sky-500">OTRO NIVEL</span>
                </h1>
                <p className="text-gray-500 text-lg mt-4 max-w-xl mx-auto">
                    Figuras de acción, estatuas, Funkos, cómics y más —
                    todo lo que un verdadero coleccionista necesita.
                </p>
                <Link
                    to="/api/eventos"
                    className="inline-block mt-8 px-8 py-3 bg-sky-500 hover:bg-sky-600 text-white font-bold rounded-xl text-lg transition-colors duration-300"
                >
                    Ver catálogo
                </Link>
            </section>

            {/* ── Carrusel ── */}
            <article className="mt-6">
                <div className="carousel border-8 border-sky-100 bg-sky-100">
                    <div className="carousel-track" ref={carouselTrackRef}>
                        {imagenes.map((imagen, index) => (
                            <img
                                key={index}
                                className="mx-5"
                                src={imagen.url_imagen}
                                alt={imagen.nombre}
                            />
                        ))}
                    </div>
                </div>
            </article>

            {/* ── Features ── */}
            <section>
                <h2 className="font-bold text-4xl text-center mt-24">
                    Encuentra con <span className="text-sky-500">MYTHIC</span>
                </h2>

                <div className="flex justify-between w-1/2 bg-gray-50 ml-auto mr-auto mt-14 shadow-xl p-5">
                    {FEATURES.map((f, i) => (
                        <div key={i} className="text-center">
                            <p className="font-bold text-xl">{f.titulo}</p>
                            <img className="ml-auto mr-auto mt-6 w-20" src={f.icono} alt={f.titulo} />
                            <p className="text-gray-500 text-sm mt-3 max-w-xs">{f.texto}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Reseñas ── */}
            <main>
                <h2 className="font-bold text-4xl text-center mt-28">
                    Opiniones de <span className="text-sky-500">MYTHIC</span>
                </h2>

                <div className="flex w-full p-16 gap-14 mt-5">
                    {RESENAS.map((r, i) => (
                        <div key={i} className="font-bold text-lg border-2 w-1/3 border-gray-200 rounded-2xl p-2">
                            <p><span className="text-sky-500">Usuario: </span>{r.usuario}</p>
                            <p className="my-2 font-normal">
                                <span className="text-sky-500 font-bold">Comenta: </span>
                                {r.texto}
                            </p>
                            <p><span className="text-sky-500">Calificación: </span>{r.calificacion} ★</p>
                        </div>
                    ))}
                </div>
            </main>

            {/* ── Footer ── */}
            <footer className="bg-gray-950 mt-10 py-6 bottom-0 w-full">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">

                        <div className="flex flex-col space-y-2">
                            <a href="#" className="text-white hover:text-sky-300 transition-colors duration-300 text-xl mt-1">Términos y condiciones</a>
                            <a href="#" className="text-white hover:text-sky-300 transition-colors duration-300 text-xl mt-1">Aviso de privacidad</a>
                            <a href="#" className="text-white hover:text-sky-300 transition-colors duration-300 text-xl mt-1">Derechos de autor</a>
                        </div>

                        <div className="flex items-center justify-center">
                            <h2 className="text-5xl font-bold text-gray-600">MYTHIC</h2>
                        </div>

                        <div className="flex flex-col items-center space-y-3">
                            <div className="flex justify-evenly w-full">
                                <img src="/assets/icons/facebook.png" alt="facebook" className="h-14 w-14" />
                                <img src="/assets/icons/instagram.png" alt="instagram" className="h-14 w-14" />
                            </div>
                            <div className="flex justify-evenly w-full">
                                <img src="/assets/icons/gmail.png" alt="gmail" className="h-14 w-14" />
                                <img src="/assets/icons/gorjeo.png" alt="twitter" className="h-14 w-14" />
                            </div>
                        </div>

                    </div>
                </div>
            </footer>
        </>
    )
}

export default Principal
