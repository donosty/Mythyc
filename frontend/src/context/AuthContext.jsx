import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    
    const [credentials, setCredentials] = useState(null);
    const [cargando, setCargando] = useState(null)

    useEffect(() => {

        const verificarSesion = async () => {

            try {

                const response = await axios.get('http://localhost:4000/api/info-usuario', {
                    withCredentials: true,
                });
                setCredentials(response.data); // Guarda los datos del usuario

            } catch (error) {
                console.error('Error al verificar la sesión:', error);
                setCredentials(null); // Si no hay sesión, el usuario será null

            } finally {

                setCargando(false)
            }
        };

        verificarSesion();
    }, []);

    return (
        <AuthContext.Provider value={{ credentials, cargando }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;