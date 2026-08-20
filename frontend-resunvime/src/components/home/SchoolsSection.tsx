'use client';

import React, { useEffect, useState } from 'react';
import SchoolCard from './SchoolCard';
import { api } from '../../services/api';
import { Escuela } from '../../types';
import { Compass, Loader2 } from 'lucide-react';

export default function SchoolsSection() {
  const [escuelas, setEscuelas] = useState<Escuela[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSchools() {
      try {
        const data = await api.getEscuelas();
        setEscuelas(data);
      } catch (err) {
        console.error('Error cargando escuelas:', err);
      } finally {
        setLoading(false);
      }
    }
    loadSchools();
  }, []);

  return (
    <section id="escuelas" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6 sm:pt-10 sm:pb-8 lg:pt-10 lg:pb-8">
      {/* Cabecera de Sección */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
        <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight mb-4">
          Explorá por Escuelas Universitarias
        </h2>

        <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
          Accedé directamente a los programas de estudio, materias y material colaborativo de cada una de las escuelas oficiales de la UNViMe.
        </p>
      </div>

      {/* Grid con las Escuelas desde la Base de Datos */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-16 text-gray-400">
          <Loader2 className="w-8 h-8 animate-spin text-unvime-salud mb-3" />
          <p className="text-xs font-medium">Cargando escuelas desde la base de datos...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {escuelas.map((escuela) => (
            <SchoolCard key={escuela.id_escuela} escuela={escuela} />
          ))}
        </div>
      )}
    </section>
  );
}
