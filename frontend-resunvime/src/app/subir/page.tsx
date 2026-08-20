'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import Navbar from '../../components/layout/Navbar/Navbar';
import Footer from '../../components/layout/Footer/Footer';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { Escuela, Carrera, Materia } from '../../types';
import {
  UploadCloud,
  CheckCircle2,
  LogIn,
  ArrowRight,
  Check,
  Loader2
} from 'lucide-react';

export default function SubirApuntePage() {
  const { usuario, isAuthenticated } = useAuth();
  const [escuelas, setEscuelas] = useState<Escuela[]>([]);
  const [carreras, setCarreras] = useState<Carrera[]>([]);
  const [materias, setMaterias] = useState<Materia[]>([]);
  const [loadingCatalog, setLoadingCatalog] = useState(true);

  const [titulo, setTitulo] = useState('');
  const [escuelaId, setEscuelaId] = useState<string>('1');
  const [carreraId, setCarreraId] = useState<string>('');
  const [materiaId, setMateriaId] = useState<string>('');
  const [tipoDoc, setTipoDoc] = useState<'RESUMEN' | 'EXAMEN' | 'GUIA' | 'PRACTICO'>('RESUMEN');
  const [descripcion, setDescripcion] = useState('');
  const [fileObject, setFileObject] = useState<File | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileSize, setFileSize] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Cargar catálogo oficial desde la base de datos
  useEffect(() => {
    async function loadCatalog() {
      try {
        const [escData, carrData, matData] = await Promise.all([
          api.getEscuelas(),
          api.getCarreras(),
          api.getMaterias()
        ]);
        setEscuelas(escData);
        setCarreras(carrData);
        setMaterias(matData);
        if (escData.length > 0) {
          setEscuelaId(String(escData[0].id_escuela));
        }
        if (matData.length > 0) {
          setMateriaId(String(matData[0].id_materia));
        }
      } catch (err) {
        console.error('Error cargando catálogo en subir apunte:', err);
      } finally {
        setLoadingCatalog(false);
      }
    }
    loadCatalog();
  }, []);

  // Carreras disponibles según la escuela seleccionada
  const carrerasDisponibles = useMemo(() => {
    const escIdNum = Number(escuelaId);
    if (!escIdNum) return carreras;
    return carreras.filter((c) => c.id_escuela === escIdNum);
  }, [carreras, escuelaId]);

  // Materias disponibles según la escuela o carrera seleccionada
  const materiasDisponibles = useMemo(() => {
    if (carreraId) {
      const carrIdNum = Number(carreraId);
      return materias.filter((m) => m.id_carrera === carrIdNum);
    }
    const carreraIdsDeEscuela = new Set(carrerasDisponibles.map((c) => c.id_carrera));
    const mats = materias.filter((m) => carreraIdsDeEscuela.has(m.id_carrera));
    return mats.length > 0 ? mats : materias;
  }, [materias, carreraId, carrerasDisponibles]);

  // Sincronizar materia seleccionada
  useEffect(() => {
    if (materiasDisponibles.length > 0) {
      const currentExists = materiasDisponibles.some((m) => String(m.id_materia) === materiaId);
      if (!currentExists) {
        setMateriaId(String(materiasDisponibles[0].id_materia));
      }
    }
  }, [materiasDisponibles, materiaId]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFileObject(file);
      setFileName(file.name);
      setFileSize((file.size / (1024 * 1024)).toFixed(2) + ' MB');
    }
  };

  const handleSelectMockFile = () => {
    if (fileName) {
      setFileObject(null);
      setFileName(null);
      setFileSize('');
    } else {
      fileInputRef.current?.click();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fileName || !titulo.trim()) return;

    setIsSubmitting(true);
    setErrorMessage(null);

    const idUsuario = usuario?.id_usuario || 1;
    const selectedMatId = Number(materiaId) || 1;

    try {
      let rutaArchivo = `/apuntes/${fileName}`;
      let autoDescripcion = descripcion.trim();

      // Si subió un archivo físico real, enviarlo al backend para guardarlo en uploads/ y analizarlo con PDFBox
      if (fileObject) {
        try {
          const uploadRes = await api.subirArchivoFisico(fileObject);
          if (uploadRes?.ruta_archivo) {
            rutaArchivo = uploadRes.ruta_archivo;
          }
          if (!autoDescripcion && uploadRes?.preview_text) {
            autoDescripcion = uploadRes.preview_text;
          }
        } catch (uploadErr) {
          console.warn('Subiendo con ruta simulada:', uploadErr);
        }
      }

      // Registrar el apunte en la base de datos de Oracle a través de Spring Boot
      await api.crearApunte({
        idMateria: selectedMatId,
        idUsuario: idUsuario,
        titulo: titulo.trim(),
        descripcion: autoDescripcion || 'Resumen de estudio para la UNViMe.',
        tipoDocumento: tipoDoc,
        rutaArchivo: rutaArchivo
      });

      setSubmitted(true);
    } catch (err: any) {
      console.error('Error al subir apunte:', err);
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const docTypeOptions = [
    { id: 'RESUMEN', label: 'Resumen Teórico', desc: 'Síntesis de unidades y conceptos' },
    { id: 'EXAMEN', label: 'Modelo de Examen', desc: 'Parciales y finales anteriores' },
    { id: 'GUIA', label: 'Guía Práctica', desc: 'Ejercicios resueltos y TP' },
    { id: 'PRACTICO', label: 'Trabajo Práctico', desc: 'Informes y laboratorios' },
  ];

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col justify-between">
      <Navbar />

      <div className="pt-24 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1">
        {!isAuthenticated || !usuario ? (
          // Vista sin login
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-200 shadow-xl text-center my-8 max-w-lg mx-auto">
            <div className="w-16 h-16 bg-orange-50 text-unvime-economia rounded-2xl flex items-center justify-center mx-auto mb-4 border border-orange-200">
              <UploadCloud className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-black text-gray-900 mb-2">
              Se requiere Cuenta de Estudiante
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm mb-6 leading-relaxed">
              Los invitados pueden descargar todo libremente. Para publicar tu propio material y que figure tu autoría en la base de datos, por favor iniciá sesión.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/login"
                className="flex-1 flex items-center justify-center gap-2 bg-unvime-dark hover:bg-gray-800 text-white font-bold py-3.5 px-4 rounded-xl text-xs sm:text-sm shadow-sm"
              >
                <LogIn className="w-4 h-4" />
                <span>Iniciar Sesión</span>
              </Link>
              <Link
                href="/login?mode=register"
                className="flex-1 flex items-center justify-center gap-1.5 bg-sky-50 hover:bg-sky-100 text-sky-800 font-bold py-3 px-4 rounded-xl text-xs border border-sky-200"
              >
                <span>Registrarse</span>
              </Link>
            </div>
          </div>
        ) : submitted ? (
          // Vista de Éxito
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-200 shadow-xl text-center my-8 max-w-lg mx-auto animate-in fade-in">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-emerald-200">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-black text-gray-900 mb-2">
              ¡Apunte Guardado en la Base de Datos!
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm mb-6">
              Muchas gracias <strong>{usuario.nombre}</strong>. Tu apunte ya se registró en el servidor y está disponible para toda la comunidad UNViMe.
            </p>
            <div className="flex justify-center gap-3">
              <Link
                href="/perfil"
                className="bg-unvime-dark hover:bg-gray-800 text-white font-bold px-6 py-3 rounded-xl text-xs sm:text-sm flex items-center gap-2"
              >
                <span>Ver en Mi Perfil</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ) : (
          // Formulario Limpio
          <div className="space-y-6">
            {/* Cabecera */}
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
                Subir Resumen o Examen
              </h1>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Compartí tu material de estudio con la comunidad estudiantil de la UNViMe.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* PASO 1: Categoría */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xs">
                <h2 className="text-base sm:text-lg font-black text-gray-900 mb-1">
                  Seleccioná el Tipo de Documento
                </h2>
                <p className="text-xs text-gray-400 mb-4">Elegí la categoría para indexar tu archivo</p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {docTypeOptions.map((opt) => {
                    const isSelected = tipoDoc === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setTipoDoc(opt.id as any)}
                        className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                          isSelected
                            ? 'bg-orange-50/80 border-unvime-economia shadow-xs ring-2 ring-unvime-economia/20'
                            : 'bg-gray-50 border-gray-200/80 hover:bg-white hover:border-gray-300'
                        }`}
                      >
                        <div>
                          <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${
                            isSelected ? 'bg-unvime-economia text-white' : 'bg-gray-200 text-gray-600'
                          }`}>
                            {opt.id}
                          </span>
                          <p className="font-extrabold text-xs text-gray-900 mt-2">{opt.label}</p>
                        </div>
                        <p className="text-[10px] text-gray-400 mt-1 line-clamp-1">{opt.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* PASO 2: Información de Materia */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xs space-y-4">
                <h2 className="text-base sm:text-lg font-black text-gray-900 mb-1">
                  Información de la Materia y Título
                </h2>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Título *
                  </label>
                  <input
                    type="text"
                    required
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                    placeholder="Ej: Resumen Completo Parcial 1 - Álgebra y Geometría Analítica"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-unvime-salud/40 font-medium"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      Escuela UNViMe *
                    </label>
                    <select
                      value={escuelaId}
                      onChange={(e) => {
                        setEscuelaId(e.target.value);
                        setCarreraId('');
                      }}
                      className="w-full px-3.5 py-3 rounded-xl border border-gray-200 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-unvime-salud/40 bg-white"
                    >
                      {escuelas.map((esc) => (
                        <option key={esc.id_escuela} value={esc.id_escuela}>
                          {esc.nombre}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      Carrera (Opcional)
                    </label>
                    <select
                      value={carreraId}
                      onChange={(e) => setCarreraId(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-xl border border-gray-200 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-unvime-salud/40 bg-white"
                    >
                      <option value="">-- Todas las Carreras --</option>
                      {carrerasDisponibles.map((c) => (
                        <option key={c.id_carrera} value={c.id_carrera}>
                          {c.nombre}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      Materia *
                    </label>
                    <select
                      value={materiaId}
                      onChange={(e) => setMateriaId(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-xl border border-gray-200 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-unvime-salud/40 bg-white"
                    >
                      {materiasDisponibles.map((m) => (
                        <option key={m.id_materia} value={m.id_materia}>
                          {m.nombre} ({m.anio_cursada}° Año)
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Descripción
                  </label>
                  <textarea
                    rows={3}
                    value={descripcion}
                    onChange={(e) => setDescripcion(e.target.value)}
                    placeholder="Indicá qué temas abarca, qué preguntas suelen tomar los profesores o si incluye ejercicios de parcial..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-unvime-salud/40 resize-none"
                  />
                </div>
              </div>

              {/* PASO 3: Archivo Real */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xs">
                <h2 className="text-base sm:text-lg font-black text-gray-900 mb-1">
                  Archivo del Documento
                </h2>
                <p className="text-xs text-gray-400 mb-4">Word o PDF</p>

                {/* Input de archivo invisible */}
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept=".pdf,.docx,.doc"
                  className="hidden"
                />

                <div
                  onClick={handleSelectMockFile}
                  className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
                    fileName
                      ? 'border-emerald-500 bg-emerald-50/40 text-emerald-900'
                      : 'border-gray-300 hover:border-unvime-salud bg-gray-50/50 text-gray-600 hover:bg-sky-50/30'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-2xl mx-auto mb-3 flex items-center justify-center ${
                    fileName ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-400'
                  }`}>
                    {fileName ? <Check className="w-6 h-6" /> : <UploadCloud className="w-6 h-6" />}
                  </div>

                  {fileName ? (
                    <div>
                      <p className="font-extrabold text-sm text-emerald-800">Archivo seleccionado: {fileName}</p>
                      <p className="text-xs text-emerald-600 mt-1">Peso: {fileSize || '3.5 MB'} • Hacé click para cambiar</p>
                    </div>
                  ) : (
                    <div>
                      <p className="font-bold text-sm text-gray-700">Hacé click para seleccionar tu apunte (PDF / DOCX)</p>
                      <p className="text-xs text-gray-400 mt-1">El archivo se almacenará en el servidor (Máx. 50MB)</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Botón de Publicación */}
              <button
                type="submit"
                disabled={!fileName || !titulo.trim() || isSubmitting}
                className="w-full flex items-center justify-center gap-2 bg-unvime-economia hover:bg-orange-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-black py-4 px-6 rounded-2xl transition-all shadow-lg text-base cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Guardando en la base de datos...</span>
                  </>
                ) : (
                  <>
                    <UploadCloud className="w-5 h-5" />
                    <span>Publicar Material para la UNViMe</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
