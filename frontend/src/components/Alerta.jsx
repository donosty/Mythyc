import React from 'react'

const Alerta = ({message, type}) => {

  const estilos = {

    exito: 'bg-green-500 text-white',
    error: 'bg-red-500 text-white',
  }

  console.log(message, type)
  
    return (
    
        <div className={`text-center p-1 mt-5 mb-8 font-bold text-xl  ${estilos[type]}`}>
            <p>{message}</p>
        </div>
  )
}

export default Alerta