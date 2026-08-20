'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import Navbar from '../../components/layout/Navbar/Navbar';
import Footer from '../../components/layout/Footer/Footer';
import Badge from '../../components/ui/Badge';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { useDebounce } from '../../hooks/useDebounce';
import { TemaForo, Escuela, Carrera, Materia } from '../../types';
import {
  MessageSquare,
  Search,
  Filter,
  ThumbsUp,
  MessageCircle,
  Plus,
  ArrowRight,
  GraduationCap,
  Calendar,
  BookOpen,
  X,
  Sparkles,
  User,
  Tag,
  Send,
  HelpCircle,
  Loader2
} from 'lucide-react';

export default function ForoPage() {
  const { isAuthenticated, usuario } = useAuth();
  const [escuelas, setEscuelas] = useState<Escuela[]>([]);
  const [carreras, setCarreras] = useState<Carrera[]>([]);
  const [materias, setMaterias] = useState<Materia[]>([]);
  const [selectedEscuela, setSelectedEscuela] = useState<string>('todas');
  const [selectedCarreraId, setSelectedCarreraId] = useState<number | null>(null);
  const [selectedMateriaId, setSelectedMateriaId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearchQuery = useDebounce(searchQuery, 250);
  const [showNewThreadModal, setShowNewThreadModal] = useState(false);
  const [loading, setLoading] = useState(true);

  // Formulario nuevo tema
  const [nuevoTitulo, setNuevoTitulo] = useState('');
  const [nuevoCuerpo, setNuevoCuerpo] = useState('');
  const [nuevaMateria, setNuevaMateria] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('Parcial');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [temas, setTemas] = useState<TemaForo[]>([]);

  const tagOptions = ['Parcial', 'Examen Final', 'TP / Laboratorio', 'Consulta Cátedra', 'Grupo de Estudio'];

  // Cargar datos desde la API real del backend
  useEffect(() => {
    async function loadData() {
      try {
        const [temasData, escData, carrData, matData] = await Promise.all([
          api.getTemasForo(),
          api.getEscuelas(),
          api.getCarreras(),
          api.getMaterias()
        ]);
        setTemas(temasData || []);
        setEscuelas(escData || []);
        setCarreras(carrData || []);
        setMaterias(matData || []);
      } catch (err) {
        console.error('Error cargando datos del foro:', err);
        setTemas([]);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const filteredTemas = useMemo(() => {
    return temas.filter((t) => {
      if (selectedEscuela !== 'todas' && t.escuela_color && t.escuela_color !== selectedEscuela) {
        return false;
      }

      if (selectedCarreraId) {
        const car = carreras.find((c) => c.id_carrera === selectedCarreraId);
        if (car && !t.autor_carrera?.toLowerCase().includes(car.nombre.toLowerCase().slice(0, 8))) {
          return false;
        }
      }

      if (selectedMateriaId) {
        const mat = materias.find((m) => m.id_materia === selectedMateriaId);
        if (mat && t.materia_relacionada && !t.materia_relacionada.toLowerCase().includes(mat.nombre.toLowerCase())) {
          return false;
        }
      }

      if (debouncedSearchQuery.trim()) {
        const q = debouncedSearchQuery.toLowerCase();
        const matchTitle = t.titulo.toLowerCase().includes(q);
        const matchBody = t.cuerpo.toLowerCase().includes(q);
        const matchMateria = t.materia_relacionada ? t.materia_relacionada.toLowerCase().includes(q) : false;
        const matchAutor = t.autor_nombre ? t.autor_nombre.toLowerCase().includes(q) : false;
        if (!matchTitle && !matchBody && !matchMateria && !matchAutor) return false;
      }

      return true;
    });
  }, [temas, selectedEscuela, selectedCarreraId, selectedMateriaId, debouncedSearchQuery, carreras, materias]);

  const handleCreateThread = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nuevoTitulo.trim() || !nuevoCuerpo.trim()) return;

    setIsSubmitting(true);
    const idUsuario = usuario?.id_usuario || 1;

    try {
      // Guardar en la base de datos a través del backend
      await api.crearTemaForo({
        titulo: nuevoTitulo.trim(),
        cuerpo: nuevoCuerpo.trim(),
        idUsuario: idUsuario,
        materiaRelacionada: nuevaMateria.trim() || 'General'
      });

      // Actualizar estado local
      const nuevoTema: TemaForo = {
        id_tema: Date.now(),
        titulo: nuevoTitulo.trim(),
        cuerpo: nuevoCuerpo.trim(),
        id_usuario: idUsuario,
        autor_nombre: `${usuario?.nombre || 'Franco'} ${usuario?.apellido || 'Lucero'}`,
        autor_carrera: usuario?.carrera_nombre || 'Ingeniería en Sistemas de Información',
        escuela_color: 'ingenieria',
        materia_relacionada: nuevaMateria || 'General',
        fecha_creacion: 'Recién publicado',
        respuestas_count: 0,
        votos_positivos: 1,
        etiquetas: [selectedTag, 'UNViMe'],
        comentarios: []
      };

      setTemas([nuevoTema, ...temas]);
      setNuevoTitulo('');
      setNuevoCuerpo('');
      setNuevaMateria('');
      setShowNewThreadModal(false);
    } catch (err: any) {
      console.error('Error al guardar tema en servidor:', err);
      // Fallback local
      setShowNewThreadModal(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetFilters = () => {
    setSelectedEscuela('todas');
    setSelectedCarreraId(null);
    setSelectedMateriaId(null);
    setSearchQuery('');
  };

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col justify-between">
      <Navbar />

      <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1">
        {/* Cabecera y Botón Nuevo Tema */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              Foro Estudiantil UNViMe
            </h1>
            <p className="text-gray-500 text-xs sm:text-sm mt-0.5">
              Preguntas de parciales, consultas de cátedra, grupos de estudio y avisos universitarios.
            </p>
          </div>

          <button
            onClick={() => setShowNewThreadModal(true)}
            className="inline-flex items-center justify-center gap-2 bg-unvime-dark hover:bg-gray-800 text-white font-bold px-5 py-3 rounded-xl transition-all shadow-md text-xs sm:text-sm cursor-pointer shrink-0 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Crear Tema de Conversación</span>
          </button>
        </div>

        {/* Panel de Filtros Multicriterio */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200 shadow-xs mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
            {/* 1. Escuela */}
            <div>
              <label className="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1">
                Escuela
              </label>
              <select
                value={selectedEscuela}
                onChange={(e) => {
                  setSelectedEscuela(e.target.value);
                  setSelectedCarreraId(null);
                  setSelectedMateriaId(null);
                }}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-unvime-salud/40 bg-gray-50/50"
              >
                <option value="todas">-- Todas las Escuelas --</option>
                {escuelas.map((e) => (
                  <option key={e.id_escuela} value={e.colorKey}>
                    {e.nombre.replace('Escuela de ', '')}
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Carrera */}
            <div>
              <label className="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1">
                Carrera
              </label>
              <select
                value={selectedCarreraId || ''}
                onChange={(e) => {
                  setSelectedCarreraId(e.target.value ? Number(e.target.value) : null);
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

            {/* 3. Materia */}
            <div>
              <label className="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1">
                Materia
              </label>
              <select
                value={selectedMateriaId || ''}
                onChange={(e) => setSelectedMateriaId(e.target.value ? Number(e.target.value) : null)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-unvime-salud/40 bg-gray-50/50"
              >
                <option value="">-- Todas las Materias --</option>
                {materias.map((m) => (
                  <option key={m.id_materia} value={m.id_materia}>
                    {m.nombre} ({m.anio_cursada}° Año)
                  </option>
                ))}
              </select>
            </div>

            {/* 4. Buscador */}
            <div className="relative">
              <label className="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1">
                Buscar Debate
              </label>
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Ej: Parcial, Gómez, Final..."
                  className="w-full pl-8 pr-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-unvime-salud/40"
                />
              </div>
            </div>
          </div>

          {/* Reset filters */}
          {(selectedEscuela !== 'todas' || selectedCarreraId || selectedMateriaId || searchQuery) && (
            <div className="mt-3 pt-3 border-t border-gray-100 flex justify-end">
              <button
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-red-600 hover:text-red-700 cursor-pointer"
              >
                <X className="w-3 h-3" />
                <span>Limpiar filtros</span>
              </button>
            </div>
          )}
        </div>

        {/* Lista de Debates */}
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-gray-500">
              Mostrando {filteredTemas.length} {filteredTemas.length === 1 ? 'tema de discusión' : 'temas de discusión'}
            </span>
            <span className="text-xs text-gray-400">
              Hacé click en cualquier tema para leer las respuestas y comentar
            </span>
          </div>

          {filteredTemas.length > 0 ? (
            filteredTemas.map((tema, index) => (
              <Link
                key={`tema-${tema.id_tema ?? index}`}
                href={`/foro/${tema.id_tema || 1}`}
                className="block bg-white rounded-2xl p-5 sm:p-6 border border-gray-200/90 shadow-2xs hover:shadow-md hover:border-gray-300 transition-all group"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant={tema.escuela_color || 'ingenieria'} size="sm">
                      {tema.autor_carrera}
                    </Badge>
                    {tema.materia_relacionada && (
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-gray-100 text-gray-700">
                        {tema.materia_relacionada}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-gray-400 font-medium shrink-0">
                    {tema.fecha_creacion}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-black text-gray-900 group-hover:text-unvime-salud transition-colors mb-2 leading-snug">
                  {tema.titulo}
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 line-clamp-2 leading-relaxed mb-4">
                  {tema.cuerpo}
                </p>

                {/* Etiquetas */}
                {tema.etiquetas && (
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {tema.etiquetas.map((tag, idx) => (
                      <span
                        key={`tag-${tema.id_tema ?? index}-${idx}-${tag}`}
                        className="text-[10px] font-semibold bg-sky-50 text-sky-700 px-2 py-0.5 rounded-md"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Footer de la tarjeta */}
                <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-linear-to-tr from-unvime-salud to-unvime-ingenieria text-white flex items-center justify-center font-bold text-[10px]">
                      {tema.autor_nombre ? tema.autor_nombre[0] : 'U'}
                    </div>
                    <span className="font-bold text-gray-700">{tema.autor_nombre}</span>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1 font-bold text-unvime-economia">
                      <ThumbsUp className="w-3.5 h-3.5" />
                      {tema.votos_positivos}
                    </span>
                    <span className="flex items-center gap-1 font-bold text-unvime-salud">
                      <MessageCircle className="w-3.5 h-3.5" />
                      {tema.respuestas_count || tema.comentarios?.length || 0} respuestas
                    </span>
                    <span className="inline-flex items-center gap-1 text-unvime-dark font-bold group-hover:translate-x-1 transition-transform">
                      <span>Ver debate</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="bg-white rounded-3xl p-10 text-center border border-gray-200">
              <MessageSquare className="w-10 h-10 text-gray-300 mx-auto mb-2" />
              <p className="font-bold text-gray-700 text-sm">No se encontraron temas para este filtro</p>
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

      {/* Modal Rediseñado para Iniciar Conversación */}
      {showNewThreadModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border border-gray-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="bg-linear-to-r from-unvime-dark to-gray-800 p-5 px-6 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-unvime-salud text-white flex items-center justify-center font-bold">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-black">Iniciar Nuevo Debate</h2>
                  <p className="text-[11px] text-gray-300">Publicá tu consulta en la base de datos institucional</p>
                </div>
              </div>

              <button
                onClick={() => setShowNewThreadModal(false)}
                className="p-1 rounded-lg hover:bg-white/10 text-gray-300 hover:text-white cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-7">
              {!isAuthenticated ? (
                <div className="text-center py-6">
                  <p className="text-xs text-gray-600 mb-4">
                    Para publicar temas en el foro necesitás identificarte con tu cuenta estudiantil UNViMe.
                  </p>
                  <div className="flex flex-col gap-2">
                    <Link
                      href="/login"
                      className="w-full py-3 bg-unvime-dark hover:bg-gray-800 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2"
                    >
                      <span>Iniciar Sesión</span>
                    </Link>
                    <Link
                      href="/login?mode=register"
                      className="w-full py-2.5 bg-sky-50 hover:bg-sky-100 text-sky-800 rounded-xl font-bold text-xs border border-sky-200 flex items-center justify-center gap-2"
                    >
                      <span>Crear Cuenta Nueva</span>
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleCreateThread} className="space-y-4">
                  {/* Selector de Categorías */}
                  <div>
                    <label className="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-2 flex items-center gap-1">
                      <Tag className="w-3 h-3 text-unvime-salud" />
                      <span>Categoría del Debate</span>
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {tagOptions.map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => setSelectedTag(tag)}
                          className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                            selectedTag === tag
                              ? 'bg-unvime-salud text-white shadow-xs'
                              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Título */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Título de la Pregunta *</label>
                    <input
                      type="text"
                      required
                      value={nuevoTitulo}
                      onChange={(e) => setNuevoTitulo(e.target.value)}
                      placeholder="Ej: ¿Alguien tiene modelos del 2do parcial de Álgebra Lineal?"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-unvime-salud/40 font-medium"
                    />
                  </div>

                  {/* Materia Relacionada */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Materia Relacionada (Opcional)</label>
                    <input
                      type="text"
                      value={nuevaMateria}
                      onChange={(e) => setNuevaMateria(e.target.value)}
                      placeholder="Ej: Álgebra Lineal, Anatomía I, Microeconomía..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-unvime-salud/40"
                    />
                  </div>

                  {/* Mensaje */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Detalle de tu Consulta *</label>
                    <textarea
                      rows={4}
                      required
                      value={nuevoCuerpo}
                      onChange={(e) => setNuevoCuerpo(e.target.value)}
                      placeholder="Escribí aquí el contexto de tu duda, qué temas necesitás repasar o qué dudas tenés..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-unvime-salud/40 resize-none"
                    />
                  </div>

                  {/* Botones */}
                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-[11px] text-gray-400">
                      Publicando como <strong>{usuario?.nombre} {usuario?.apellido}</strong>
                    </span>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setShowNewThreadModal(false)}
                        className="px-4 py-2 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-100"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-black bg-unvime-dark hover:bg-gray-800 text-white shadow-md cursor-pointer transition-all disabled:opacity-50"
                      >
                        {isSubmitting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                        <span>Publicar Debate</span>
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
