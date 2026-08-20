'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import NavbarLogo from './NavbarLogo';
import NavbarLinks from './NavbarLinks';
import NavbarUser from './NavbarUser';
import MobileNav from './MobileNav';

export default function Navbar() {
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // En páginas internas (no home), el navbar SIEMPRE debe verse con fondo blanco y texto oscuro
  const shouldShowSolidNavbar = !isHomePage || isScrolled;

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        shouldShowSolidNavbar
          ? 'bg-white/95 backdrop-blur-md shadow-md py-2.5 border-b border-gray-200/80'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* 1. Logo UNViMe */}
        <div className="flex items-center gap-6">
          <NavbarLogo isScrolled={shouldShowSolidNavbar} />
          {/* 2. Enlaces centrales */}
          <NavbarLinks isScrolled={shouldShowSolidNavbar} />
        </div>

        {/* 3. Acciones del lado derecho: Usuario + Menú Móvil */}
        <div className="flex items-center gap-3">
          <NavbarUser isScrolled={shouldShowSolidNavbar} />
          <MobileNav isScrolled={shouldShowSolidNavbar} />
        </div>
      </div>
    </header>
  );
}
