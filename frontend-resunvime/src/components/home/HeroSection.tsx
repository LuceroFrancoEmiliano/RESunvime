import React from 'react';
import SearchBar from './SearchBar';
import { Inter_Tight } from 'next/font/google';
import { GraduationCap, Users, ShieldCheck } from 'lucide-react';

const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800', '900'],
  display: 'swap'
});

export default function HeroSection() {
  const stats = [
    { icon: GraduationCap, label: 'Escuelas Oficiales', value: '5' },
    { icon: Users, label: 'Comunidad Estudiantil', value: '100% Libre' },
    { icon: ShieldCheck, label: 'Material Verificado', value: 'Por Alumnos' }
  ];

  return (
    <section
      className="relative bg-cover bg-center pt-24 pb-12 lg:pt-28 lg:pb-14 flex items-center overflow-hidden"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop')"
      }}
    >
      {/* Velo oscuro con degradado estilizado */}
      <div className="absolute inset-0 bg-linear-to-r from-unvime-dark/95 via-unvime-dark/85 to-unvime-dark/80 backdrop-blur-[2px]"></div>

      {/* Patrón de acentos luminosos sutiles */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-unvime-salud/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-unvime-economia/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-white">
        <div className="max-w-3xl">
          {/* Badge de pertenencia UNViMe */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-6 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-unvime-salud animate-pulse"></span>
            <span className="text-xs sm:text-sm font-semibold tracking-wide text-sky-200">
              Universidad Nacional de Villa Mercedes • San Luis
            </span>
          </div>

          {/* Título Principal */}
          <h1
            className={`${interTight.className} text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-none mb-6 drop-shadow-md`}
          >
            El Repositorio Estudiantil de la{' '}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-sky-400 via-orange-300 to-emerald-400">
              UNViMe
            </span>
          </h1>

          {/* Subtítulo */}
          <p className="text-base sm:text-lg md:text-xl text-gray-200 mb-8 max-w-2xl font-normal leading-relaxed">
            Encontrá apuntes, resúmenes, guías prácticas y modelos de examen organizados por escuela, carrera y materia. 
            <strong> Material subido por y para estudiantes.</strong>
          </p>

          {/* Buscador interactivo */}
          <div className="mb-12">
            <SearchBar />
          </div>

          {/* Métricas destacadas */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-white/10">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="flex items-center gap-3 p-2 bg-white/5 rounded-xl border border-white/10 backdrop-blur-xs">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-unvime-salud shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm sm:text-base font-extrabold text-white leading-tight">{stat.value}</p>
                    <p className="text-[11px] text-gray-300 leading-tight">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
