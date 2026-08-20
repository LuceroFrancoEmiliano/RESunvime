'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import Navbar from '../../components/layout/Navbar/Navbar';
import Footer from '../../components/layout/Footer/Footer';
import { api } from '../../services/api';
import { Escuela, Carrera, Materia } from '../../types';
import {
  BookOpen,
  ChevronRight,
  Loader2
} from 'lucide-react';

export default function CarrerasPage() {
  const [escuelas, setEscuelas] = useState<Escuela[]>([]);
  const [carreras, setCarreras] = useState<Carrera[]>([]);
  const [materias, setMaterias] = useState<Materia[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSchool, setSelectedSchool] = useState<string>('salud');

  useEffect(() => {
    async function loadData() {
      try {
        const [escData, carrData, matData] = await Promise.all([
          api.getEscuelas(),
          api.getCarreras(),
          api.getMaterias()
        ]);
        setEscuelas(escData);
        setCarreras(carrData);
        setMaterias(matData);
        if (escData.length > 0) {
          setSelectedSchool(escData[0].colorKey);
        }
      } catch (e) {
        console.error('Error cargando catálogo académico:', e);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Escuelas visibles según el filtro seleccionado
  const visibleSchools = useMemo(() => {
    return escuelas.filter((esc) => esc.colorKey === selectedSchool);
  }, [escuelas, selectedSchool]);

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col justify-between">
      <Navbar />

      <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1">
        {/* Cabecera Principal */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
            Carreras por Escuela
          </h1>
          <p className="text-gray-500 text-xs sm:text-sm mt-1">
            Hacé click en cualquier carrera para ver sus materias y acceder a sus resúmenes.
          </p>
        </div>

        {/* Barra de Filtros por Escuela distribuidos horizontalmente */}
        <div className="grid grid-cols-2 sm:flex sm:items-stretch sm:w-full gap-2 mb-7">
          {escuelas.map((esc) => {
            const isSelected = selectedSchool === esc.colorKey;
            const isMedicina = esc.colorKey === 'medicina' || esc.nombre.toLowerCase().includes('medicina');

            return (
              <button
                key={esc.id_escuela}
                onClick={() => setSelectedSchool(esc.colorKey)}
                className={`flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer border text-center whitespace-nowrap ${
                  isMedicina ? 'sm:flex-none sm:px-5' : 'sm:flex-1'
                } ${
                  isSelected
                    ? `${esc.badgeBg} shadow-xs ring-2 ring-current/20 font-black`
                    : 'bg-white text-gray-600 hover:bg-gray-100 border-gray-200'
                } last:col-span-2 sm:last:col-span-1`}
              >
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: esc.hexColor }} />
                <span className="truncate">{esc.nombre.replace('Escuela de ', '')}</span>
              </button>
            );
          })}
        </div>

        {/* Loading o Listado de Escuelas */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <Loader2 className="w-8 h-8 animate-spin text-unvime-salud mb-3" />
            <p className="text-xs font-medium">Cargando oferta académica desde la base de datos...</p>
          </div>
        ) : (
          <div className="space-y-8">
            {visibleSchools.map((escuela) => {
              const carrerasEscuela = carreras.filter((carrera) => carrera.id_escuela === escuela.id_escuela);

              if (carrerasEscuela.length === 0) return null;

              return (
                <div key={`escuela-${escuela.id_escuela}`} className="space-y-3">
                  {/* Título Pequeño de la Escuela */}
                  <div className="flex items-center gap-2 pb-1.5 border-b border-gray-200">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: escuela.hexColor }}
                    />
                    <h2 className="text-xs sm:text-sm font-black text-gray-800 uppercase tracking-wider">
                      {escuela.nombre}
                    </h2>
                    <span className="text-[10px] font-bold text-gray-400">
                      ({carrerasEscuela.length} {carrerasEscuela.length === 1 ? 'carrera' : 'carreras'})
                    </span>
                  </div>

                  {/* Tarjetas Más Compactas en Grilla Responsive */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
                    {carrerasEscuela.map((carrera) => {
                      const materiasCarrera = materias.filter((m) => m.id_carrera === carrera.id_carrera);

                      return (
                        <Link
                          key={`carrera-${carrera.id_carrera}`}
                          href={`/carreras/${carrera.id_carrera}`}
                          className="bg-white rounded-xl p-3.5 border border-gray-200 hover:border-gray-300 shadow-2xs hover:shadow-md transition-all duration-150 hover:-translate-y-0.5 group flex flex-col justify-between overflow-hidden relative cursor-pointer"
                        >
                          {/* Barra superior de color */}
                          <div
                            className="h-1 w-full absolute top-0 left-0"
                            style={{ backgroundColor: escuela.hexColor }}
                          />

                          <div>
                            {/* Cabecera de la tarjeta compacta */}
                            <div className="flex items-center justify-between gap-1 mb-1.5 pt-0.5">
                              <span
                                className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded"
                                style={{ backgroundColor: escuela.bgLight, color: escuela.textColor }}
                              >
                                {escuela.colorKey}
                              </span>
                              <span className="text-[10px] font-bold text-gray-400">
                                {materiasCarrera.length} materias
                              </span>
                            </div>

                            {/* Nombre de la Carrera */}
                            <h3 className="font-black text-xs sm:text-sm text-gray-900 group-hover:text-unvime-salud transition-colors leading-snug mb-2 line-clamp-2">
                              {carrera.nombre}
                            </h3>

                            {/* Texto de las Materias adentro de la tarjeta */}
                            <div className="space-y-1 mb-3 bg-gray-50/80 p-2.5 rounded-lg border border-gray-100">
                              <p className="text-[9px] font-black text-gray-500 uppercase tracking-wider flex items-center gap-1">
                                <BookOpen className="w-2.5 h-2.5 text-unvime-salud" />
                                Materias:
                              </p>

                              <div className="space-y-0.5 pt-0.5">
                                {materiasCarrera.slice(0, 3).map((materia, idx) => (
                                  <div
                                    key={`carr-${carrera.id_carrera}-mat-${materia.id_materia ?? idx}`}
                                    className="flex items-center gap-1 text-[11px] text-gray-700 font-medium truncate leading-tight"
                                  >
                                    <span className="w-1 h-1 rounded-full bg-gray-400 shrink-0" />
                                    <span className="truncate">{materia.nombre}</span>
                                  </div>
                                ))}

                                {materiasCarrera.length > 3 && (
                                  <p className="text-[10px] font-bold text-unvime-salud pt-0.5">
                                    + {materiasCarrera.length - 3} más...
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Footer de la tarjeta */}
                          <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[11px] font-bold text-gray-600 group-hover:text-unvime-salud">
                            <span>Ver materias</span>
                            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
