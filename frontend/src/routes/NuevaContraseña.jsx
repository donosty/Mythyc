import React from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';

import axios from 'axios';
import Alerta from '../components/Alerta.jsx';


const NuevaContraseña = () => {

  const [password, setPassword] = useState('')
  const [repetirPassword, setRepetirPassword] = useState('')
  const [alerta, setAlerta] = useState({})

  const navigate = useNavigate()

  const {token} = useParams()

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      const response = await axios.post(`http://localhost:4000/api/nueva-contrasena/${token}`, {password})
      setAlerta({message: response.data.message, type: 'exito'})

      setTimeout(() =>{

        navigate('/api/login')
      }, 3000)
      
    } catch (error) {
      setAlerta({message: error.response?.data?.message, type: 'error'})

      setTimeout(() =>{

        navigate('/api/olvide-password')
      },3000)
      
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

          <h1 className="text-4xl mt-16 font-bold mb-4">Nueva Contraseña</h1>
          <p className="text-lg mb-8">Ingresa tu nueva contraseña en los recuadros</p>

          <p className="text-lg text-red-600 mb-8">Recuerda que la contraseña debe tener al menos 6 caracteres y ambos campos tener contraseñas iguales</p>

          <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-lg text-black text-xl w-1/3">

              {alerta.message &&
              
                <Alerta message={alerta.message} 
                        type={alerta.type}
                />
              }

              <label>Nueva contraseña</label>
              <input 
              type="password" 
              className="border border-gray-300 p-2 mb-6 w-full rounded"
              onChange={(e) => setPassword(e.target.value)}
              />

              <label>Repetir contraseña</label>
              <input 
              type="password" 
              className="border border-gray-300 p-2 mb-6 w-full rounded"
              onChange={(e) => setRepetirPassword(e.target.value)}
              />

            <button
            type="submit"
            className={`py-2 px-4 rounded text-white ${
              password && repetirPassword && password === repetirPassword && password.length >= 6
                ? 'bg-sky-500 hover:bg-sky-600 transition-colors duration-300'
                : 'bg-sky-300 cursor-not-allowed'
            }`}
            disabled={!password || !repetirPassword || password !== repetirPassword || password.length < 6}
            >
            Actualizar Contraseña
            </button>

          </form>

       </div>
      

    </>
  )
}

export default NuevaContraseña