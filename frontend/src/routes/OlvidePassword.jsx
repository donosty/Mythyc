import React, {useState} from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import Alerta from '../components/Alerta'

const OlvidePassword = () => {
  
  
    const [email, setEmail] = useState('')
    const [alerta, setAlerta] = useState({})
    const navigate = useNavigate()

    const handleSubmit = async (e) =>{

        e.preventDefault()

        if(!email){

            setAlerta({message: 'El correo es un campo obligatorio', type: 'error'})
            return
        }

        try {

            const response = await axios.post('http://localhost:4000/api/olvide-password', {email})
            setAlerta({message: response.data.message, type: 'exito'})
            setTimeout(() => {
                navigate('/api/login')
            }, 6000)
            
        } catch (error) {
            
            setAlerta({message: error.response?.data?.message, type: 'error'})
        }

    }
  
    return (

    <>

        <header className="bg-sky-500 py-4 shadow-md">
            <nav className="flex justify-around items-center">
                <p className="text-3xl font-bold text-white">Mythic</p>
                <Link className="text-xl text-white hover:text-gray-300 transition-colors duration-300 font-semibold" to="/api/login" >Iniciar Sesion</Link>
            </nav>
        </header>

        <div className="flex flex-col items-center h-screen bg-gray-100">

            <h1 className="text-4xl mt-16 font-bold mb-4">Recuperar Contraseña</h1>
            <p className="text-lg mb-8">Ingresa tu correo electrónico para recuperar tu contraseña</p>

            <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-1/3">

                {alerta.message && 
                    <Alerta message={alerta.message} 
                            type={alerta.type} />}

                <input type="email" placeholder="Correo Electrónico" className="border border-gray-300 p-2 mb-4 w-full rounded"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                />

                <button type="submit" className="bg-sky-500 text-white py-2 px-4 rounded hover:bg-sky-600 transition-colors duration-300">Enviar</button>

            </form>
        </div>


    </>
  )
}

export default OlvidePassword