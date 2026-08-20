import React from 'react';
import Link from 'next/link';
import { Heart, ExternalLink, BookOpen, ShieldCheck, Mail, MapPin } from 'lucide-react';

const OFFICIAL_ESCUELAS = [
  { id: 1, nombre: 'Ciencias de la Salud', slug: 'ciencias-de-la-salud', hexColor: '#0ea5e9' },
  { id: 2, nombre: 'Gestión de Empresas y Economía', slug: 'gestion-de-empresas-y-economia', hexColor: '#f97316' },
  { id: 3, nombre: 'Ciencias Sociales y Educación', slug: 'ciencias-sociales-y-educacion', hexColor: '#d946ef' },
  { id: 4, nombre: 'Ingeniería y Ciencias Ambientales', slug: 'ingenieria-y-ciencias-ambientales', hexColor: '#10b981' },
  { id: 5, nombre: 'Medicina', slug: 'medicina', hexColor: '#ef4444' }
];

export default function Footer() {
  return (
    <footer className="bg-unvime-dark text-white border-t border-gray-800 relative overflow-hidden">
      {/* Acento de color superior con las 5 escuelas */}
      <div className="h-1.5 w-full grid grid-cols-5">
        <div className="bg-unvime-salud"></div>
        <div className="bg-unvime-economia"></div>
        <div className="bg-unvime-sociales"></div>
        <div className="bg-unvime-ingenieria"></div>
        <div className="bg-unvime-medicina"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Columna 1: Identidad resUNViMe */}
          <div className="lg:col-span-2 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-black tracking-tight text-2xl bg-white/10 border border-white/15">
              <span className="text-unvime-salud font-black">RES</span>
              <span className="text-white font-black">UNVIME</span>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              La plataforma colaborativa de resúmenes, guías y modelos de examen creada por y para estudiantes de la 
              <strong className="text-white"> Universidad Nacional de Villa Mercedes (UNViMe)</strong>.
            </p>

            <div className="space-y-2 text-xs text-gray-400 pt-2">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-unvime-salud shrink-0" />
                <span>Villa Mercedes, San Luis, Argentina</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-unvime-economia shrink-0" />
                <span>contacto@estudiantes.unvime.edu.ar</span>
              </div>
            </div>
          </div>

          {/* Columna 2: Escuelas Oficiales */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Escuelas</h4>
            <ul className="space-y-2 text-sm">
              {OFFICIAL_ESCUELAS.map((escuela) => (
                <li key={escuela.id}>
                  <Link
                    href={`/carreras#${escuela.slug}`}
                    className="text-gray-400 hover:text-white transition-colors flex items-center gap-1.5 group text-xs sm:text-sm"
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0 group-hover:scale-125 transition-transform"
                      style={{ backgroundColor: escuela.hexColor }}
                    />
                    <span className="truncate">{escuela.nombre}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3: Plataforma */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Plataforma</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/resumenes" className="hover:text-white transition-colors">
                  Explorar Apuntes
                </Link>
              </li>
              <li>
                <Link href="/carreras" className="hover:text-white transition-colors">
                  Carreras y Materias
                </Link>
              </li>
              <li>
                <Link href="/foro" className="hover:text-white transition-colors">
                  Foro de Debate
                </Link>
              </li>
              <li>
                <Link href="/subir" className="hover:text-white transition-colors flex items-center gap-1">
                  <span>Subir Material</span>
                  <span className="text-[10px] bg-unvime-economia text-white px-1.5 py-0.5 rounded-sm font-bold">Nuevo</span>
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-white transition-colors">
                  Acceso Estudiantes
                </Link>
              </li>
            </ul>
          </div>

          {/* Columna 4: Enlaces Institucionales */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">UNViMe Oficial</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a
                  href="https://www.unvime.edu.ar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1.5 text-xs sm:text-sm"
                >
                  <span>Portal Oficial UNViMe</span>
                  <ExternalLink className="w-3 h-3 text-gray-500" />
                </a>
              </li>
              <li>
                <a
                  href="https://guarani.unvime.edu.ar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1.5 text-xs sm:text-sm"
                >
                  <span>SIU Guaraní</span>
                  <ExternalLink className="w-3 h-3 text-gray-500" />
                </a>
              </li>
              <li>
                <a
                  href="https://campus.unvime.edu.ar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1.5 text-xs sm:text-sm"
                >
                  <span>Campus Virtual</span>
                  <ExternalLink className="w-3 h-3 text-gray-500" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Separador y Créditos */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} RESUNVIME • Proyecto estudiantil universitario independiente.</p>
          <div className="flex items-center gap-1 text-gray-400">
            <span>Desarrollado con</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
            <span>para la comunidad de la UNViMe</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
