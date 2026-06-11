import React from 'react'
import { Link } from 'react-router-dom';

const CartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6h11M10 21a1 1 0 100-2 1 1 0 000 2zm7 0a1 1 0 100-2 1 1 0 000 2z" />
    </svg>
)

const Header = () => {
  return (
    <>
        <header className='bg-sky-500 py-4 shadow-md'>
            <nav className='flex justify-around items-center'>
                <Link className='text-3xl font-bold text-white hover:text-gray-300 transition-colors duration-300' to='/api/principal'>MYTHIC</Link>
                <Link className='text-xl text-white hover:text-gray-300 transition-colors duration-300 font-semibold' to='/api/eventos'>Catálogo</Link>
                <Link className='text-xl text-white hover:text-gray-300 transition-colors duration-300 font-semibold' to='/api/info-usuario'>Mi Perfil</Link>
                <Link className='text-white hover:text-gray-300 transition-colors duration-300' to='/api/carrito' title="Mi carrito">
                    <CartIcon />
                </Link>
            </nav>
        </header>
    </>
  )
}

export default Header
