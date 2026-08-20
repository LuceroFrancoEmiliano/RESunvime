import React from 'react';
import Link from 'next/link';
import {
  Download,
  Eye,
  UploadCloud,
  ThumbsUp,
  MessageSquare,
  UserCheck,
  CheckCircle2,
  ShieldAlert,
  ArrowRight,
  Gift,
  Sparkles
} from 'lucide-react';

export default function HowItWorksSection() {
  return (
    <section className="bg-linear-to-b from-gray-50 to-white pt-8 pb-14 sm:pt-10 sm:pb-16 lg:pt-10 lg:pb-20 border-y border-gray-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Banner destacado: 100% GRATIS PARA TODOS */}
        <div className="max-w-4xl mx-auto mb-8 sm:mb-10 p-4 sm:p-5 bg-linear-to-r from-emerald-500 via-teal-600 to-sky-600 rounded-3xl text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
              <Gift className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-black tracking-tight">
                ¡100% Gratuito y Libre para toda la Comunidad UNViMe!
              </h3>
              <p className="text-emerald-100 text-xs sm:text-sm">
                Sin suscripciones ni costos ocultos. Todos los estudiantes pueden acceder, consultar y descargar el material libremente.
              </p>
            </div>
          </div>
          <span className="text-xs font-black uppercase px-4 py-2 rounded-xl bg-white text-emerald-800 shrink-0 shadow-xs">
            Acceso Sin Costo
          </span>
        </div>

        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight mb-4">
            ¿Cómo funciona <span className="text-unvime-salud">RES</span><span className="text-unvime-dark">UNVIME</span>?
          </h2>

          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Una plataforma colaborativa diseñada para que estudiar en la UNViMe sea más simple, ordenado y solidario.
          </p>
        </div>

        {/* Comparativa: Invitados vs Estudiantes Registrados */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {/* Tarjeta 1: Modo Invitado */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm relative flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-gray-100 text-gray-700 border border-gray-200">
                  Sin Registro
                </span>
                <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  Totalmente Gratis
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-gray-900 mb-2">
                Modo Invitado / Libre
              </h3>
              <p className="text-gray-500 text-xs sm:text-sm mb-5">
                Cualquier persona puede ingresar y descargar apuntes y exámenes sin necesidad de registrarse.
              </p>

              <div className="space-y-3.5 pt-4 border-t border-gray-100">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-medium text-gray-700">
                    <strong>Búsqueda ilimitada</strong> de apuntes por carrera, año y materia.
                  </span>
                </div>

                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-medium text-gray-700">
                    <strong>Descarga directa y gratuita</strong> de archivos PDF sin esperas.
                  </span>
                </div>

                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-medium text-gray-700">
                    Lectura completa de debates y dudas en el Foro de la universidad.
                  </span>
                </div>

                <div className="flex items-start gap-2.5 p-3 bg-amber-50 rounded-xl border border-amber-200/70 text-amber-800 text-xs">
                  <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>
                    <em>Para subir archivos, votar o comentar:</em> es necesario iniciar sesión como estudiante.
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-gray-100">
              <Link
                href="/resumenes"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl border-2 border-gray-200 hover:border-gray-300 font-bold text-gray-700 hover:bg-gray-50 transition-all text-xs sm:text-sm"
              >
                <Eye className="w-4 h-4" />
                <span>Explorar Resúmenes Gratis</span>
              </Link>
            </div>
          </div>

          {/* Tarjeta 2: Estudiante UNViMe con Sesión */}
          <div className="bg-linear-to-b from-sky-900 to-unvime-dark rounded-3xl p-6 sm:p-8 text-white shadow-xl relative flex flex-col justify-between overflow-hidden border border-sky-800">
            <div className="absolute top-0 right-0 w-64 h-64 bg-unvime-salud/20 rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-unvime-salud text-white shadow-xs">
                  Estudiante UNViMe
                </span>
                <span className="text-xs font-bold text-sky-200">100% Gratis Siempre</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-white mb-2">
                Comunidad Universitaria Activa
              </h3>
              <p className="text-sky-200 text-xs sm:text-sm mb-5">
                Iniciá sesión para compartir tu material, recibir votos y participar en el foro.
              </p>

              <div className="space-y-3.5 pt-4 border-t border-white/15">
                <div className="flex items-start gap-2.5">
                  <UploadCloud className="w-4 h-4 text-unvime-salud shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-medium text-gray-100">
                    <strong>Subir resúmenes:</strong> Se asocian a tu nombre y carrera en tu Perfil.
                  </span>
                </div>

                <div className="flex items-start gap-2.5">
                  <ThumbsUp className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-medium text-gray-100">
                    <strong>Votar positivamente</strong> apuntes y comentarios de compañeros.
                  </span>
                </div>

                <div className="flex items-start gap-2.5">
                  <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-medium text-gray-100">
                    <strong>Debatir en el Foro:</strong> Crear hilos de consulta por materia.
                  </span>
                </div>

                <div className="flex items-start gap-2.5">
                  <UserCheck className="w-4 h-4 text-fuchsia-400 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-medium text-gray-100">
                    <strong>Mi Perfil Académico:</strong> Visualizá tus resúmenes y su impacto.
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/15 relative z-10">
              <Link
                href="/login"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-unvime-economia hover:bg-orange-600 font-bold text-white shadow-lg transition-all text-xs sm:text-sm"
              >
                <span>Iniciar Sesión como Estudiante</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
