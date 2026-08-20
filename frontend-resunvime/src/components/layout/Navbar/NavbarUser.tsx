'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../context/AuthContext';
import { User, LogIn, LogOut, FileText, Sparkles, ChevronDown, PlusCircle, Plus } from 'lucide-react';

interface NavbarUserProps {
  isScrolled: boolean;
}

export default function NavbarUser({ isScrolled }: NavbarUserProps) {
  const { usuario, isAuthenticated, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    router.push('/');
  };

  return (
    <div className="relative flex items-center gap-2" ref={dropdownRef}>
      {/* Botón Cuadrado con '+' para Añadir Resumen */}
      <Link
        href="/subir"
        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center font-black transition-all shadow-xs cursor-pointer ${
          isScrolled
            ? 'bg-unvime-economia hover:bg-orange-600 text-white'
            : 'bg-unvime-economia hover:bg-orange-600 text-white shadow-md'
        }`}
        title="Añadir nuevo resumen"
        aria-label="Añadir nuevo resumen"
      >
        <Plus className="w-5 h-5 stroke-[2.5]" />
      </Link>

      {isAuthenticated && usuario ? (
        // USUARIO LOGUEADO
        <div className="flex items-center gap-2">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className={`flex items-center gap-2 p-1 sm:px-3 sm:py-1.5 rounded-xl border transition-all cursor-pointer ${
              isScrolled
                ? 'bg-white border-gray-200 text-gray-900 hover:bg-gray-50 shadow-xs'
                : 'bg-black/30 border-white/20 text-white hover:bg-black/40 backdrop-blur-md'
            }`}
            aria-label="Menú de usuario"
          >
            <div className="w-8 h-8 rounded-lg bg-linear-to-tr from-unvime-salud to-unvime-ingenieria text-white flex items-center justify-center font-bold text-sm shadow-xs overflow-hidden">
              {usuario.nombre ? usuario.nombre[0].toUpperCase() : <User className="w-4 h-4" />}
            </div>
            <div className="hidden lg:flex flex-col text-left">
              <span className="text-xs font-bold leading-tight line-clamp-1">{usuario.nombre} {usuario.apellido}</span>
              <span className="text-[10px] text-gray-400 leading-tight line-clamp-1">UNViMe</span>
            </div>
            <ChevronDown className={`w-3.5 h-3.5 opacity-70 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Dropdown Menu */}
          {dropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50 text-gray-800 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-4 py-3 border-b border-gray-100 bg-gray-50/70 rounded-t-xl">
                <p className="text-xs text-gray-500 font-medium">Conectado como</p>
                <p className="text-sm font-bold text-gray-900 truncate">{usuario.nombre} {usuario.apellido}</p>
                <p className="text-xs text-unvime-salud font-medium truncate">{usuario.carrera_nombre || 'Estudiante UNViMe'}</p>
              </div>

              <div className="py-1">
                <Link
                  href="/perfil"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium hover:bg-gray-50 text-gray-700 hover:text-unvime-salud transition-colors"
                >
                  <User className="w-4 h-4 text-unvime-salud" />
                  <span>Mi Perfil (Resúmenes y Foros)</span>
                </Link>
                <Link
                  href="/subir"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium hover:bg-gray-50 text-gray-700 hover:text-unvime-economia transition-colors"
                >
                  <PlusCircle className="w-4 h-4 text-unvime-economia" />
                  <span>Añadir Resumen</span>
                </Link>
              </div>

              <div className="border-t border-gray-100 pt-1 mt-1">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold text-red-600 hover:bg-red-50 transition-colors cursor-pointer text-left"
                >
                  <LogOut className="w-4 h-4 text-red-500" />
                  <span>Cerrar Sesión</span>
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        // MODO INVITADO
        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className={`flex items-center gap-1.5 text-xs sm:text-sm font-bold px-3.5 py-2 rounded-xl transition-all shadow-xs ${
              isScrolled
                ? 'bg-unvime-dark text-white hover:bg-gray-800'
                : 'bg-white text-unvime-dark hover:bg-gray-100 shadow-md'
            }`}
          >
            <LogIn className="w-4 h-4" />
            <span>Iniciar Sesión</span>
          </Link>

          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className={`p-2 rounded-xl border transition-all cursor-pointer ${
              isScrolled
                ? 'bg-gray-100 border-gray-200 text-gray-700 hover:bg-gray-200'
                : 'bg-black/30 border-white/20 text-white hover:bg-black/40 backdrop-blur-md'
            }`}
            title="Opciones de acceso"
            aria-label="Opciones de acceso"
          >
            <User className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 p-3 z-50 text-gray-800 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="p-3 bg-sky-50/70 border border-sky-100 rounded-xl mb-3">
                <p className="text-xs font-bold text-sky-900 mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-unvime-salud" />
                  Modo Invitado
                </p>
                <p className="text-xs text-sky-700 leading-snug">
                  Podés consultar y descargar resúmenes libremente. Para subir material o comentar, ingresá con tu usuario.
                </p>
              </div>

              <Link
                href="/login"
                onClick={() => setDropdownOpen(false)}
                className="w-full flex items-center justify-center gap-2 bg-unvime-dark hover:bg-gray-800 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-colors mb-2"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Iniciar Sesión</span>
              </Link>

              <Link
                href="/login?mode=register"
                onClick={() => setDropdownOpen(false)}
                className="w-full flex items-center justify-center gap-1.5 text-xs text-unvime-salud font-bold py-2 px-3 hover:bg-sky-50 rounded-xl transition-colors cursor-pointer border border-sky-200"
              >
                <span>Crear Cuenta</span>
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
