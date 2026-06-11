import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

import './index.css';

import Login from './routes/Login.jsx';
import Registro from './routes/Registro.jsx';
import InfoUsuario from './routes/InfoUsuario.jsx';
import ActualizarUsuario from './routes/ActualizarUsuario.jsx';
import Categorias from './routes/Categorias.jsx';
import InfoEvento from './routes/InfoEvento.jsx';
import InfoArticulo from './routes/InfoArticulo.jsx';
import NuevaContraseña from './routes/NuevaContraseña.jsx';
import OlvidePassword from './routes/OlvidePassword.jsx';
import Favoritos from './routes/Favoritos.jsx';
import Carrito from './routes/Carrito.jsx';
import Principal from './routes/Principal.jsx';

function App() {
  

  return (
    <>
      <Router>
          <Routes>
              <Route path='/api/login' element={<Login/>}/>
              <Route path='/api/registro' element={<Registro/>}/>
              <Route path='/api/info-usuario' element={<InfoUsuario/>}/>
              <Route path='/api/actualizar-usuario' element={<ActualizarUsuario/>}/>
              <Route path='/api/olvide-password' element={<OlvidePassword/>}/>
              <Route path='/api/nueva-contrasena/:token' element={<NuevaContraseña/>}/>
              <Route path='/api/eventos' element={<Categorias/>}/>
              <Route path='/api/eventos/:id' element={<InfoEvento/>}/>
              <Route path='/api/articulos/:id' element={<InfoArticulo/>}/>
              <Route path='/api/favoritos' element={<Favoritos/>}/>
              <Route path='/api/carrito' element={<Carrito/>}/>
              <Route path='/api/principal' element={<Principal/>}/>
          </Routes>
      </Router>
    </>
  )
}

export default App
