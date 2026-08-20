'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Home, GraduationCap, FileText, MessageSquare, User, LogIn, LogOut } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';

interface MobileNavProps {
  isScrolled: boolean;
}

export default function MobileNav({ isScrolled }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { usuario, isAuthenticated, logout } = useAuth();

  const navLinks = [
    { href: '/', label: 'Inicio', icon: Home },
    { href: '/carreras', label: 'Carreras', icon: GraduationCap },
    { href: '/resumenes', label: 'Resúmenes', icon: FileText },
    { href: '/foro', label: 'Foro Estudiantil', icon: MessageSquare },
  ];

  return (
    <div className="md:hidden">
      {/* Botón Hamburguesa */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`p-2 rounded-xl border transition-colors cursor-pointer ${
          isScrolled
            ? 'bg-gray-100 border-gray-200 text-gray-800 hover:bg-gray-200'
            : 'bg-black/30 border-white/20 text-white hover:bg-black/40 backdrop-blur-md'
        }`}
        aria-label="Abrir menú"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Drawer Móvil */}
      {isOpen && (
        <div className="fixed inset-0 top-[65px] bg-unvime-dark/70 backdrop-blur-sm z-40 animate-in fade-in duration-200">
          <div className="bg-white border-b border-gray-200 p-5 shadow-2xl rounded-b-3xl">
            {/* Perfil o Estado del Usuario en Móvil */}
            {isAuthenticated && usuario ? (
              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 mb-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-linear-to-tr from-unvime-salud to-unvime-ingenieria text-white flex items-center justify-center font-bold">
                    {usuario.nombre ? usuario.nombre[0].toUpperCase() : 'U'}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{usuario.nombre} {usuario.apellido}</p>
                    <p className="text-xs text-gray-500">{usuario.carrera_nombre || 'Estudiante UNViMe'}</p>
                  </div>
                </div>
                <Link
                  href="/perfil"
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-1.5 bg-unvime-salud text-white text-xs font-bold rounded-lg"
                >
                  Perfil
                </Link>
              </div>
            ) : null}

            {/* Enlaces */}
            <div className="space-y-1 mb-5">
              {navLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 text-base font-semibold text-gray-700 hover:text-unvime-salud hover:bg-sky-50 rounded-xl transition-all"
                  >
                    <Icon className="w-5 h-5 text-gray-400" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>

            {/* Acciones de Auth */}
            <div className="pt-3 border-t border-gray-100 space-y-2">
              {isAuthenticated ? (
                <>
                  <Link
                    href="/perfil"
                    onClick={() => setIsOpen(false)}
                    className="w-full flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-3 rounded-xl transition-colors text-sm"
                  >
                    <User className="w-4 h-4 text-unvime-salud" />
                    <span>Ver Mis Resúmenes Subidos</span>
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      setIsOpen(false);
                    }}
                    className="w-full flex items-center justify-center gap-2 text-red-600 font-bold py-2.5 rounded-xl hover:bg-red-50 transition-colors text-sm cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Cerrar Sesión</span>
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="w-full flex items-center justify-center gap-2 bg-unvime-dark hover:bg-gray-800 text-white font-bold py-3 rounded-xl transition-colors text-sm"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Iniciar Sesión como Estudiante</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
