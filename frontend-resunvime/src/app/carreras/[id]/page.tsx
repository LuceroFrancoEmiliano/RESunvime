'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Navbar from '../../../components/layout/Navbar/Navbar';
import Footer from '../../../components/layout/Footer/Footer';
import Badge from '../../../components/ui/Badge';
import SummaryCard from '../../../components/home/SummaryCard';
import { api } from '../../../services/api';
import { Apunte, Materia, Carrera, Escuela } from '../../../types';
import {
  GraduationCap,
  ArrowLeft,
  Calendar,
  BookOpen,
  Search,
  Layers,
  FileText,
  Clock,
  CheckCircle2,
  Filter,
  Sparkles,
  UploadCloud,
  ChevronRight,
  Bookmark,
  Check,
  X,
  MessageSquare,
  Flame,
  Award,
  Loader2
} from 'lucide-react';

export default function CarreraDetallePage() {
  const params = useParams();
  const rawId = params?.id;
  const carreraId = typeof rawId === 'string' && !isNaN(Number(rawId)) ? Number(rawId) : 1;

  const [carrera, setCarrera] = useState<Carrera | null>(null);
  const [escuela, setEscuela] = useState<Escuela | null>(null);
  const [materiasCarrera, setMateriasCarrera] = useState<Materia[]>([]);
  const [apuntesBackend, setApuntesBackend] = useState<Apunte[]>([]);
  const [loading, setLoading] = useState(true);

  // Cargar datos desde la base de datos
  useEffect(() => {
    async function loadCarreraData() {
      try {
        setLoading(true);
        const carr = await api.getCarreraPorId(carreraId);
        if (carr) {
          setCarrera(carr);
          const [esc, mats, aps] = await Promise.all([
            api.getEscuelaPorId(carr.id_escuela),
            api.getMateriasPorCarrera(carreraId),
            api.getApuntesPorCarrera(carreraId)
          ]);
          setEscuela(esc);
          setMateriasCarrera(mats);
          setApuntesBackend(aps);
        }
      } catch (err) {
        console.error('Error al cargar carrera:', err);
      } finally {
        setLoading(false);
      }
    }
    loadCarreraData();
  }, [carreraId]);

  // Años disponibles en el plan de estudio
  const aniosDisponibles = useMemo(() => {
    const anios = materiasCarrera.map((m) => m.anio_cursada);
    const unique = Array.from(new Set(anios)).sort((a, b) => a - b);
    return unique.length > 0 ? unique : [1, 2, 3, 4, 5];
  }, [materiasCarrera]);

  const [selectedAnio, setSelectedAnio] = useState<number>(1);
  const [selectedMateriaId, setSelectedMateriaId] = useState<number | null>(null);
  const [tipoDocFilter, setTipoDocFilter] = useState<string>('TODOS');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Sincronizar año cuando se carguen las materias
  useEffect(() => {
    if (aniosDisponibles.length > 0 && !aniosDisponibles.includes(selectedAnio)) {
      setSelectedAnio(aniosDisponibles[0]);
    }
  }, [aniosDisponibles, selectedAnio]);

  // Materias del año seleccionado por cuatrimestres
  const materiasPrimerCuatrimestre = useMemo(() => {
    return materiasCarrera.filter((m) => m.anio_cursada === selectedAnio && m.tipo_duracion === '1ER_CUATRIMESTRE');
  }, [materiasCarrera, selectedAnio]);

  const materiasSegundoCuatrimestre = useMemo(() => {
    return materiasCarrera.filter((m) => m.anio_cursada === selectedAnio && m.tipo_duracion === '2DO_CUATRIMESTRE');
  }, [materiasCarrera, selectedAnio]);

  const materiasAnuales = useMemo(() => {
    return materiasCarrera.filter((m) => m.anio_cursada === selectedAnio && m.tipo_duracion === 'ANUAL');
  }, [materiasCarrera, selectedAnio]);

  // Resúmenes filtrados para la carrera
  const resumenesCarrera = useMemo(() => {
    if (!carrera) return [];
    return apuntesBackend.filter((apunte) => {
      // Filtro por materia específica
      if (selectedMateriaId) {
        const mat = materiasCarrera.find((m) => m.id_materia === selectedMateriaId);
        if (mat) {
          const matchMatId = apunte.id_materia === selectedMateriaId;
          const matchMatName = apunte.materia_nombre.toLowerCase().includes(mat.nombre.toLowerCase()) ||
                               mat.nombre.toLowerCase().includes(apunte.materia_nombre.toLowerCase());
          if (!matchMatId && !matchMatName) return false;
        }
      }

      // Filtro por tipo de documento
      if (tipoDocFilter !== 'TODOS') {
        const tipoApunte = (apunte.tipo_documento || '').toUpperCase();
        if (tipoApunte !== tipoDocFilter) return false;
      }

      // Filtro por búsqueda rápida
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitulo = apunte.titulo.toLowerCase().includes(q);
        const matchMateria = apunte.materia_nombre.toLowerCase().includes(q);
        const matchDesc = (apunte.descripcion || '').toLowerCase().includes(q);
        const matchAutor = (apunte.autor_nombre || '').toLowerCase().includes(q);
        if (!matchTitulo && !matchMateria && !matchDesc && !matchAutor) return false;
      }

      return true;
    });
  }, [apuntesBackend, carrera, materiasCarrera, selectedMateriaId, tipoDocFilter, searchQuery]);

  // Cantidad total de apuntes para toda la carrera
  const totalApuntesCarrera = apuntesBackend.length;

  // Materia seleccionada actualmente (para el banner indicador)
  const selectedMateriaObj = useMemo(() => {
    if (!selectedMateriaId) return null;
    return materiasCarrera.find((m) => m.id_materia === selectedMateriaId) || null;
  }, [materiasCarrera, selectedMateriaId]);

  // Estilos de degradado dinámico según la escuela
  const escuelaGradientClass = useMemo(() => {
    switch (escuela?.colorKey) {
      case 'salud':
        return 'from-sky-500/15 via-sky-500/5 to-transparent border-sky-200/80';
      case 'economia':
        return 'from-orange-500/15 via-orange-500/5 to-transparent border-orange-200/80';
      case 'sociales':
        return 'from-fuchsia-500/15 via-fuchsia-500/5 to-transparent border-fuchsia-200/80';
      case 'ingenieria':
        return 'from-purple-500/15 via-purple-500/5 to-transparent border-purple-200/80';
      case 'medicina':
        return 'from-emerald-500/15 via-emerald-500/5 to-transparent border-emerald-200/80';
      default:
        return 'from-sky-500/15 via-sky-500/5 to-transparent border-sky-200/80';
    }
  }, [escuela?.colorKey]);

  if (loading || !carrera || !escuela) {
    return (
      <main className="min-h-screen bg-gray-50/60 flex flex-col justify-between">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center py-32 text-gray-400">
          <Loader2 className="w-10 h-10 animate-spin text-unvime-salud mb-4" />
          <p className="text-sm font-semibold text-gray-600">Cargando programa de estudio desde la base de datos...</p>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50/60 flex flex-col justify-between selection:bg-unvime-salud selection:text-white">
      <Navbar />

      <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1">
        
        {/* ========================================================================= */}
        {/* RETORNO Y BREADCRUMB ELEGANTE */}
        {/* ========================================================================= */}
        <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
          <Link
            href="/carreras"
            className="inline-flex items-center gap-2 text-xs font-bold text-gray-600 hover:text-unvime-dark bg-white px-4 py-2 rounded-2xl border border-gray-200/80 shadow-xs hover:shadow-sm transition-all group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Explorar todas las Carreras</span>
          </Link>

          <div className="flex items-center gap-2 text-xs text-gray-400 font-medium hidden sm:flex">
            <span>UNViMe</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span>{escuela.nombre}</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-bold text-gray-700 truncate max-w-[200px]">{carrera.nombre}</span>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* HERO BANNER DE LA CARRERA CON ESTÉTICA PREMIUM */}
        {/* ========================================================================= */}
        <div className={`relative overflow-hidden rounded-3xl sm:rounded-4xl p-6 sm:p-10 border bg-linear-to-br ${escuelaGradientClass} bg-white shadow-sm mb-10`}>
          {/* Luz ambiental decorativa de fondo */}
          <div
            className="absolute -right-16 -bottom-16 w-80 h-80 rounded-full blur-3xl opacity-20 pointer-events-none"
            style={{ backgroundColor: escuela.hexColor }}
          />

          <div
            className="h-2 w-full absolute top-0 left-0"
            style={{ backgroundColor: escuela.hexColor }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-3xl">
              <div className="flex items-center gap-2.5 flex-wrap">
                <Badge variant={escuela.colorKey} size="md">
                  {escuela.nombre}
                </Badge>
                <span className="inline-flex items-center gap-1 text-xs font-extrabold px-3 py-1 rounded-full bg-gray-900 text-white shadow-2xs">
                  <GraduationCap className="w-3.5 h-3.5 text-unvime-salud" />
                  <span>Plan de Estudio Oficial</span>
                </span>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/80 border border-gray-200/80 text-gray-600">
                  Villa Mercedes, San Luis
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-gray-900 leading-tight tracking-tight">
                {carrera.nombre}
              </h1>

              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                {escuela.descripcion} Accedé al cronograma de asignaturas por cuatrimestre y descargá los resúmenes, parciales y guías compartidos por la comunidad.
              </p>

              {/* Estadísticas clave en píldoras */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="bg-white/90 backdrop-blur-xs p-3.5 rounded-2xl border border-gray-200/80 shadow-2xs">
                  <div className="flex items-center gap-2 text-gray-400 mb-1">
                    <BookOpen className="w-3.5 h-3.5 text-unvime-salud" />
                    <span className="text-[11px] font-bold uppercase tracking-wider">Materias</span>
                  </div>
                  <p className="text-lg font-black text-gray-900">{materiasCarrera.length}</p>
                </div>

                <div className="bg-white/90 backdrop-blur-xs p-3.5 rounded-2xl border border-gray-200/80 shadow-2xs">
                  <div className="flex items-center gap-2 text-gray-400 mb-1">
                    <Calendar className="w-3.5 h-3.5 text-unvime-economia" />
                    <span className="text-[11px] font-bold uppercase tracking-wider">Duración</span>
                  </div>
                  <p className="text-lg font-black text-gray-900">{aniosDisponibles.length} Años</p>
                </div>

                <div className="bg-white/90 backdrop-blur-xs p-3.5 rounded-2xl border border-gray-200/80 shadow-2xs">
                  <div className="flex items-center gap-2 text-gray-400 mb-1">
                    <Layers className="w-3.5 h-3.5 text-unvime-ingenieria" />
                    <span className="text-[11px] font-bold uppercase tracking-wider">Apuntes</span>
                  </div>
                  <p className="text-lg font-black text-gray-900">{totalApuntesCarrera}</p>
                </div>

                <div className="bg-white/90 backdrop-blur-xs p-3.5 rounded-2xl border border-gray-200/80 shadow-2xs">
                  <div className="flex items-center gap-2 text-gray-400 mb-1">
                    <Award className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-[11px] font-bold uppercase tracking-wider">Nivel</span>
                  </div>
                  <p className="text-sm font-extrabold text-gray-900 truncate">Grado Univ.</p>
                </div>
              </div>
            </div>

            {/* CTA Lateral de Subida */}
            <div className="lg:w-72 shrink-0 bg-white p-5 rounded-3xl border border-gray-200 shadow-sm flex flex-col items-center text-center space-y-3">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-md"
                style={{ backgroundColor: escuela.hexColor }}
              >
                <UploadCloud className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-black text-gray-900">¿Tenés apuntes de esta carrera?</h3>
                <p className="text-xs text-gray-500 mt-1">
                  Compartí tus resúmenes con tus compañeros de la UNViMe.
                </p>
              </div>
              <Link
                href="/subir"
                className="w-full py-2.5 px-4 rounded-xl text-xs font-black text-white shadow-xs hover:shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                style={{ backgroundColor: escuela.hexColor }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Subir Resumen Ahora</span>
              </Link>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* NAVEGADOR DEL PLAN DE ESTUDIO INTERACTIVO POR AÑOS */}
        {/* ========================================================================= */}
        <div className="bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-8 border border-gray-200 shadow-sm mb-12 space-y-8">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-gray-100">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-xl bg-unvime-salud/10 text-unvime-salud">
                  <Calendar className="w-5 h-5" />
                </span>
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-gray-900">
                    Plan de Estudio por Año de Cursada
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Hacé click en cualquier materia para filtrar instantáneamente sus resúmenes y parciales.
                  </p>
                </div>
              </div>
            </div>

            {/* Selector de Años con tabs modernas y conteo */}
            <div className="flex gap-2 p-1.5 bg-gray-100/90 rounded-2xl overflow-x-auto max-w-full">
              {aniosDisponibles.map((anio) => {
                const isSelected = selectedAnio === anio;
                const countMateriasAnio = materiasCarrera.filter((m) => m.anio_cursada === anio).length;
                return (
                  <button
                    key={`anio-tab-${anio}`}
                    onClick={() => {
                      setSelectedAnio(anio);
                      setSelectedMateriaId(null);
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                      isSelected
                        ? 'bg-unvime-dark text-white shadow-sm scale-100'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-white/70'
                    }`}
                  >
                    <span>{anio}° Año</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-600'
                    }`}>
                      {countMateriasAnio}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grid de Columnas de Cuatrimestres */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Columna: 1° Cuatrimestre */}
            <div className="bg-sky-50/40 p-5 rounded-3xl border border-sky-100 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-sky-100">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-unvime-salud shadow-xs" />
                    <h3 className="text-xs font-black uppercase tracking-wider text-sky-950">
                      1° Cuatrimestre
                    </h3>
                  </div>
                  <span className="text-[11px] font-extrabold text-sky-700 bg-sky-100/80 px-2 py-0.5 rounded-lg">
                    {materiasPrimerCuatrimestre.length} materias
                  </span>
                </div>

                <div className="space-y-2.5">
                  {materiasPrimerCuatrimestre.length > 0 ? (
                    materiasPrimerCuatrimestre.map((materia) => {
                      const isSelected = selectedMateriaId === materia.id_materia;
                      return (
                        <button
                          key={materia.id_materia}
                          onClick={() => setSelectedMateriaId(isSelected ? null : materia.id_materia)}
                          className={`w-full p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 group ${
                            isSelected
                              ? 'bg-unvime-salud text-white border-unvime-salud shadow-md'
                              : 'bg-white border-gray-200/80 hover:border-unvime-salud/40 hover:shadow-xs text-gray-800'
                          }`}
                        >
                          <span className={`text-xs font-bold leading-snug line-clamp-2 ${isSelected ? 'text-white' : 'group-hover:text-unvime-salud'}`}>
                            {materia.nombre}
                          </span>
                          <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-xl shrink-0 transition-colors ${
                            isSelected
                              ? 'bg-white text-unvime-salud'
                              : 'bg-sky-50 text-sky-700 group-hover:bg-unvime-salud group-hover:text-white'
                          }`}>
                            {isSelected ? 'Filtrando' : 'Filtrar'}
                          </span>
                        </button>
                      );
                    })
                  ) : (
                    <div className="p-6 text-center text-xs text-gray-400 italic">
                      Sin materias registradas para este cuatrimestre.
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Columna: 2° Cuatrimestre */}
            <div className="bg-orange-50/40 p-5 rounded-3xl border border-orange-100 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-orange-100">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-unvime-economia shadow-xs" />
                    <h3 className="text-xs font-black uppercase tracking-wider text-orange-950">
                      2° Cuatrimestre
                    </h3>
                  </div>
                  <span className="text-[11px] font-extrabold text-orange-700 bg-orange-100/80 px-2 py-0.5 rounded-lg">
                    {materiasSegundoCuatrimestre.length} materias
                  </span>
                </div>

                <div className="space-y-2.5">
                  {materiasSegundoCuatrimestre.length > 0 ? (
                    materiasSegundoCuatrimestre.map((materia) => {
                      const isSelected = selectedMateriaId === materia.id_materia;
                      return (
                        <button
                          key={materia.id_materia}
                          onClick={() => setSelectedMateriaId(isSelected ? null : materia.id_materia)}
                          className={`w-full p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 group ${
                            isSelected
                              ? 'bg-unvime-economia text-white border-unvime-economia shadow-md'
                              : 'bg-white border-gray-200/80 hover:border-unvime-economia/40 hover:shadow-xs text-gray-800'
                          }`}
                        >
                          <span className={`text-xs font-bold leading-snug line-clamp-2 ${isSelected ? 'text-white' : 'group-hover:text-unvime-economia'}`}>
                            {materia.nombre}
                          </span>
                          <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-xl shrink-0 transition-colors ${
                            isSelected
                              ? 'bg-white text-unvime-economia'
                              : 'bg-orange-50 text-orange-700 group-hover:bg-unvime-economia group-hover:text-white'
                          }`}>
                            {isSelected ? 'Filtrando' : 'Filtrar'}
                          </span>
                        </button>
                      );
                    })
                  ) : (
                    <div className="p-6 text-center text-xs text-gray-400 italic">
                      Sin materias registradas para este cuatrimestre.
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Columna: Régimen Anual */}
            <div className="bg-emerald-50/40 p-5 rounded-3xl border border-emerald-100 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-emerald-100">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-500 shadow-xs" />
                    <h3 className="text-xs font-black uppercase tracking-wider text-emerald-950">
                      Régimen Anual
                    </h3>
                  </div>
                  <span className="text-[11px] font-extrabold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-lg">
                    {materiasAnuales.length} materias
                  </span>
                </div>

                <div className="space-y-2.5">
                  {materiasAnuales.length > 0 ? (
                    materiasAnuales.map((materia) => {
                      const isSelected = selectedMateriaId === materia.id_materia;
                      return (
                        <button
                          key={materia.id_materia}
                          onClick={() => setSelectedMateriaId(isSelected ? null : materia.id_materia)}
                          className={`w-full p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 group ${
                            isSelected
                              ? 'bg-emerald-600 text-white border-emerald-600 shadow-md'
                              : 'bg-white border-gray-200/80 hover:border-emerald-500/40 hover:shadow-xs text-gray-800'
                          }`}
                        >
                          <span className={`text-xs font-bold leading-snug line-clamp-2 ${isSelected ? 'text-white' : 'group-hover:text-emerald-700'}`}>
                            {materia.nombre}
                          </span>
                          <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-xl shrink-0 transition-colors ${
                            isSelected
                              ? 'bg-white text-emerald-700'
                              : 'bg-emerald-50 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white'
                          }`}>
                            {isSelected ? 'Filtrando' : 'Filtrar'}
                          </span>
                        </button>
                      );
                    })
                  ) : (
                    <div className="p-6 text-center text-xs text-gray-400 italic">
                      Sin materias anuales en este año.
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ========================================================================= */}
        {/* SECCIÓN DE RESÚMENES DE LA CARRERA CON BARRA DE FILTROS AVANZADA */}
        {/* ========================================================================= */}
        <div className="space-y-6">
          
          {/* Header de la sección de apuntes */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-gray-900 flex items-center gap-2.5">
                <span className="p-2 rounded-xl bg-unvime-salud text-white shadow-2xs">
                  <Layers className="w-5 h-5" />
                </span>
                <span>Resúmenes y Material de Estudio</span>
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Explorá documentos verificados por estudiantes de la carrera.
              </p>
            </div>

            {/* Buscador de Apuntes */}
            <div className="relative md:w-80">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por título, materia o autor..."
                className="w-full pl-10 pr-10 py-2.5 rounded-2xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-unvime-salud/40 bg-white shadow-2xs"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Filtros rápidos por Tipo de Documento */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {[
              { label: 'Todos los Tipos', value: 'TODOS' },
              { label: 'Resúmenes', value: 'RESUMEN' },
              { label: 'Exámenes y Parciales', value: 'EXAMEN' },
              { label: 'Guías de Estudio', value: 'GUIA' },
              { label: 'Trabajos Prácticos', value: 'PRACTICO' }
            ].map((tab) => {
              const isSelected = tipoDocFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  onClick={() => setTipoDocFilter(tab.value)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-unvime-dark text-white shadow-xs'
                      : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200/70'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Banner indicador de filtro activo por materia */}
          {selectedMateriaObj && (
            <div className="bg-sky-50 border border-sky-200/80 p-3.5 rounded-2xl flex items-center justify-between gap-3 animate-in fade-in">
              <div className="flex items-center gap-2 text-xs text-sky-950 font-bold">
                <span className="w-2 h-2 rounded-full bg-unvime-salud" />
                <span>Filtrando por materia:</span>
                <span className="underline decoration-unvime-salud font-extrabold">{selectedMateriaObj.nombre}</span>
                <span className="text-[11px] text-sky-700 bg-sky-100 px-2 py-0.5 rounded-md">
                  {resumenesCarrera.length} encontrados
                </span>
              </div>
              <button
                onClick={() => setSelectedMateriaId(null)}
                className="inline-flex items-center gap-1 text-xs font-black text-sky-700 hover:text-sky-950 bg-white px-2.5 py-1 rounded-lg border border-sky-200 shadow-2xs transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Quitar filtro</span>
              </button>
            </div>
          )}

          {/* Listado de tarjetas de resúmenes */}
          {resumenesCarrera.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resumenesCarrera.map((apunte) => (
                <SummaryCard key={apunte.id_apunte} apunte={apunte} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-12 text-center border border-gray-200 shadow-2xs space-y-4 max-w-xl mx-auto">
              <div className="w-16 h-16 rounded-2xl bg-sky-50 text-unvime-salud flex items-center justify-center mx-auto shadow-inner">
                <BookOpen className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-base font-black text-gray-900">
                  No hay resúmenes disponibles para este filtro
                </h3>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                  {selectedMateriaObj
                    ? `Todavía no se cargaron apuntes para "${selectedMateriaObj.nombre}". ¡Sé el primero en compartir uno!`
                    : 'Probá seleccionando otro año, materia o modificando la búsqueda.'}
                </p>
              </div>

              <div className="flex items-center justify-center gap-3 pt-2">
                {(selectedMateriaId || searchQuery || tipoDocFilter !== 'TODOS') && (
                  <button
                    onClick={() => {
                      setSelectedMateriaId(null);
                      setSearchQuery('');
                      setTipoDocFilter('TODOS');
                    }}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer"
                  >
                    Restablecer Filtros
                  </button>
                )}
                <Link
                  href="/subir"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-unvime-salud hover:bg-sky-600 text-white rounded-xl text-xs font-black shadow-xs hover:shadow-md transition-all"
                >
                  <UploadCloud className="w-4 h-4" />
                  <span>Subir Apunte</span>
                </Link>
              </div>
            </div>
          )}

        </div>

      </div>

      <Footer />
    </main>
  );
}
