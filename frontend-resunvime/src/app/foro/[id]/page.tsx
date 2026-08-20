'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Navbar from '../../../components/layout/Navbar/Navbar';
import Footer from '../../../components/layout/Footer/Footer';
import Badge from '../../../components/ui/Badge';
import { useAuth } from '../../../context/AuthContext';
import { api, voteStorage } from '../../../services/api';
import { ComentarioForo, TemaForo } from '../../../types';
import {
  MessageSquare,
  ArrowLeft,
  ThumbsUp,
  MessageCircle,
  Send,
  User,
  Calendar,
  Sparkles,
  Lock,
  Edit2,
  Trash2,
  Check,
  X,
  Loader2
} from 'lucide-react';

export default function TemaForoDetallePage() {
  const params = useParams();
  const { isAuthenticated, usuario } = useAuth();
  const rawId = params?.id;
  const temaId = typeof rawId === 'string' && !isNaN(Number(rawId)) ? Number(rawId) : 1;
  const userId = usuario?.id_usuario;

  const [tema, setTema] = useState<TemaForo | null>(null);
  const [comentarios, setComentarios] = useState<ComentarioForo[]>([]);
  const [loading, setLoading] = useState(true);
  const [nuevoComentario, setNuevoComentario] = useState('');
  const [votosTema, setVotosTema] = useState<number>(0);
  const [hasVotedTema, setHasVotedTema] = useState(false);
  const [votedComments, setVotedComments] = useState<Record<number, boolean>>({});
  const [showLoginHint, setShowLoginHint] = useState(false);
  const [isSending, setIsSending] = useState(false);

  // Estados para edición inline estilo Facebook
  const [editingCommentId, setEditingCommentId] = useState<number | null>(null);
  const [editCommentText, setEditCommentText] = useState('');

  // Estado para la burbujita de confirmación de eliminación
  const [deleteConfirmCommentId, setDeleteConfirmCommentId] = useState<number | null>(null);

  // Sincronizar votos directamente desde la base de datos Oracle (Multidispositivo)
  useEffect(() => {
    async function initVotes() {
      if (userId) {
        const dbVotes = await voteStorage.syncWithDatabase(userId);
        setHasVotedTema((dbVotes.temas || []).includes(temaId));
        const map: Record<number, boolean> = {};
        (dbVotes.comentarios || []).forEach((id) => { map[id] = true; });
        setVotedComments(map);
      } else {
        setHasVotedTema(voteStorage.hasVoted('temas', temaId, userId));
      }
    }
    initVotes();
  }, [temaId, userId]);

  // Cargar datos reales desde el backend
  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const [temaData, commentsData] = await Promise.all([
          api.getTemaForoPorId(temaId),
          api.getComentariosTema(temaId)
        ]);
        if (temaData) {
          setTema(temaData);
          setVotosTema(temaData.votos_positivos);
        }
        setComentarios(commentsData || []);
      } catch (err) {
        console.error('Error al cargar tema del foro:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [temaId]);

  const handleVoteTema = async () => {
    if (!isAuthenticated) {
      setShowLoginHint(true);
      setTimeout(() => setShowLoginHint(false), 3000);
      return;
    }

    const nextVoted = !hasVotedTema;
    setHasVotedTema(nextVoted);
    setVotosTema((prev) => (nextVoted ? prev + 1 : Math.max(0, prev - 1)));
    voteStorage.setVoteLocally('temas', temaId, nextVoted, userId);

    try {
      const res = await api.toggleVotoTema(temaId, userId || 1);
      if (typeof res.voted === 'boolean') {
        setHasVotedTema(res.voted);
        if (typeof res.votos === 'number') {
          setVotosTema(res.votos);
        }
        voteStorage.setVoteLocally('temas', temaId, res.voted, userId);
      }
    } catch (err) {
      console.warn('Error sincronizando voto con base de datos:', err);
    }
  };

  const handleVoteComment = async (comentario: ComentarioForo) => {
    if (!isAuthenticated) {
      setShowLoginHint(true);
      setTimeout(() => setShowLoginHint(false), 3000);
      return;
    }

    const isCurrentlyVoted = !!votedComments[comentario.id_comentario];
    const nextVoted = !isCurrentlyVoted;

    setVotedComments((prev) => ({ ...prev, [comentario.id_comentario]: nextVoted }));
    setComentarios((prev) =>
      prev.map((c) =>
        c.id_comentario === comentario.id_comentario
          ? {
              ...c,
              votos_positivos: nextVoted
                ? (c.votos_positivos || 0) + 1
                : Math.max(0, (c.votos_positivos || 0) - 1)
            }
          : c
      )
    );
    voteStorage.setVoteLocally('comentarios', comentario.id_comentario, nextVoted, userId);

    try {
      const res = await api.toggleVotoComentario(comentario.id_comentario, userId || 1);
      if (typeof res.voted === 'boolean') {
        setVotedComments((prev) => ({ ...prev, [comentario.id_comentario]: res.voted }));
        if (typeof res.votos === 'number') {
          setComentarios((prev) =>
            prev.map((c) =>
              c.id_comentario === comentario.id_comentario
                ? { ...c, votos_positivos: res.votos }
                : c
            )
          );
        }
        voteStorage.setVoteLocally('comentarios', comentario.id_comentario, res.voted, userId);
      }
    } catch (err) {
      console.warn('Error sincronizando voto de comentario con base de datos:', err);
    }
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nuevoComentario.trim() || !isAuthenticated) return;

    setIsSending(true);
    const idUsuario = usuario?.id_usuario || 1;
    const content = nuevoComentario.trim();

    try {
      // Guardar en la base de datos a través del backend
      await api.crearComentario(temaId, {
        idUsuario: idUsuario,
        contenido: content
      });

      // Recargar comentarios frescos desde el backend para obtener el id_comentario real generado por Oracle
      try {
        const refreshed = await api.getComentariosTema(temaId);
        if (refreshed && refreshed.length > 0) {
          setComentarios(refreshed);
        } else {
          const comentarioObj: ComentarioForo = {
            id_comentario: Date.now(),
            id_tema: temaId,
            id_usuario: idUsuario,
            autor_nombre: `${usuario?.nombre || 'Franco'} ${usuario?.apellido || 'Lucero'}`,
            autor_carrera: usuario?.carrera_nombre || 'Ingeniería en Sistemas de Información',
            contenido: content,
            fecha_creacion: 'Hace un momento',
            votos_positivos: 0
          };
          setComentarios((prev) => [...prev, comentarioObj]);
        }
      } catch {
        const comentarioObj: ComentarioForo = {
          id_comentario: Date.now(),
          id_tema: temaId,
          id_usuario: idUsuario,
          autor_nombre: `${usuario?.nombre || 'Franco'} ${usuario?.apellido || 'Lucero'}`,
          autor_carrera: usuario?.carrera_nombre || 'Ingeniería en Sistemas de Información',
          contenido: content,
          fecha_creacion: 'Hace un momento',
          votos_positivos: 0
        };
        setComentarios((prev) => [...prev, comentarioObj]);
      }

      setNuevoComentario('');
    } catch (err) {
      console.error('Error al guardar comentario:', err);
    } finally {
      setIsSending(false);
    }
  };

  // Iniciar edición inline
  const handleStartEditComment = (comentario: ComentarioForo) => {
    setDeleteConfirmCommentId(null);
    setEditingCommentId(comentario.id_comentario);
    setEditCommentText(comentario.contenido);
  };

  // Guardar edición en la base de datos
  const handleSaveEditComment = async (idComentario: number) => {
    if (!idComentario || !editCommentText.trim()) return;
    const text = editCommentText.trim();

    try {
      await api.editarComentario(idComentario, text);
    } catch (err) {
      console.warn('Actualizando comentario localmente:', err);
    } finally {
      setComentarios((prev) =>
        prev.map((c) =>
          c.id_comentario === idComentario ? { ...c, contenido: text } : c
        )
      );
      setEditingCommentId(null);
      setEditCommentText('');
    }
  };

  // Confirmar eliminación desde la burbujita (Sin alert)
  const handleConfirmDelete = async (idComentario: number) => {
    if (!idComentario) return;
    try {
      await api.eliminarComentario(idComentario);
    } catch (err) {
      console.warn('Eliminando comentario localmente:', err);
    } finally {
      setComentarios((prev) => prev.filter((c) => c.id_comentario !== idComentario));
      setDeleteConfirmCommentId(null);
    }
  };

  // Verificar si el comentario pertenece al usuario conectado
  const isMyComment = (comentario: ComentarioForo) => {
    if (!isAuthenticated || !usuario) return false;
    return (
      comentario.id_usuario === usuario.id_usuario ||
      (comentario.autor_nombre && comentario.autor_nombre.toLowerCase().includes(usuario.nombre.toLowerCase()))
    );
  };

  if (loading || !tema) {
    return (
      <main className="min-h-screen bg-gray-50 flex flex-col justify-between">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center py-32 text-gray-400">
          <Loader2 className="w-10 h-10 animate-spin text-unvime-salud mb-4" />
          <p className="text-sm font-semibold text-gray-600">Cargando debate del foro desde la base de datos...</p>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col justify-between">
      <Navbar />

      <div className="pt-24 pb-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1">
        {/* Retorno */}
        <div className="mb-6">
          <Link
            href="/foro"
            className="inline-flex items-center gap-2 text-xs font-bold text-gray-600 hover:text-unvime-dark bg-white px-3.5 py-2 rounded-xl border border-gray-200 shadow-2xs transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver al Foro UNViMe</span>
          </Link>
        </div>

        {/* Publicación Principal del Tema */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm mb-8 space-y-6">
          <div>
            <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
              <div className="flex items-center gap-2">
                <Badge variant={tema.escuela_color || 'ingenieria'} size="md">
                  {tema.autor_carrera}
                </Badge>
                {tema.materia_relacionada && (
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-gray-100 text-gray-700">
                    {tema.materia_relacionada}
                  </span>
                )}
              </div>
              <span className="text-xs text-gray-400 font-medium">{tema.fecha_creacion}</span>
            </div>

            <h1 className="text-xl sm:text-2xl font-black text-gray-900 leading-snug mb-4">
              {tema.titulo}
            </h1>

            <div className="text-sm sm:text-base text-gray-700 leading-relaxed whitespace-pre-line bg-gray-50/60 p-5 rounded-2xl border border-gray-100">
              {tema.cuerpo}
            </div>
          </div>

          {/* Etiquetas */}
          {tema.etiquetas && (
            <div className="flex flex-wrap gap-1.5 pt-2">
              {tema.etiquetas.map((tag, idx) => (
                <span
                  key={`tag-${tema.id_tema}-${idx}-${tag}`}
                  className="text-xs font-semibold bg-sky-50 text-sky-700 px-2.5 py-1 rounded-lg"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Notificación para invitados */}
          {showLoginHint && (
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 text-center animate-in fade-in">
              🔒 Iniciá sesión como estudiante para votar o comentar.
            </div>
          )}

          {/* Footer del Tema */}
          <div className="pt-4 border-t border-gray-100 flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-tr from-unvime-salud to-unvime-ingenieria text-white flex items-center justify-center font-bold text-sm">
                {tema.autor_nombre ? tema.autor_nombre[0] : 'U'}
              </div>
              <div>
                <p className="font-extrabold text-sm text-gray-900">{tema.autor_nombre}</p>
                <p className="text-xs text-gray-500">{tema.autor_carrera}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleVoteTema}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  hasVotedTema
                    ? 'bg-orange-50 text-unvime-economia border border-orange-200'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                <ThumbsUp className={`w-4 h-4 ${hasVotedTema ? 'fill-current' : ''}`} />
                <span>{votosTema} Votos</span>
              </button>
            </div>
          </div>
        </div>

        {/* Respuestas y Comentarios */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-gray-900 flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-unvime-salud" />
              <span>Respuestas ({comentarios.length})</span>
            </h2>
            <span className="text-xs text-gray-400">
              Comunidad estudiantil UNViMe
            </span>
          </div>

          {/* Listado de Comentarios */}
          {comentarios.length > 0 ? (
            <div className="space-y-3.5">
              {comentarios.map((comentario, index) => {
                const isEditing = editingCommentId === comentario.id_comentario;
                const showDeleteBubble = deleteConfirmCommentId === comentario.id_comentario;
                const canManage = isMyComment(comentario);

                return (
                  <div
                    key={`comentario-${comentario.id_comentario ?? index}`}
                    className="bg-white rounded-2xl p-5 border border-gray-200 shadow-2xs space-y-3 relative"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-gray-100 text-gray-700 font-bold flex items-center justify-center text-xs">
                          {comentario.autor_nombre ? comentario.autor_nombre[0] : 'U'}
                        </div>
                        <div>
                          <span className="font-extrabold text-gray-900">{comentario.autor_nombre}</span>
                          <span className="text-gray-400 text-[11px] block">{comentario.autor_carrera}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 relative">
                        <span className="text-gray-400 text-[11px] mr-2">{comentario.fecha_creacion}</span>

                        {canManage && (
                          <>
                            <button
                              onClick={() => handleStartEditComment(comentario)}
                              className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-unvime-salud transition-colors cursor-pointer"
                              title="Editar mi comentario"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>

                            <div className="relative">
                              <button
                                onClick={() => setDeleteConfirmCommentId(showDeleteBubble ? null : comentario.id_comentario)}
                                className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors cursor-pointer"
                                title="Borrar mi comentario"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>

                              {showDeleteBubble && (
                                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl p-3 shadow-xl border border-red-100 z-30 animate-in fade-in zoom-in-95">
                                  <p className="text-[11px] font-bold text-gray-800 mb-2 text-center">
                                    ¿Eliminar comentario?
                                  </p>
                                  <div className="flex items-center justify-center gap-2">
                                    <button
                                      onClick={() => setDeleteConfirmCommentId(null)}
                                      className="px-2.5 py-1 text-[11px] font-bold text-gray-500 hover:bg-gray-100 rounded-lg"
                                    >
                                      No
                                    </button>
                                    <button
                                      onClick={() => handleConfirmDelete(comentario.id_comentario)}
                                      className="px-3 py-1 text-[11px] font-black bg-red-600 hover:bg-red-700 text-white rounded-lg shadow-xs cursor-pointer"
                                    >
                                      Sí, eliminar
                                    </button>
                                  </div>
                                </div>
                              )}
                            </div>
                          </>
                        )}
                      </div>
                    </div>

                    {isEditing ? (
                      <div className="pl-9 space-y-2 animate-in fade-in duration-150">
                        <textarea
                          rows={3}
                          value={editCommentText}
                          onChange={(e) => setEditCommentText(e.target.value)}
                          className="w-full p-3 rounded-xl border-2 border-unvime-salud text-xs sm:text-sm focus:outline-none bg-sky-50/30 font-medium"
                        />
                        <div className="flex items-center gap-2 justify-end">
                          <button
                            onClick={() => setEditingCommentId(null)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-gray-500 hover:bg-gray-100"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>Cancelar</span>
                          </button>
                          <button
                            onClick={() => handleSaveEditComment(comentario.id_comentario)}
                            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-unvime-salud hover:bg-sky-600 text-white shadow-xs cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Guardar</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed pl-9">
                          {comentario.contenido}
                        </p>
                        <div className="pl-9 pt-2 flex items-center gap-2">
                          <button
                            onClick={() => handleVoteComment(comentario)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                              votedComments[comentario.id_comentario]
                                ? 'bg-orange-50 text-unvime-economia border border-orange-200'
                                : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200/60'
                            }`}
                            title={isAuthenticated ? 'Me gusta' : 'Iniciá sesión para votar'}
                          >
                            <ThumbsUp className={`w-3.5 h-3.5 ${votedComments[comentario.id_comentario] ? 'fill-current' : ''}`} />
                            <span>{comentario.votos_positivos || 0}</span>
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-8 text-center border border-gray-200 text-xs text-gray-400">
              Todavía no hay respuestas en este debate. ¡Sé el primero en responder!
            </div>
          )}

          {/* Caja de Comentario */}
          <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm">
            <h3 className="text-sm font-black text-gray-900 mb-3">
              Aportar una respuesta
            </h3>

            {isAuthenticated ? (
              <form onSubmit={handleAddComment} className="space-y-3">
                <textarea
                  rows={3}
                  required
                  value={nuevoComentario}
                  onChange={(e) => setNuevoComentario(e.target.value)}
                  placeholder={`Escribí tu respuesta como ${usuario?.nombre || 'estudiante'}...`}
                  className="w-full p-4 rounded-2xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-unvime-salud/40 resize-none"
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isSending}
                    className="inline-flex items-center gap-2 bg-unvime-dark hover:bg-gray-800 text-white font-bold px-6 py-2.5 rounded-xl text-xs sm:text-sm transition-all shadow-xs cursor-pointer disabled:opacity-50"
                  >
                    {isSending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    <span>Publicar Respuesta</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-4 bg-sky-50/70 rounded-2xl border border-sky-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
                <div>
                  <p className="text-xs font-bold text-sky-950 flex items-center justify-center sm:justify-start gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-unvime-salud" />
                    Iniciá sesión para responder
                  </p>
                  <p className="text-[11px] text-sky-700 mt-0.5">
                    Podés leer todo libremente. Para participar en la conversación, ingresá con tu usuario UNViMe.
                  </p>
                </div>

                <div className="flex gap-2 shrink-0">
                  <Link
                    href="/login"
                    className="px-4 py-2 bg-unvime-dark hover:bg-gray-800 text-white font-bold rounded-xl text-xs"
                  >
                    Iniciar Sesión
                  </Link>
                  <Link
                    href="/login?mode=register"
                    className="px-3 py-2 bg-sky-50 hover:bg-sky-100 text-sky-800 font-bold rounded-xl text-xs border border-sky-200"
                  >
                    Registrarse
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
