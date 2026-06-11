import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom';

import Header from '../components/Header';      
import Alerta from '../components/Alerta.jsx';

import axios from 'axios';
import {AuthContext} from '../context/AuthContext.jsx';

const ActualizarUsuario = () => {

    const {credentials, cargando} = useContext(AuthContext);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [currentPassword, setCurrentPassword] = useState('');
    const [alerta, setAlerta] = useState({});

    const navigate = useNavigate();

    if(cargando){
        return <p className='text-center mt-14 text-2xl'>Cargando</p>
    }

    if (!credentials) {
        return <p className="text-center mt-14 text-2xl">Debes iniciar sesión para acceder a esta página</p>
    }

    const enviarDatosActualizados = async (e) => {

        e.preventDefault();

        if (!name && !email && !currentPassword) {
            setAlerta({
                message: 'Por favor, completa al menos un campo para actualizar.',
                type: 'error',
            });
            return;
        }

        if(name.length < 3){
            setAlerta({message: 'El nombre es muy corto', type: 'error'});
            return
        }

        if (email && !/\S+@\S+\.\S+/.test(email)) {
            setAlerta({
                message: 'Por favor, ingresa un correo válido.',
                type: 'error',
            });
            return;
        }

        if (!currentPassword) {
            setAlerta({
                message: 'Por favor, ingresa tu contraseña actual.',
                type: 'error',
            });
            return;
        }

        try {

            const datosActualizados = {
                currentPassword,
            };

            if (name) datosActualizados.nombre = name;
            if (email) datosActualizados.correo = email;

            const response = await axios.put(
                "http://localhost:4000/api/actualizar-usuario",
                datosActualizados,

                {
                    withCredentials: true,
                }
            )

            setAlerta({
                message: response.data.message,
                type: 'exito'})

            setTimeout(() =>{

                navigate('/api/login')
            }, 3000)


        } catch (error) {
            console.error("Error al actualizar los datos del usuario:", error);
            
            if (error.response && error.response.status === 401) {
                
                setAlerta({ message: error.response.data.message, type: "error" });

              } else if (error.response && error.response.status === 400) {
                
                setAlerta({ message: error.response.data.message, type: "error" });
              } else {
                
                setAlerta({ message: "Error en el servidor.", type: "error" });
              }
        } 
    }
    

  return (
    
    <>
        
        <Header/>

        <div className='mt-14 p-3'>
            <h1 className='text-5xl font-bold text-center'>Actualiza tus datos y <span className='text-sky-500'>No pierdas acceso a tu Cuenta</span></h1>
        </div>

        <div className='w-1/3 mt-10 mx-auto'>
            <form onSubmit={enviarDatosActualizados} className='flex flex-col gap-14 p-10 shadow-2xl bg-sky-50 rounded-lg'>

                <div>
                    <label className='text-2xl'>Tu Nuevo Nombre:</label>
                    <input 
                        type='text'
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className='border-2 border-gray-300 rounded-md p-2 mt-2 w-full activar1'  
                    ></input>
                </div>

                <div>
                    <label className='text-2xl'>Tu Nuevo Correo: </label>
                    <input 
                        type='email'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className='border-2 border-gray-300 rounded-md p-2 mt-2 w-full activar2'  
                    ></input>
                </div>

                <div>
                    <label className='text-2xl'>Contraseña:</label>
                    <input 
                        type='password'
                        placeholder='La misma con la que inicias sesion'
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className='border-2 border-gray-300 rounded-md p-2 mt-2 w-full activar3'  
                    ></input>
                </div>

                <div className='w-full flex justify-center div-botones'>
                    <button className='text-gray-950 border-2 text-xl font-semibold border-gray-950 p-1 rounded-md hover:bg-sky-500 hover:text-white hover:border-sky-500 transition-colors duration-300'
                    >Enviar</button>
                </div>
    
            </form>

            <Alerta
              message={alerta.message}
              type={alerta.type}
            />

        </div>

    </>
     
    
  )
}

export default ActualizarUsuario