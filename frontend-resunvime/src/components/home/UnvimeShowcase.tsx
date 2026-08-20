import React from 'react';
import Image from 'next/image';
import { MapPin, GraduationCap, Award, ExternalLink } from 'lucide-react';

export default function UnvimeShowcase() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-6 sm:pt-6 sm:pb-8 lg:pt-6 lg:pb-10">
      <div className="bg-white rounded-3xl border border-gray-200/80 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-2 items-center">
        {/* Imagen del Campus / Sede Universitaria UNViMe */}
        <div className="relative h-72 sm:h-96 lg:h-full min-h-[360px] overflow-hidden group">
          <img
            src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1986&auto=format&fit=crop"
            alt="Sede Universitaria UNViMe Villa Mercedes"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-linear-to-t from-unvime-dark/80 via-transparent to-transparent"></div>
          
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-xs font-bold border border-white/20 mb-1">
              <MapPin className="w-3.5 h-3.5 text-unvime-salud" />
              <span>Villa Mercedes, San Luis • Argentina</span>
            </div>
            <p className="text-sm font-extrabold text-gray-100">
              Universidad Nacional de Villa Mercedes (UNViMe)
            </p>
          </div>
        </div>

        {/* Contenido Institucional */}
        <div className="p-6 sm:p-10 lg:p-12 space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight leading-tight">
              Compromiso con la Educación Pública y el Futuro Profesional
            </h2>

            <p className="text-gray-600 text-sm leading-relaxed mt-3">
              La <strong>UNViMe</strong> es una institución pública nacional referente en la región de Cuyo, con 5 escuelas dedicadas a la Salud, la Ingeniería, la Economía, las Ciencias Sociales y la Medicina.
            </p>
          </div>

          {/* Características Clave */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200/60">
              <GraduationCap className="w-5 h-5 text-unvime-ingenieria mb-2" />
              <h4 className="text-xs font-extrabold text-gray-900 uppercase tracking-wider">
                15+ Carreras Oficiales
              </h4>
              <p className="text-xs text-gray-500 mt-1">
                Títulos de grado y pregrado con validez nacional.
              </p>
            </div>

            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200/60">
              <Award className="w-5 h-5 text-unvime-salud mb-2" />
              <h4 className="text-xs font-extrabold text-gray-900 uppercase tracking-wider">
                Comunidad Activa
              </h4>
              <p className="text-xs text-gray-500 mt-1">
                Estudiantes colaborando día a día para enriquecer el aprendizaje.
              </p>
            </div>
          </div>

          <div className="pt-2">
            <a
              href="https://www.unvime.edu.ar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-unvime-salud hover:text-sky-700 transition-colors"
            >
              <span>Conocé más en el portal oficial unvime.edu.ar</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
