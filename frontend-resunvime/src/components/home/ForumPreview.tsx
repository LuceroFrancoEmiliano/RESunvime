'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { api } from '../../services/api';
import { TemaForo } from '../../types';
import Badge from '../ui/Badge';
import { MessageSquare, ThumbsUp, MessageCircle, ArrowRight, Plus } from 'lucide-react';

export default function ForumPreview() {
  const [temas, setTemas] = useState<TemaForo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await api.getTemasForo();
        setTemas(data);
      } catch (err) {
        console.warn('Error cargando foros:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <section className="bg-gray-50/70 border-t border-gray-200/60 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-bold mb-3">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Espacio de Debate y Consultas</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
              Foro Estudiantil UNViMe
            </h2>
            <p className="text-gray-600 text-sm sm:text-base mt-2 max-w-2xl">
              ¿Dudas con un práctico o fecha de final? Consultá con compañeros de tu misma carrera o escuela.
            </p>
          </div>

          <Link
            href="/foro"
            className="inline-flex items-center gap-2 text-sm font-bold text-unvime-dark hover:text-unvime-salud transition-colors"
          >
            <span>Ver todos los debates</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Lista de temas del foro o Empty State */}
        {temas.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {temas.slice(0, 6).map((tema) => (
              <Link
                key={tema.id_tema}
                href={`/foro/${tema.id_tema}`}
                className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-xs hover:shadow-lg transition-all duration-200 flex flex-col justify-between group hover:-translate-y-1 block"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <Badge variant={tema.escuela_color || 'salud'} size="sm">
                      {tema.autor_carrera || tema.materia_relacionada || 'UNViMe'}
                    </Badge>
                    <span className="text-[11px] text-gray-400 font-medium">
                      {tema.fecha_creacion}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-gray-900 mb-2 group-hover:text-unvime-salud transition-colors line-clamp-2">
                    {tema.titulo}
                  </h3>

                  <p className="text-xs text-gray-500 line-clamp-3 mb-4 leading-relaxed">
                    {tema.cuerpo}
                  </p>

                  {/* Etiquetas */}
                  {tema.etiquetas && tema.etiquetas.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {tema.etiquetas.map((tag, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-semibold bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                  <span className="font-semibold text-gray-700">{tema.autor_nombre}</span>

                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <ThumbsUp className="w-3.5 h-3.5 text-unvime-economia" />
                      {tema.votos_positivos}
                    </span>
                    <span className="flex items-center gap-1 text-unvime-salud font-bold">
                      <MessageCircle className="w-3.5 h-3.5" />
                      {tema.respuestas_count}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-gray-200 shadow-2xs space-y-4 max-w-lg mx-auto">
            <div className="w-14 h-14 rounded-2xl bg-purple-50 text-unvime-ingenieria flex items-center justify-center mx-auto">
              <MessageSquare className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-base font-black text-gray-900">
                No hay debates abiertos todavía
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                Sé el primero en iniciar una conversación, pedir apuntes o hacer una consulta a la comunidad.
              </p>
            </div>
            <Link
              href="/foro"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-unvime-dark hover:bg-gray-800 text-white rounded-xl text-xs font-bold transition-all shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>Publicar en el Foro</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
