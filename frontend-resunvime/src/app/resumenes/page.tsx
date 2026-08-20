'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import Navbar from '../../components/layout/Navbar/Navbar';
import Footer from '../../components/layout/Footer/Footer';
import SummaryCard from '../../components/home/SummaryCard';
import { api } from '../../services/api';
import { useDebounce } from '../../hooks/useDebounce';
import { Apunte, Carrera, Materia } from '../../types';
import {
  FileText,
  Search,
  Filter,
  GraduationCap,
  Calendar,
  BookOpen,
  X,
  Layers,
  Sparkles,
  Plus,
  Loader2
} from 'lucide-react';

export default function ResumenesPage() {
  const [apuntes, setApuntes] = useState<Apunte[]>([]);
  const [carreras, setCarreras] = useState<Carrera[]>([]);
  const [materias, setMaterias] = useState<Materia[]>([]);
  const [selectedCarreraId, setSelectedCarreraId] = useState<number | null>(null);
  const [selectedAnio, setSelectedAnio] = useState<number | null>(null);
  const [selectedMateriaId, setSelectedMateriaId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearchQuery = useDebounce(searchQuery, 250);
  const [tipoDocFilter, setTipoDocFilter] = useState<'TODOS' | 'RESUMEN' | 'EXAMEN' | 'GUIA'>('TODOS');
  const [loading, setLoading] = useState(true);

  // Cargar datos desde el backend
  useEffect(() => {
    async function loadData() {
      try {
        const [apuntesData, carrerasData, materiasData] = await Promise.all([
          api.getApuntes(),
          api.getCarreras(),
          api.getMaterias()
        ]);
        setApuntes(apuntesData || []);
        setCarreras(carrerasData || []);
        setMaterias(materiasData || []);
      } catch (e) {
        console.error('Error cargando datos de resúmenes:', e);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Materias disponibles según la carrera y el año seleccionado
  const materiasDisponibles = useMemo(() => {
    return materias.filter((m) => {
      if (selectedCarreraId && m.id_carrera !== selectedCarreraId) return false;
      if (selectedAnio && m.anio_cursada !== selectedAnio) return false;
      return true;
    });
  }, [materias, selectedCarreraId, selectedAnio]);

  // Lista de años disponibles para la carrera seleccionada
  const aniosDisponibles = useMemo(() => {
    if (!selectedCarreraId) return [1, 2, 3, 4, 5];
    const anios = materias
      .filter((m) => m.id_carrera === selectedCarreraId)
      .map((m) => m.anio_cursada);
    const unique = Array.from(new Set(anios)).sort((a, b) => a - b);
    return unique.length > 0 ? unique : [1, 2, 3, 4, 5];
  }, [materias, selectedCarreraId]);

  // Filtrar resúmenes por Carrera, Año, Materia, Tipo de Documento y Búsqueda Rápida
  const filteredSummaries = useMemo(() => {
    const targetCarrera = carreras.find((c) => c.id_carrera === selectedCarreraId);
    const targetMateria = materias.find((m) => m.id_materia === selectedMateriaId);

    return apuntes.filter((apunte) => {
      // 1. Búsqueda rápida con debounce
      if (debouncedSearchQuery.trim()) {
        const q = debouncedSearchQuery.toLowerCase();
        const matchTitle = apunte.titulo?.toLowerCase().includes(q);
        const matchMateria = apunte.materia_nombre?.toLowerCase().includes(q);
        const matchCarrera = apunte.carrera_nombre?.toLowerCase().includes(q);
        const matchAutor = apunte.autor_nombre?.toLowerCase().includes(q);
        if (!matchTitle && !matchMateria && !matchCarrera && !matchAutor) return false;
      }

      // 2. Filtro de Tipo de Documento
      if (tipoDocFilter !== 'TODOS' && apunte.tipo_documento !== tipoDocFilter) {
        return false;
      }

      // Buscar metadata de la materia del apunte en el catálogo para validar año y carrera
      const apunteMat = materias.find((m) =>
        (apunte.id_materia && m.id_materia === apunte.id_materia) ||
        (apunte.materia_nombre && m.nombre.trim().toLowerCase() === apunte.materia_nombre.trim().toLowerCase()) ||
        (apunte.materia_nombre && m.nombre.toLowerCase().includes(apunte.materia_nombre.toLowerCase()))
      );

      // 3. Filtro por Carrera
      if (selectedCarreraId && targetCarrera) {
        const carreraName = targetCarrera.nombre.toLowerCase();
        const apunteCarrera = apunte.carrera_nombre ? apunte.carrera_nombre.toLowerCase() : '';
        const matchCarreraName = apunteCarrera.includes(carreraName) || carreraName.includes(apunteCarrera);
        const matchMateriaCarrera = apunteMat ? apunteMat.id_carrera === selectedCarreraId : false;

        if (!matchCarreraName && !matchMateriaCarrera) {
          return false;
        }
      }

      // 4. Filtro por Año de Cursada
      if (selectedAnio) {
        if (apunteMat) {
          if (apunteMat.anio_cursada !== selectedAnio) {
            return false;
          }
        }
      }

      // 5. Filtro por Materia
      if (selectedMateriaId && targetMateria) {
        const matchId = apunte.id_materia && apunte.id_materia === selectedMateriaId;
        const targetMatName = targetMateria.nombre.toLowerCase();
        const apunteMatName = apunte.materia_nombre ? apunte.materia_nombre.toLowerCase() : '';
        const matchName = apunteMatName.includes(targetMatName) || targetMatName.includes(apunteMatName);

        if (!matchId && !matchName) {
          return false;
        }
      }

      return true;
    });
  }, [apuntes, debouncedSearchQuery, tipoDocFilter, selectedCarreraId, selectedAnio, selectedMateriaId, carreras, materias]);

  const handleResetFilters = () => {
    setSelectedCarreraId(null);
    setSelectedAnio(null);
    setSelectedMateriaId(null);
    setSearchQuery('');
    setTipoDocFilter('TODOS');
  };

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col justify-between">
      <Navbar />

      <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1">
        {/* Cabecera con Botón de Añadir Resumen */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              Explorar Resúmenes
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/subir"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-unvime-economia hover:bg-orange-600 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Añadir Resumen</span>
            </Link>
          </div>
        </div>

        {/* Panel de Filtros Compacto */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200 shadow-xs mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
            {/* 1. Carrera */}
            <div>
              <label className="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1 flex items-center gap-1">
                <GraduationCap className="w-3 h-3 text-unvime-salud" />
                <span>Carrera</span>
              </label>
              <select
                value={selectedCarreraId || ''}
                onChange={(e) => {
                  const val = e.target.value ? Number(e.target.value) : null;
                  setSelectedCarreraId(val);
                  setSelectedMateriaId(null);
                }}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-unvime-salud/40 bg-gray-50/50"
              >
                <option value="">-- Todas las Carreras --</option>
                {carreras.map((c) => (
                  <option key={c.id_carrera} value={c.id_carrera}>
                    {c.nombre}
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Año */}
            <div>
              <label className="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1 flex items-center gap-1">
                <Calendar className="w-3 h-3 text-unvime-economia" />
                <span>Año de Cursada</span>
              </label>
              <div className="flex gap-1">
                <button
                  onClick={() => {
                    setSelectedAnio(null);
                    setSelectedMateriaId(null);
                  }}
                  className={`px-2.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    selectedAnio === null ? 'bg-unvime-dark text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Todos
                </button>
                {aniosDisponibles.map((a) => (
                  <button
                    key={a}
                    onClick={() => {
                      setSelectedAnio(a);
                      setSelectedMateriaId(null);
                    }}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      selectedAnio === a ? 'bg-unvime-economia text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {a}°
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Materia */}
            <div>
              <label className="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1 flex items-center gap-1">
                <BookOpen className="w-3 h-3 text-unvime-ingenieria" />
                <span>Materia</span>
              </label>
              <select
                value={selectedMateriaId || ''}
                onChange={(e) => setSelectedMateriaId(e.target.value ? Number(e.target.value) : null)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-unvime-salud/40 bg-gray-50/50"
              >
                <option value="">-- Todas las Materias --</option>
                {materiasDisponibles.map((m) => (
                  <option key={m.id_materia} value={m.id_materia}>
                    {m.nombre} ({m.tipo_duracion === 'ANUAL' ? 'Anual' : m.tipo_duracion === '1ER_CUATRIMESTRE' ? '1° Cuatr.' : '2° Cuatr.'})
                  </option>
                ))}
              </select>
            </div>

            {/* 4. Buscador */}
            <div className="relative">
              <label className="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1">
                Búsqueda Rápida
              </label>
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Ej: Álgebra, Final..."
                  className="w-full pl-8 pr-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-unvime-salud/40"
                />
              </div>
            </div>
          </div>

          {/* Sub-barra */}
          <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-1">
              {(['TODOS', 'RESUMEN', 'EXAMEN', 'GUIA'] as const).map((tipo) => (
                <button
                  key={tipo}
                  onClick={() => setTipoDocFilter(tipo)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                    tipoDocFilter === tipo
                      ? 'bg-unvime-salud text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {tipo === 'TODOS' ? 'Todos' : tipo}
                </button>
              ))}
            </div>

            {(selectedCarreraId || selectedAnio || selectedMateriaId || searchQuery || tipoDocFilter !== 'TODOS') && (
              <button
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-red-600 hover:text-red-700 cursor-pointer"
              >
                <X className="w-3 h-3" />
                <span>Limpiar filtros</span>
              </button>
            )}
          </div>
        </div>

        {/* Listado de Resultados */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-black text-gray-900 flex items-center gap-2">
              <Layers className="w-4 h-4 text-unvime-salud" />
              <span>Apuntes encontrados</span>
            </h2>
            <span className="text-xs text-gray-400">
              Hacé click en cualquier tarjeta para previsualizar
            </span>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 text-gray-400">
              <Loader2 className="w-8 h-8 animate-spin text-unvime-salud mb-3" />
              <p className="text-xs font-medium">Cargando biblioteca de apuntes desde la base de datos...</p>
            </div>
          ) : filteredSummaries.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredSummaries.map((apunte, index) => (
                <SummaryCard key={`apunte-${apunte.id_apunte ?? index}`} apunte={apunte} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-10 text-center border border-gray-200">
              <BookOpen className="w-10 h-10 text-gray-300 mx-auto mb-2" />
              <p className="font-bold text-gray-700 text-sm">No se encontraron resúmenes para este filtro</p>
              <button
                onClick={handleResetFilters}
                className="mt-3 px-4 py-1.5 bg-unvime-dark text-white rounded-xl text-xs font-bold cursor-pointer hover:bg-gray-800"
              >
                Restablecer Filtros
              </button>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
}
