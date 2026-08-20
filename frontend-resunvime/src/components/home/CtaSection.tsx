import React from 'react';
import Link from 'next/link';
import { UploadCloud, ArrowRight, BookOpenCheck, HeartHandshake } from 'lucide-react';

export default function CtaSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="bg-linear-to-r from-sky-600 via-sky-700 to-indigo-800 rounded-3xl p-8 sm:p-12 lg:p-16 text-white shadow-2xl relative overflow-hidden">
        {/* Luces de fondo */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-unvime-economia/20 rounded-full blur-2xl pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/20 text-sky-100 text-xs font-bold mb-6">
            <HeartHandshake className="w-4 h-4 text-orange-300" />
            <span>Solidaridad Universitaria</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-6 leading-tight">
            ¿Tenés apuntes o modelos de examen de tu carrera?
          </h2>

          <p className="text-sky-100 text-base sm:text-lg mb-8 leading-relaxed max-w-2xl font-normal">
            Compartir tu material solo te toma 1 minuto y ayuda a cientos de estudiantes de la UNViMe a preparar sus parciales y finales. 
            ¡Tu nombre quedará registrado en cada apunte!
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 bg-unvime-economia hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-2xl transition-all shadow-xl text-base cursor-pointer"
            >
              <UploadCloud className="w-5 h-5" />
              <span>Subir Mi Primer Apunte</span>
            </Link>

            <Link
              href="/carreras"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold px-8 py-4 rounded-2xl transition-all text-base"
            >
              <BookOpenCheck className="w-5 h-5 text-sky-200" />
              <span>Ver Carreras Disponibles</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
