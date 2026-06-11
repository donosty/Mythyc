import React from 'react'

const Footer = ({ fixed = true }) => {
  return (
    <>

    <footer className={`bg-gray-950 mt-10 py-6 w-full${fixed ? ' fixed bottom-0' : ''}`}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            <div className="flex flex-col space-y-2">
              <a href="#" className="text-white hover:text-sky-300 transition-colors duration-300 text-xl mt-1 ">Términos y condiciones</a>
              <a href="#" className="text-white hover:text-sky-300 transition-colors duration-300 text-xl mt-1 ">Aviso de privacidad</a>
              <a href="#" className="text-white hover:text-sky-300 transition-colors duration-300 text-xl mt-1 ">Derechos de autor</a>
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

export default Footer