'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import Navbar from '../../../components/layout/Navbar/Navbar';
import Footer from '../../../components/layout/Footer/Footer';
import Badge from '../../../components/ui/Badge';
import { useAuth } from '../../../context/AuthContext';
import { api, voteStorage } from '../../../services/api';
import { Apunte } from '../../../types';
import {
  Download,
  ThumbsUp,
  FileText,
  Calendar,
  User,
  GraduationCap,
  ArrowLeft,
  Check,
  Share2,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  BookOpen,
  Sparkles,
  Edit,
  Trash2,
  X,
  UploadCloud,
  FileCode,
  Loader2,
  Building2,
  Tag
} from 'lucide-react';

export default function ResumenDetallePage() {
  const params = useParams();
  const router = useRouter();
  const { isAuthenticated, usuario } = useAuth();
  const rawId = params?.id;
  const apunteId = typeof rawId === 'string' && !isNaN(Number(rawId)) ? Number(rawId) : 1;

  const [apunte, setApunte] = useState<Apunte | null>(null);
  const [loading, setLoading] = useState(true);
  const [votos, setVotos] = useState(0);
  const [hasVoted, setHasVoted] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [showLoginHint, setShowLoginHint] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  // Estados de edición
  const [showEditModal, setShowEditModal] = useState(false);
  const [editTitulo, setEditTitulo] = useState('');
  const [editMateria, setEditMateria] = useState('');
  const [editDescripcion, setEditDescripcion] = useState('');
  const [editTipoDoc, setEditTipoDoc] = useState<any>('RESUMEN');
  const [newFileObject, setNewFileObject] = useState<File | null>(null);
  const [newFileName, setNewFileName] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Burbujita de confirmación de eliminación
  const [showDeleteBubble, setShowDeleteBubble] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const totalPages = apunte?.paginas || 24;
  const pdfUrl = apunte?.ruta_archivo ? api.getPdfViewUrl(apunte.ruta_archivo) : '';

  // Cargar apunte real desde el backend
  useEffect(() => {
    async function loadApunte() {
      try {
        setLoading(true);
        const data = await api.getApuntePorId(apunteId);
        if (data) {
          setApunte(data);
          setVotos(data.votos_positivos);
          setEditTitulo(data.titulo);
          setEditMateria(data.materia_nombre);
          setEditDescripcion(data.descripcion || '');
          setEditTipoDoc(data.tipo_documento);
        }
      } catch (err) {
        console.error('Error cargando apunte:', err);
      } finally {
        setLoading(false);
      }
    }
    loadApunte();
  }, [apunteId]);

  const userId = usuario?.id_usuario;

  // Sincronizar voto guardado desde la base de datos Oracle (Multidispositivo)
  useEffect(() => {
    async function initVotes() {
      if (userId) {
        const dbVotes = await voteStorage.syncWithDatabase(userId);
        setHasVoted((dbVotes.apuntes || []).includes(apunteId));
      } else {
        setHasVoted(voteStorage.hasVoted('apuntes', apunteId, userId));
      }
    }
    initVotes();
  }, [apunteId, userId]);

  // Verificar si el apunte es mío
  const isMySummary = Boolean(isAuthenticated && usuario && apunte && (
    apunte.id_usuario === usuario.id_usuario ||
    (apunte.autor_nombre && apunte.autor_nombre.toLowerCase().includes(usuario.nombre.toLowerCase()))
  ));

  const handleVote = async () => {
    if (!isAuthenticated) {
      setShowLoginHint(true);
      setTimeout(() => setShowLoginHint(false), 3000);
      return;
    }

    const nextVoted = !hasVoted;
    setHasVoted(nextVoted);
    setVotos((prev) => (nextVoted ? prev + 1 : Math.max(0, prev - 1)));
    voteStorage.setVoteLocally('apuntes', apunteId, nextVoted, userId);

    try {
      const res = await api.toggleVotoApunte(apunteId, userId || 1);
      if (typeof res.voted === 'boolean') {
        setHasVoted(res.voted);
        if (typeof res.votos === 'number') {
          setVotos(res.votos);
        }
        voteStorage.setVoteLocally('apuntes', apunteId, res.voted, userId);
      }
    } catch (err) {
      console.warn('Error sincronizando voto de apunte con BD:', err);
    }
  };

  const handleDownload = async () => {
    setDownloaded(true);
    await api.registrarDescarga(apunteId).catch(() => {});
    if (pdfUrl) {
      const link = document.createElement('a');
      link.href = pdfUrl;
      link.download = `${apunte?.titulo || 'apunte_unvime'}.pdf`;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
    setTimeout(() => setDownloaded(false), 3000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setNewFileObject(file);
      setNewFileName(file.name);
    }
  };

  const handleSaveSummaryEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!apunte) return;
    setIsSaving(true);

    try {
      let rutaArchivo = apunte.ruta_archivo;
      if (newFileObject) {
        try {
          const uploadRes = await api.subirArchivoFisico(newFileObject);
          if (uploadRes?.ruta_archivo) {
            rutaArchivo = uploadRes.ruta_archivo;
          }
        } catch (uploadErr) {
          console.warn('Subiendo archivo en modo local:', uploadErr);
        }
      }

      // Actualizar en base de datos
      await api.editarApunte(apunteId, {
        titulo: editTitulo.trim(),
        descripcion: editDescripcion.trim(),
        tipo_documento: editTipoDoc,
        ruta_archivo: rutaArchivo,
        id_materia: apunte.id_materia
      });

      setApunte((prev) => prev ? ({
        ...prev,
        titulo: editTitulo.trim(),
        materia_nombre: editMateria.trim(),
        descripcion: editDescripcion.trim(),
        tipo_documento: editTipoDoc,
        ruta_archivo: rutaArchivo
      }) : null);

      setShowEditModal(false);
    } catch (err) {
      console.error('Error al editar apunte:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleConfirmDeleteSummary = async () => {
    try {
      await api.eliminarApunte(apunteId);
    } catch (err) {
      console.error('Error al borrar apunte:', err);
    }
    setShowDeleteBubble(false);
    router.push('/resumenes');
  };

  if (loading || !apunte) {
    return (
      <main className="min-h-screen bg-gray-100 flex flex-col justify-between">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center py-32 text-gray-400">
          <Loader2 className="w-10 h-10 animate-spin text-unvime-salud mb-4" />
          <p className="text-sm font-semibold text-gray-600">Cargando apunte desde la base de datos...</p>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 flex flex-col justify-between">
      <Navbar />

      <div className="pt-20 sm:pt-22 pb-16 max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 transition-all duration-300">
        {/* Layout 2 Columnas Dinámico */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ========================================================================= */}
          {/* COLUMNA IZQUIERDA: LECTOR DEL DOCUMENTO (Ampliado) */}
          {/* ========================================================================= */}
          <div className={`${isExpanded ? 'lg:col-span-12' : 'lg:col-span-8 xl:col-span-9'} space-y-4 transition-all duration-300`}>
            {/* Barra de Herramientas del Lector */}
            <div className="bg-unvime-dark text-white rounded-2xl p-2.5 px-4 shadow-md flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-unvime-salud" />
                <span className="text-xs font-bold text-gray-200">Visor de Documento</span>
              </div>

              {/* Acciones Rápidas del Lector */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors cursor-pointer"
                  title={isExpanded ? 'Restaurar vista lateral' : 'Expandir a pantalla completa'}
                >
                  {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                  <span>{isExpanded ? 'Vista Estándar' : 'Modo Expandido'}</span>
                </button>

                {pdfUrl && (
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-unvime-salud hover:bg-sky-600 text-white text-xs font-bold transition-colors"
                    title="Abrir en pestaña nueva a pantalla completa"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Nueva Pestaña</span>
                  </a>
                )}
              </div>
            </div>

            {/* Visor PDF Nativo */}
            <div className="bg-gray-900 rounded-3xl p-2 sm:p-3 shadow-2xl border border-gray-300 relative overflow-hidden flex flex-col justify-center">
              {pdfUrl ? (
                <iframe
                  src={`${pdfUrl}#toolbar=1&navpanes=1&scrollbar=1`}
                  className="w-full h-[88vh] min-h-[850px] max-h-[1200px] rounded-2xl border-0 bg-white"
                  title={apunte.titulo}
                />
              ) : (
                <div className="py-28 text-center text-gray-400">
                  <FileText className="w-14 h-14 mx-auto mb-3 text-gray-500" />
                  <p className="text-base font-semibold">Documento no disponible o sin archivo adjunto.</p>
                </div>
              )}
            </div>
          </div>

          {/* ========================================================================= */}
          {/* COLUMNA DERECHA: INFORMACIÓN, DESCARGA, AUTOR Y GESTIÓN (SOLO EN VISTA ESTÁNDAR) */}
          {/* ========================================================================= */}
          {!isExpanded && (
            <div className="lg:col-span-4 xl:col-span-3 space-y-3 transition-all duration-300">
            {/* Panel Principal de Información y Descarga */}
            <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-2xs space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                {/* Badges */}
                <div className="flex items-center justify-between gap-1.5 flex-wrap">
                  <Badge variant={apunte.escuela_color || 'salud'} size="sm">
                    {apunte.escuela_nombre?.replace('Escuela de ', '') || 'UNViMe'}
                  </Badge>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    <span>{apunte.tipo_documento}</span>
                  </span>
                </div>

                {/* Título Principal */}
                <div>
                  <h1 className="text-sm sm:text-base font-black text-gray-900 leading-snug">
                    {apunte.titulo}
                  </h1>
                  <p className="text-xs font-bold text-unvime-salud mt-0.5">
                    {apunte.materia_nombre}
                  </p>
                  <p className="text-[10px] text-gray-500 font-medium truncate">
                    {apunte.carrera_nombre} • {apunte.escuela_nombre}
                  </p>
                </div>

                {/* Descripción del Apunte si existe */}
                {apunte.descripcion && (
                  <div className="p-2.5 bg-gray-50/90 rounded-xl border border-gray-150 text-[11px] text-gray-700 leading-relaxed font-sans max-h-24 overflow-y-auto">
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block mb-0.5">
                      Descripción:
                    </span>
                    <p className="whitespace-pre-wrap">{apunte.descripcion}</p>
                  </div>
                )}
              </div>

              <div className="space-y-2 pt-0.5">
                {/* Botón de Descarga */}
                <div>
                  <button
                    onClick={handleDownload}
                    className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all shadow-sm cursor-pointer ${
                      downloaded
                        ? 'bg-emerald-600 text-white'
                        : 'bg-unvime-economia hover:bg-orange-600 text-white shadow-orange-500/20 active:scale-98'
                    }`}
                  >
                    {downloaded ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>¡Descarga Iniciada!</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        <span>Descargar PDF</span>
                      </>
                    )}
                  </button>
                  <p className="text-[9px] text-gray-400 text-center mt-1">
                    PDF • {totalPages} páginas • Gratuito
                  </p>
                </div>

                {/* Notificación de login para votos */}
                {showLoginHint && (
                  <div className="p-2 bg-amber-50 border border-amber-200 rounded-lg text-[10px] text-amber-800 text-center animate-in fade-in">
                    🔒 Iniciá sesión para registrar tu voto positivo.
                  </div>
                )}

                {/* Voto Positivo */}
                <div className="pt-1.5 border-t border-gray-100 flex items-center justify-between">
                  <button
                    onClick={handleVote}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      hasVoted
                        ? 'bg-orange-50 text-unvime-economia border border-orange-200'
                        : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200'
                    }`}
                  >
                    <ThumbsUp className={`w-3.5 h-3.5 ${hasVoted ? 'fill-current' : ''}`} />
                    <span>{hasVoted ? 'Te gusta' : 'Votar'} ({votos})</span>
                  </button>
                </div>

                {/* Métricas */}
                <div className="grid grid-cols-3 gap-1.5 pt-1 border-t border-gray-100 text-center">
                  <div className="p-1.5 bg-gray-50 rounded-lg">
                    <p className="text-xs font-black text-gray-900">{totalPages}</p>
                    <p className="text-[9px] text-gray-400 font-semibold">Páginas</p>
                  </div>
                  <div className="p-1.5 bg-gray-50 rounded-lg">
                    <p className="text-xs font-black text-gray-900">{Number(apunte.descargas_count || 0) + (downloaded ? 1 : 0)}</p>
                    <p className="text-[9px] text-gray-400 font-semibold">Descargas</p>
                  </div>
                  <div className="p-1.5 bg-gray-50 rounded-lg">
                    <p className="text-xs font-black text-gray-900">{Number(votos || 0)}</p>
                    <p className="text-[9px] text-gray-400 font-semibold">Votos</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Ficha del Autor / Tu Cuenta */}
            <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-2xs space-y-2.5 flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    Autor
                  </h3>
                  {isMySummary && (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-sky-50 text-sky-800 border border-sky-200">
                      Tu Cuenta
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-linear-to-tr from-unvime-salud to-unvime-ingenieria text-white flex items-center justify-center font-black text-xs shadow-xs shrink-0">
                    {apunte.autor_nombre ? apunte.autor_nombre[0].toUpperCase() : 'U'}
                  </div>
                  <div className="min-w-0">
                    <p className="font-extrabold text-xs text-gray-900 truncate">{apunte.autor_nombre}</p>
                    <p className="text-[11px] text-gray-500 truncate">{apunte.carrera_nombre}</p>
                  </div>
                </div>

                <div className="space-y-1.5 pt-1.5 border-t border-gray-100 text-[11px] text-gray-600">
                  <div className="flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-unvime-salud shrink-0" />
                    <span className="truncate">{apunte.escuela_nombre}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-unvime-economia shrink-0" />
                    <span className="truncate">{apunte.carrera_nombre}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    <span>Subido: {apunte.fecha_subida}</span>
                  </div>
                </div>
              </div>

              {/* Botones de Gestión (Editar / Eliminar) si es propio */}
              {isMySummary && (
                <div className="pt-2 border-t border-gray-100 flex items-center gap-1.5">
                  <button
                    onClick={() => setShowEditModal(true)}
                    className="flex-1 flex items-center justify-center gap-1 py-1.5 px-2.5 rounded-lg bg-unvime-salud hover:bg-sky-600 text-white text-xs font-bold transition-colors cursor-pointer shadow-xs"
                  >
                    <Edit className="w-3 h-3" />
                    <span>Editar Apunte</span>
                  </button>

                  <div className="relative">
                    <button
                      onClick={() => setShowDeleteBubble(!showDeleteBubble)}
                      className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 transition-colors cursor-pointer"
                      title="Eliminar apunte"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>

                    {/* Burbujita de confirmación */}
                    {showDeleteBubble && (
                      <div className="absolute right-0 bottom-full mb-2 w-48 bg-white rounded-xl p-2.5 shadow-xl border border-red-100 z-30 animate-in fade-in zoom-in-95">
                        <p className="text-[10px] font-bold text-gray-800 mb-1.5 text-center">
                          ¿Eliminar este resumen?
                        </p>
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            onClick={() => setShowDeleteBubble(false)}
                            className="px-2 py-0.5 text-[10px] font-bold text-gray-500 hover:bg-gray-100 rounded-md"
                          >
                            No
                          </button>
                          <button
                            onClick={handleConfirmDeleteSummary}
                            className="px-2.5 py-0.5 text-[10px] font-black bg-red-600 hover:bg-red-700 text-white rounded-md shadow-xs cursor-pointer"
                          >
                            Eliminar
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
        </div>
      </div>

      {/* Modal para Editar Resumen Propio y Reemplazar Archivo */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-gray-200 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-sky-50 text-unvime-salud flex items-center justify-center">
                  <Edit className="w-4 h-4" />
                </div>
                <h2 className="text-lg font-black text-gray-900">Editar Mi Resumen</h2>
              </div>
              <button
                onClick={() => setShowEditModal(false)}
                className="p-1 rounded-lg hover:bg-gray-100 text-gray-400 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSummaryEdit} className="space-y-4">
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
                <label className="block text-xs font-bold text-gray-700 mb-1">Descripción / Consejos</label>
                <textarea
                  rows={3}
                  value={editDescripcion}
                  onChange={(e) => setEditDescripcion(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-unvime-salud/40 resize-none"
                />
              </div>

              {/* ZONA DE REEMPLAZO DE ARCHIVO */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Reemplazar Archivo Subido (PDF / DOCX)
                </label>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept=".pdf,.docx,.doc"
                  className="hidden"
                />
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className={`p-4 rounded-xl border-2 border-dashed text-center cursor-pointer transition-all ${
                    newFileName
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                      : 'border-gray-300 hover:border-unvime-salud bg-gray-50 text-gray-600'
                  }`}
                >
                  {newFileName ? (
                    <div className="flex items-center justify-center gap-2 text-xs font-bold">
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>Nuevo archivo seleccionado: {newFileName}</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2 text-xs font-medium">
                      <UploadCloud className="w-4 h-4 text-gray-400" />
                      <span>Hacé click para seleccionar un nuevo archivo físico</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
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
