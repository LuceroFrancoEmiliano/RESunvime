'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Usuario } from '../types';

interface AuthContextType {
  usuario: Usuario | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (user: Usuario) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('unvime_user');
      if (stored) {
        setUsuario(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Error al cargar usuario de localStorage', e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = (user: Usuario) => {
    setUsuario(user);
    try {
      localStorage.setItem('unvime_user', JSON.stringify(user));
    } catch (e) {
      console.error('Error guardando usuario', e);
    }
  };

  const logout = () => {
    setUsuario(null);
    try {
      localStorage.removeItem('unvime_user');
    } catch (e) {
      console.error('Error borrando usuario', e);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        usuario,
        isAuthenticated: !!usuario,
        isLoading,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser utilizado dentro de un AuthProvider');
  }
  return context;
};
