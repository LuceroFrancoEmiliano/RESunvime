import React from 'react';
import Link from 'next/link';
import { Escuela } from '../../types';
import {
  HeartPulse,
  TrendingUp,
  GraduationCap,
  Cpu,
  Stethoscope,
  ArrowRight,
  BookOpen,
  Layers
} from 'lucide-react';

interface SchoolCardProps {
  escuela: Escuela;
}

export default function SchoolCard({ escuela }: SchoolCardProps) {
  const getIcon = () => {
    switch (escuela.colorKey) {
      case 'salud':
        return <HeartPulse className="w-5 h-5 text-sky-600" />;
      case 'economia':
        return <TrendingUp className="w-5 h-5 text-orange-600" />;
      case 'sociales':
        return <GraduationCap className="w-5 h-5 text-fuchsia-600" />;
      case 'ingenieria':
        return <Cpu className="w-5 h-5 text-purple-600" />;
      case 'medicina':
        return <Stethoscope className="w-5 h-5 text-emerald-600" />;
    }
  };

  const getBorderTopColor = () => {
    switch (escuela.colorKey) {
      case 'salud':
        return 'bg-unvime-salud';
      case 'economia':
        return 'bg-unvime-economia';
      case 'sociales':
        return 'bg-unvime-sociales';
      case 'ingenieria':
        return 'bg-unvime-ingenieria';
      case 'medicina':
        return 'bg-unvime-medicina';
    }
  };

  const getHoverTextColor = () => {
    switch (escuela.colorKey) {
      case 'salud':
        return 'group-hover:text-sky-600';
      case 'economia':
        return 'group-hover:text-orange-600';
      case 'sociales':
        return 'group-hover:text-fuchsia-600';
      case 'ingenieria':
        return 'group-hover:text-purple-700';
      case 'medicina':
        return 'group-hover:text-emerald-600';
    }
  };

  const getBadgeColors = () => {
    switch (escuela.colorKey) {
      case 'salud':
        return 'bg-sky-50 text-sky-700 border-sky-200';
      case 'economia':
        return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'sociales':
        return 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200';
      case 'ingenieria':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'medicina':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xs hover:shadow-lg border border-gray-200/80 overflow-hidden transition-all duration-200 hover:-translate-y-1 flex flex-col group h-full">
      {/* 1. Barra de color superior */}
      <div className={`h-2 w-full ${getBorderTopColor()}`} />

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* 2. Cabecera con ícono e insignia compacta */}
          <div className="flex items-center justify-between mb-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center border ${getBadgeColors()}`}>
              {getIcon()}
            </div>
            <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${getBadgeColors()}`}>
              {escuela.carrerasCount} {escuela.carrerasCount === 1 ? 'Carrera' : 'Carreras'}
            </span>
          </div>

          {/* 3. Título de la escuela */}
          <h3 className={`text-base sm:text-lg font-black text-gray-900 mb-1.5 transition-colors ${getHoverTextColor()} leading-snug`}>
            {escuela.nombre}
          </h3>

          {/* 4. Descripción compacta */}
          <p className="text-gray-500 text-xs leading-relaxed mb-4">
            {escuela.descripcion}
          </p>

          {/* 5. Carreras destacadas (chips compactos) */}
          <div className="space-y-1.5 mb-4">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
              <Layers className="w-3 h-3" />
              Carreras:
            </p>
            <div className="flex flex-wrap gap-1">
              {escuela.carrerasDestacadas.map((carrera, idx) => (
                <span
                  key={idx}
                  className="inline-block text-[11px] bg-gray-50 text-gray-600 font-medium px-2 py-0.5 rounded-md border border-gray-200/70"
                >
                  {carrera}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 6. Footer de la tarjeta */}
        <div className="pt-3 border-t border-gray-100 flex items-center justify-between mt-2">
          <span className="text-[11px] text-gray-400 font-medium flex items-center gap-1">
            <BookOpen className="w-3 h-3 text-gray-400" />
            {escuela.resumenesCount}+ apuntes
          </span>

          <Link
            href={`/carreras#${escuela.slug}`}
            className="inline-flex items-center gap-1 text-xs font-bold text-unvime-dark hover:text-unvime-economia transition-colors"
          >
            <span>Ver materias</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
