'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import SummaryCard from './SummaryCard';
import { api } from '../../services/api';
import { Apunte } from '../../types';
import { Sparkles, ArrowRight, Flame, BookOpen, UploadCloud } from 'lucide-react';

export default function PopularSummaries() {
  const [activeFilter, setActiveFilter] = useState<'TODOS' | 'RESUMEN' | 'EXAMEN' | 'GUIA'>('TODOS');
  const [apuntes, setApuntes] = useState<Apunte[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await api.getApuntes();
        setApuntes(data);
      } catch (err) {
        console.warn('Error cargando apuntes:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const filteredApuntes = useMemo(() => {
    if (activeFilter === 'TODOS') return apuntes;
    return apuntes.filter((a) => a.tipo_documento === activeFilter);
  }, [apuntes, activeFilter]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      {/* Cabecera */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-bold mb-3">
            <Flame className="w-3.5 h-3.5 text-unvime-economia" />
            <span>Material Destacado de la Semana</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            Resúmenes y Exámenes Más Votados
          </h2>
        </div>

        {/* Filtros rápidos por tipo */}
        {apuntes.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap">
            {(['TODOS', 'RESUMEN', 'EXAMEN', 'GUIA'] as const).map((tipo) => (
              <button
                key={tipo}
                onClick={() => setActiveFilter(tipo)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeFilter === tipo
                    ? 'bg-unvime-dark text-white shadow-xs'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {tipo === 'TODOS' ? 'Todos los Tipos' : tipo}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Grid de Resúmenes o Empty State */}
      {filteredApuntes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredApuntes.map((apunte) => (
            <SummaryCard key={apunte.id_apunte} apunte={apunte} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-12 text-center border border-gray-200 shadow-2xs space-y-4 max-w-lg mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-sky-50 text-unvime-salud flex items-center justify-center mx-auto">
            <BookOpen className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-base font-black text-gray-900">
              No hay resúmenes subidos todavía
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              Sé el primero en compartir un apunte, guía o parcial con tus compañeros de la UNViMe.
            </p>
          </div>
          <Link
            href="/subir"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-unvime-salud hover:bg-sky-600 text-white rounded-xl text-xs font-bold transition-all shadow-xs"
          >
            <UploadCloud className="w-4 h-4" />
            <span>Subir Primer Apunte</span>
          </Link>
        </div>
      )}

      {/* Botón inferior ver más */}
      {apuntes.length > 0 && (
        <div className="text-center mt-12">
          <Link
            href="/resumenes"
            className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 border-2 border-gray-200 hover:border-gray-300 text-gray-800 font-bold px-8 py-3.5 rounded-2xl transition-all shadow-xs text-sm"
          >
            <span>Ver todos los resúmenes y carreras</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </section>
  );
}
