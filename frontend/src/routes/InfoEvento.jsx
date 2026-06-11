import React, { useEffect, useState} from 'react'
import { useParams } from 'react-router-dom';
import axios from 'axios'
import Header from '../components/Header'

const InfoEvento = () => {

    const { id } = useParams();
    const [evento, setEvento] = useState(null);
    
    useEffect(() =>{

        const fetchEvento = async () =>{

            try {
                
                const response = await axios.get(`http://localhost:4000/api/eventos/${id}`, {
                    withCredentials: true,
                })

                setEvento(response.data.evento);

            } catch (error) {
                console.error('Error al obtener los datos:', error);
                
            }
        }

        fetchEvento();
    }, [id])


    const agregarFavoritos = async () =>{

        try {
            
            await axios.post(`http://localhost:4000/api/favoritos`, {eventoID: id}, {withCredentials: true})
            alert('Evento agregado a favoritos');
        } catch (error) {

            console.error('Error al agregar a favoritos:', error);
            alert(error.response.data.message);
        }
    }

    if(!evento){
        return<p className="text-center mt-14 text-2xl">El evento no existe</p>
    }

    const fechaFormateada = new Date(evento.fecha).toLocaleDateString('es-ES', {

        year: 'numeric',
        month: 'long',
        day: 'numeric',
    })

    const horaFormateada = new Date(evento.fecha).toLocaleTimeString('es-ES', {

        hour: '2-digit',
        minute: '2-digit',
    })


  return (
    
    <>

        <div className='bg-gray-100'>

            <Header/>


            <div className='mt-10'>
                <p className='text-5xl font-bold text-center'>INFORMACION DEL <span className='text-sky-500'>EVENTO</span></p>
            </div>
                
            <main className='w-full flex justify-center mt-10 p-6'>
                <div className=' bg-white w-1/2 text-center text-3xl mt-8 shadow-2xl p-6 border-x-4 border-sky-300 rounded-3xl'>
                    <h2 className='font-semibold mb-5 nombre'>{evento.nombre}</h2>
                    <p className='categoria'>{evento.categoria}</p>
                    {console.log(evento.imagen)}
                    <img className='w-2/3 mr-auto ml-auto mt-4' 
                        src={evento.img || '/assets/carousel/banda1.jpg'}
                        alt={evento.nombre}
                    />
                    <div className={`estado ${evento.estado === 'activo' ? 'bg-green-500' : 'bg-red-500'} text-white rounded-full w-1/2 ml-auto mr-auto mt-5 p-2`}>
                        <p>{evento.estado}</p>
                    </div>
                    <p className={`${evento.estado === 'activo' ? 'text-green-500' : 'text-red-500'} font-bold mt-5`}>{fechaFormateada} a las {horaFormateada}</p>
                    <p className='text-lg mt-7 descripcion'>{evento.descripcion}</p>
                    <p className='ubicacion mt-6 font-semibold'>{evento.ubicacion}</p>
                    <div className='w-1/2 ml-auto mt-14 mb-2'>
                        <button 
                        onClick={agregarFavoritos}
                        disabled={evento.estado === 'finalizado'}
                        className={` font-bold rounded-md p-2 text-xl border-2 transition-colors duration-300 ${evento.estado === 'finalizado' ? 'bg-gray-300 text-gray-500 border-gray-300 cursor-not-allowed' : 'bg-white text-sky-500 border-sky-500 hover:bg-sky-500 hover:text-white'}`}
                        >{evento.estado === 'finalizado' ? 'No disponible' : 'Agregar a Favoritos'}</button>
                    </div>

                </div>
            </main>

        </div>



    </>
  )
}

export default InfoEvento

/* border-sky-500 bg-white text-sky-500 hover:bg-sky-500 hover:text-white */