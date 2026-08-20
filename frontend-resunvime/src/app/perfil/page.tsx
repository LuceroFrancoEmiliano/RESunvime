'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '../../components/layout/Navbar/Navbar';
import Footer from '../../components/layout/Footer/Footer';
import SummaryCard from '../../components/home/SummaryCard';
import Badge from '../../components/ui/Badge';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { Apunte, TemaForo } from '../../types';
import {
  User,
  GraduationCap,
  Mail,
  Calendar,
  UploadCloud,
  ThumbsUp,
  Download,
  FileText,
  ShieldCheck,
  LogIn,
  Plus,
  MessageSquare,
  Edit,
  Trash2,
  X,
  Check,
  Eye,
  ArrowRight,
  MessageCircle,
  FileCode,
  Loader2
} from 'lucide-react';

export default function PerfilPage() {
  const router = useRouter();
  const { usuario, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState<'resumenes' | 'foro'>('resumenes');

  // Estado de los resúmenes del usuario
  const [misApuntes, setMisApuntes] = useState<Apunte[]>([]);

  // Estado de los temas del foro del usuario
  const [misTemasForo, setMisTemasForo] = useState<TemaForo[]>([]);

  // Modal de edición de resumen
  const [editingApunte, setEditingApunte] = useState<Apunte | null>(null);
  const [editTitulo, setEditTitulo] = useState('');
  const [editDescripcion, setEditDescripcion] = useState('');
  const [editMateria, setEditMateria] = useState('');
  const [editTipoDoc, setEditTipoDoc] = useState<'RESUMEN' | 'EXAMEN' | 'GUIA' | 'PRACTICO'>('RESUMEN');
  const [newFileName, setNewFileName] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Estados de burbujas de confirmación de eliminación (Sin Alert)
  const [deleteApunteBubbleId, setDeleteApunteBubbleId] = useState<number | null>(null);
  const [deleteTemaBubbleId, setDeleteTemaBubbleId] = useState<number | null>(null);

  // Cargar datos reales del usuario desde el backend
  useEffect(() => {
    async function loadUserData() {
      if (usuario?.id_usuario) {
        try {
          const apuntesData = await api.getApuntesPorUsuario(usuario.id_usuario);
          setMisApuntes(apuntesData || []);

          const allTemas = await api.getTemasForo();
          if (allTemas) {
            const userTemas = allTemas.filter((t) => t.id_usuario === usuario.id_usuario);
            setMisTemasForo(userTemas);
          }
        } catch (err) {
          console.warn('Error cargando perfil del backend:', err);
        }
      }
    }
    loadUserData();
  }, [usuario]);

  // Abrir modal de edición
  const handleOpenEdit = (apunte: Apunte) => {
    setEditingApunte(apunte);
    setEditTitulo(apunte.titulo);
    setEditDescripcion(apunte.descripcion || '');
    setEditMateria(apunte.materia_nombre);
    setEditTipoDoc(apunte.tipo_documento);
    setNewFileName(null);
    setDeleteApunteBubbleId(null);
  };

  // Guardar cambios del resumen en la base de datos
  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingApunte) return;

    setIsSaving(true);
    try {
      await api.editarApunte(editingApunte.id_apunte, {
        titulo: editTitulo.trim(),
        descripcion: editDescripcion.trim(),
        tipo_documento: editTipoDoc,
        ruta_archivo: newFileName ? `/apuntes/${newFileName}` : editingApunte.ruta_archivo,
        id_materia: editingApunte.id_materia
      });

      setMisApuntes((prev) =>
        prev.map((a) =>
          a.id_apunte === editingApunte.id_apunte
            ? {
                ...a,
                titulo: editTitulo.trim(),
                descripcion: editDescripcion.trim(),
                materia_nombre: editMateria.trim(),
                tipo_documento: editTipoDoc,
                ruta_archivo: newFileName ? `/apuntes/${newFileName}` : a.ruta_archivo
              }
            : a
        )
      );
      setEditingApunte(null);
    } catch (err) {
      console.error('Error al actualizar apunte:', err);
    } finally {
      setIsSaving(false);
    }
  };

  // Eliminar resumen confirmado desde burbuja
  const handleConfirmDeleteApunte = async (idApunte: number) => {
    try {
      await api.eliminarApunte(idApunte);
      setMisApuntes((prev) => prev.filter((a) => a.id_apunte !== idApunte));
      setDeleteApunteBubbleId(null);
    } catch (err) {
      console.error('Error al eliminar apunte:', err);
    }
  };

  // Eliminar tema del foro confirmado desde burbuja
  const handleConfirmDeleteTema = async (idTema: number) => {
    try {
      await api.eliminarTemaForo(idTema);
      setMisTemasForo((prev) => prev.filter((t) => t.id_tema !== idTema));
      setDeleteTemaBubbleId(null);
    } catch (err) {
      console.error('Error al eliminar tema:', err);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col justify-between">
      <Navbar />

      <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1">
        {!isAuthenticated || !usuario ? (
          // Vista sin autenticar
          <div className="max-w-md mx-auto my-12 bg-white rounded-3xl p-8 border border-gray-200 shadow-xl text-center">
            <div className="w-16 h-16 bg-sky-50 text-unvime-salud rounded-2xl flex items-center justify-center mx-auto mb-4 border border-sky-100">
              <User className="w-8 h-8" />
            </div>

            <h2 className="text-2xl font-black text-gray-900 mb-2">
              Acceso a Mi Perfil
            </h2>
            <p className="text-gray-500 text-sm mb-6 leading-relaxed">
              Para visualizar tu perfil académico, tus resúmenes y tus aportes en el foro, por favor iniciá sesión.
            </p>

            <div className="space-y-3">
              <Link
                href="/login"
                className="w-full flex items-center justify-center gap-2 bg-unvime-dark hover:bg-gray-800 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-md text-xs sm:text-sm"
              >
                <LogIn className="w-4 h-4" />
                <span>Iniciar Sesión</span>
              </Link>

              <Link
                href="/login?mode=register"
                className="w-full flex items-center justify-center gap-2 bg-sky-50 hover:bg-sky-100 text-sky-800 font-bold py-2.5 px-4 rounded-xl transition-colors border border-sky-200 text-xs"
              >
                <span>Crear Cuenta Nueva</span>
              </Link>
            </div>
          </div>
        ) : (
          // Vista del Perfil
          <div className="space-y-8">
            {/* Tarjeta de Información del Estudiante */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/90 shadow-sm relative overflow-hidden">
              <div className="h-28 -mx-6 -mt-6 sm:-mx-8 sm:-mt-8 bg-linear-to-r from-unvime-salud via-sky-600 to-unvime-ingenieria relative">
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-bold border border-white/20 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Estudiante Verificado</span>
                </div>
              </div>

              <div className="relative -mt-12 sm:-mt-14 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 pb-2">
                <div className="flex items-end gap-4">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white p-1 shadow-md border-2 border-white">
                    <div className="w-full h-full rounded-xl bg-linear-to-tr from-unvime-salud to-unvime-ingenieria text-white flex items-center justify-center text-2xl font-black">
                      {usuario.nombre ? usuario.nombre[0].toUpperCase() : 'U'}
                    </div>
                  </div>

                  <div className="mb-1">
                    <h1 className="text-xl sm:text-2xl font-black text-gray-900 leading-tight">
                      {usuario.nombre} {usuario.apellido}
                    </h1>
                    <p className="text-unvime-salud font-bold text-xs sm:text-sm flex items-center gap-1">
                      <GraduationCap className="w-4 h-4" />
                      <span>{usuario.carrera_nombre || 'Ingeniería en Sistemas de Información'}</span>
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Link
                    href="/subir"
                    className="inline-flex items-center gap-1.5 bg-unvime-economia hover:bg-orange-600 text-white font-bold px-4 py-2.5 rounded-xl transition-all shadow-sm text-xs shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Añadir Resumen</span>
                  </Link>
                </div>
              </div>

              {/* Datos de contacto */}
              <div className="pt-4 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-gray-500">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-gray-400" />
                  <span>{usuario.email || 'estudiante@unvime.edu.ar'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-3.5 h-3.5 text-gray-400" />
                  <span>{usuario.escuela_nombre || 'Escuela de Ingeniería'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-gray-400" />
                  <span>Miembro desde {usuario.fecha_registro || '2024'}</span>
                </div>
              </div>
            </div>

            {/* Pestañas Principales */}
            <div className="flex items-center gap-3 border-b border-gray-200 pb-1">
              <button
                onClick={() => setActiveTab('resumenes')}
                className={`flex items-center gap-2 pb-3 px-3 text-sm font-black transition-colors cursor-pointer border-b-2 -mb-1 ${
                  activeTab === 'resumenes'
                    ? 'border-unvime-salud text-unvime-salud'
                    : 'border-transparent text-gray-500 hover:text-gray-800'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>Mis Resúmenes Subidos</span>
              </button>

              <button
                onClick={() => setActiveTab('foro')}
                className={`flex items-center gap-2 pb-3 px-3 text-sm font-black transition-colors cursor-pointer border-b-2 -mb-1 ${
                  activeTab === 'foro'
                    ? 'border-unvime-economia text-unvime-economia'
                    : 'border-transparent text-gray-500 hover:text-gray-800'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span>Mis Publicaciones en el Foro</span>
              </button>
            </div>

            {/* CONTENIDO: MIS RESÚMENES */}
            {activeTab === 'resumenes' && (
              <div className="space-y-6">
                {/* Listado de mis apuntes */}
                {misApuntes.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {misApuntes.map((apunte, index) => {
                      const showBubble = deleteApunteBubbleId === apunte.id_apunte;

                      return (
                        <div
                          key={`perfil-apunte-${apunte.id_apunte ?? index}`}
                          onClick={() => router.push(`/resumenes/${apunte.id_apunte || 1}`)}
                          className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-xs hover:shadow-md hover:border-unvime-salud/40 transition-all flex flex-col justify-between relative cursor-pointer group"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                                {apunte.tipo_documento}
                              </span>
                              <span className="text-[11px] text-gray-400 font-medium">
                                {apunte.fecha_subida}
                              </span>
                            </div>

                            <p className="text-xs font-bold text-unvime-salud mb-1">
                              {apunte.materia_nombre}
                            </p>

                            <h3 className="text-sm font-black text-gray-900 mb-2 leading-snug line-clamp-2 group-hover:text-unvime-salud transition-colors">
                              {apunte.titulo}
                            </h3>

                            {apunte.descripcion && (
                              <p className="text-xs text-gray-500 line-clamp-2 mb-4 leading-relaxed">
                                {apunte.descripcion}
                              </p>
                            )}
                          </div>

                          <div>
                            <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400 mb-3">
                              <span>👍 {apunte.votos_positivos} votos</span>
                            </div>

                            {/* Acciones */}
                            <div
                              onClick={(e) => e.stopPropagation()}
                              className="grid grid-cols-2 gap-2 relative"
                            >
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleOpenEdit(apunte);
                                }}
                                className="flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 transition-colors cursor-pointer"
                              >
                                <Edit className="w-3.5 h-3.5" />
                                <span>Editar</span>
                              </button>

                              <div className="relative">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setDeleteApunteBubbleId(showBubble ? null : apunte.id_apunte);
                                  }}
                                  className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 transition-colors cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>Borrar</span>
                                </button>

                                {/* BURBUJITA DE CONFIRMACIÓN */}
                                {showBubble && (
                                  <div
                                    onClick={(e) => e.stopPropagation()}
                                    className="absolute right-0 bottom-full mb-2 w-48 bg-white rounded-2xl p-3 shadow-xl border border-red-100 z-30 animate-in fade-in zoom-in-95"
                                  >
                                    <p className="text-[11px] font-bold text-gray-800 mb-2 text-center">
                                      ¿Eliminar resumen?
                                    </p>
                                    <div className="flex items-center justify-center gap-2">
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          setDeleteApunteBubbleId(null);
                                        }}
                                        className="px-2.5 py-1 text-[11px] font-bold text-gray-500 hover:bg-gray-100 rounded-lg"
                                      >
                                        No
                                      </button>
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleConfirmDeleteApunte(apunte.id_apunte);
                                        }}
                                        className="px-3 py-1 text-[11px] font-black bg-red-600 hover:bg-red-700 text-white rounded-lg shadow-xs cursor-pointer"
                                      >
                                        Sí, borrar
                                      </button>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-white rounded-3xl p-10 text-center border border-gray-200">
                    <FileText className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                    <p className="font-bold text-gray-700 text-sm">No has subido ningún resumen todavía</p>
                    <Link
                      href="/subir"
                      className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 bg-unvime-salud text-white rounded-xl text-xs font-bold"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Subir mi primer resumen</span>
                    </Link>
                  </div>
                )}
              </div>
            )}

            {/* CONTENIDO: MIS PUBLICACIONES EN EL FORO */}
            {activeTab === 'foro' && (
              <div className="space-y-4">
                {misTemasForo.length > 0 ? (
                  misTemasForo.map((tema, index) => {
                    const showTemaBubble = deleteTemaBubbleId === tema.id_tema;

                    return (
                      <div
                        key={`perfil-tema-${tema.id_tema ?? index}`}
                        onClick={() => router.push(`/foro/${tema.id_tema || 1}`)}
                        className="bg-white rounded-2xl p-5 border border-gray-200 shadow-2xs hover:shadow-md hover:border-unvime-salud/40 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative cursor-pointer group"
                      >
                        <div className="space-y-1.5 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-purple-50 text-purple-700 border border-purple-200">
                              {tema.materia_relacionada || 'General'}
                            </span>
                            <span className="text-[11px] text-gray-400">{tema.fecha_creacion}</span>
                          </div>

                          <h3 className="text-base font-black text-gray-900 group-hover:text-unvime-salud transition-colors">
                            {tema.titulo}
                          </h3>

                          <p className="text-xs text-gray-600 line-clamp-2">
                            {tema.cuerpo}
                          </p>
                        </div>

                        <div className="flex items-center gap-3 shrink-0 self-end sm:self-center relative">
                          <span className="text-xs font-bold text-gray-500 flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-200/60">
                            <MessageCircle className="w-3.5 h-3.5 text-unvime-salud" />
                            <span>{tema.respuestas_count || 0} respuestas</span>
                          </span>

                          <div className="relative" onClick={(e) => e.stopPropagation()}>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setDeleteTemaBubbleId(showTemaBubble ? null : tema.id_tema);
                              }}
                              className="p-2 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-xl text-xs cursor-pointer transition-colors"
                              title="Eliminar tema"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>

                            {/* BURBUJITA DE CONFIRMACIÓN FORO */}
                            {showTemaBubble && (
                              <div
                                onClick={(e) => e.stopPropagation()}
                                className="absolute right-0 bottom-full mb-2 w-48 bg-white rounded-2xl p-3 shadow-xl border border-red-100 z-30 animate-in fade-in zoom-in-95"
                              >
                                <p className="text-[11px] font-bold text-gray-800 mb-2 text-center">
                                  ¿Eliminar este tema?
                                </p>
                                <div className="flex items-center justify-center gap-2">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setDeleteTemaBubbleId(null);
                                    }}
                                    className="px-2.5 py-1 text-[11px] font-bold text-gray-500 hover:bg-gray-100 rounded-lg"
                                  >
                                    No
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleConfirmDeleteTema(tema.id_tema);
                                    }}
                                    className="px-3 py-1 text-[11px] font-black bg-red-600 hover:bg-red-700 text-white rounded-lg shadow-xs cursor-pointer"
                                  >
                                    Sí, eliminar
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="bg-white rounded-3xl p-10 text-center border border-gray-200">
                    <MessageSquare className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                    <p className="font-bold text-gray-700 text-sm">No has iniciado ningún debate en el foro todavía</p>
                    <Link
                      href="/foro"
                      className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 bg-unvime-dark text-white rounded-xl text-xs font-bold"
                    >
                      <span>Ir al Foro UNViMe</span>
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modal para Editar Resumen Propio */}
      {editingApunte && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-gray-200 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
              <h2 className="text-lg font-black text-gray-900">Editar Resumen</h2>
              <button
                onClick={() => setEditingApunte(null)}
                className="p-1 rounded-lg hover:bg-gray-100 text-gray-400 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Título del Apunte *</label>
                <input
                  type="text"
                  required
                  value={editTitulo}
                  onChange={(e) => setEditTitulo(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-unvime-salud/40 font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Materia *</label>
                  <input
                    type="text"
                    required
                    value={editMateria}
                    onChange={(e) => setEditMateria(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-unvime-salud/40 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Tipo de Documento</label>
                  <select
                    value={editTipoDoc}
                    onChange={(e) => setEditTipoDoc(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-unvime-salud/40 bg-white font-medium"
                  >
                    <option value="RESUMEN">Resumen</option>
                    <option value="EXAMEN">Modelo Examen</option>
                    <option value="GUIA">Guía Práctica</option>
                    <option value="PRACTICO">Trabajo Práctico</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Descripción / Notas de Estudio</label>
                <textarea
                  rows={3}
                  value={editDescripcion}
                  onChange={(e) => setEditDescripcion(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-unvime-salud/40 resize-none"
                />
              </div>

              {/* REEMPLAZAR ARCHIVO */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Reemplazar Archivo Subido
                </label>
                <div
                  onClick={() => setNewFileName(newFileName ? null : 'Nuevo_Archivo_Actualizado.pdf')}
                  className={`p-3.5 rounded-xl border-2 border-dashed text-center cursor-pointer transition-all ${
                    newFileName
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                      : 'border-gray-300 hover:border-unvime-salud bg-gray-50 text-gray-600'
                  }`}
                >
                  {newFileName ? (
                    <div className="flex items-center justify-center gap-2 text-xs font-bold">
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>Nuevo archivo: {newFileName}</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2 text-xs font-medium">
                      <UploadCloud className="w-4 h-4 text-gray-400" />
                      <span>Hacé click para cambiar el archivo subido</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingApunte(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-100"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold bg-unvime-salud hover:bg-sky-600 text-white shadow-xs cursor-pointer disabled:opacity-50"
                >
                  {isSaving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Guardar Cambios</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
