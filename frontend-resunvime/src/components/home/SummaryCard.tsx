'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Apunte } from '../../types';
import Badge from '../ui/Badge';
import { useAuth } from '../../context/AuthContext';
import { api, voteStorage } from '../../services/api';
import {
  Download,
  ThumbsUp,
  FileText,
  Check,
  Eye,
  ArrowRight
} from 'lucide-react';

interface SummaryCardProps {
  apunte: Apunte;
}

export default function SummaryCard({ apunte }: SummaryCardProps) {
  const { isAuthenticated, usuario } = useAuth();
  const router = useRouter();
  const userId = usuario?.id_usuario;
  const [votos, setVotos] = useState(Number(apunte.votos_positivos || 0));
  const [hasVoted, setHasVoted] = useState(false);
  const [showLoginHint, setShowLoginHint] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (apunte.id_apunte) {
      setHasVoted(voteStorage.hasVoted('apuntes', apunte.id_apunte, userId));
    }
  }, [apunte.id_apunte, userId]);

  const handleVote = async (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (!isAuthenticated) {
      setShowLoginHint(true);
      setTimeout(() => setShowLoginHint(false), 3000);
      return;
    }

    const nextVoted = !hasVoted;
    setHasVoted(nextVoted);
    setVotos((prev) => (nextVoted ? prev + 1 : Math.max(0, prev - 1)));
    voteStorage.setVoteLocally('apuntes', apunte.id_apunte, nextVoted, userId);

    try {
      const res = await api.toggleVotoApunte(apunte.id_apunte, userId || 1);
      if (typeof res.voted === 'boolean') {
        setHasVoted(res.voted);
        if (typeof res.votos === 'number') {
          setVotos(res.votos);
        }
        voteStorage.setVoteLocally('apuntes', apunte.id_apunte, res.voted, userId);
      }
    } catch (err) {
      console.warn('Error sincronizando voto de apunte:', err);
    }
  };

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  const getDocTypeBadgeVariant = () => {
    switch (apunte.tipo_documento) {
      case 'RESUMEN':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'EXAMEN':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'GUIA':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const escuelaNombreVisual = apunte.escuela_nombre
    ? apunte.escuela_nombre.replace('Escuela de ', '')
    : 'UNViMe';

  const autorInicial = apunte.autor_nombre && apunte.autor_nombre.length > 0
    ? apunte.autor_nombre[0].toUpperCase()
    : 'U';

  return (
    <div
      onClick={() => router.push(`/resumenes/${apunte.id_apunte}`)}
      className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-xs hover:shadow-xl transition-all duration-200 flex flex-col justify-between group hover:-translate-y-1 cursor-pointer"
    >
      <div>
        {/* Cabecera de la tarjeta */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <Badge variant={apunte.escuela_color || 'salud'} size="sm">
            {escuelaNombreVisual}
          </Badge>
          <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${getDocTypeBadgeVariant()}`}>
            {apunte.tipo_documento || 'RESUMEN'}
          </span>
        </div>

        {/* Materia y Carrera */}
        <div className="mb-2">
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block truncate">
            {apunte.carrera_nombre || 'UNViMe'}
          </span>
          <h4 className="text-xs font-bold text-unvime-salud truncate">
            {apunte.materia_nombre || 'Materia Universitaria'}
          </h4>
        </div>

        {/* Título del apunte con link */}
        <h3 className="text-base font-bold text-gray-900 mb-2 line-clamp-2 leading-snug group-hover:text-unvime-salud transition-colors">
          {apunte.titulo || 'Sin título'}
        </h3>

        {/* Descripción breve */}
        {apunte.descripcion && (
          <p className="text-xs text-gray-500 line-clamp-2 mb-4 leading-relaxed">
            {apunte.descripcion}
          </p>
        )}
      </div>

      <div>
        {/* Autor y fecha */}
        <div className="flex items-center justify-between text-[11px] text-gray-400 py-2.5 border-t border-gray-100 mb-3">
          <div className="flex items-center gap-1.5 truncate">
            <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-bold text-[10px]">
              {autorInicial}
            </div>
            <span className="truncate text-gray-700 font-medium">{apunte.autor_nombre || 'Estudiante'}</span>
          </div>
          <span className="shrink-0">{apunte.fecha_subida || 'Reciente'}</span>
        </div>

        {/* Notificación para invitados */}
        {showLoginHint && (
          <div className="mb-3 p-2 bg-amber-50 border border-amber-200 rounded-xl text-[11px] text-amber-800 text-center animate-in fade-in duration-150">
            🔒 Iniciá sesión para votar materiales.
          </div>
        )}

        {/* Acciones: Votos y Descarga (Ver eliminado porque la tarjeta completa es clickeable) */}
        <div className="flex items-center justify-between gap-2">
          {/* Botón Voto Positivo */}
          <button
            onClick={handleVote}
            className={`flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              hasVoted
                ? 'bg-orange-50 text-unvime-economia border border-orange-200'
                : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200/60'
            }`}
            title={isAuthenticated ? 'Votar positivamente' : 'Iniciá sesión para votar'}
          >
            <ThumbsUp className={`w-3.5 h-3.5 ${hasVoted ? 'fill-current' : ''}`} />
            <span>{votos}</span>
          </button>

          {/* Botón Descarga directa */}
          <button
            onClick={handleDownload}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              downloaded
                ? 'bg-emerald-600 text-white'
                : 'bg-unvime-dark hover:bg-gray-800 text-white shadow-xs'
            }`}
          >
            {downloaded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Descargado</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" />
                <span>Descargar PDF</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
