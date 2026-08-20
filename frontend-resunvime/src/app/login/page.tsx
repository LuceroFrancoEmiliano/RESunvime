'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import Navbar from '../../components/layout/Navbar/Navbar';
import Footer from '../../components/layout/Footer/Footer';
import { Escuela, Carrera } from '../../types';
import {
  LogIn,
  UserPlus,
  Mail,
  Lock,
  User,
  GraduationCap,
  Phone,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
  Eye,
  EyeOff,
  Building2
} from 'lucide-react';

function LoginFormContent() {
  const { login, isAuthenticated } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  // Modo activo: 'login' o 'register'
  const [mode, setMode] = useState<'login' | 'register'>('login');

  // Catálogo de escuelas y carreras
  const [escuelas, setEscuelas] = useState<Escuela[]>([]);
  const [carreras, setCarreras] = useState<Carrera[]>([]);

  useEffect(() => {
    async function loadCatalog() {
      try {
        const [escData, carrData] = await Promise.all([
          api.getEscuelas(),
          api.getCarreras()
        ]);
        setEscuelas(escData);
        setCarreras(carrData);
        if (carrData.length > 0) {
          setRegIdCarrera(carrData[0].id_carrera);
        }
      } catch (e) {
        console.error('Error cargando catálogo:', e);
      }
    }
    loadCatalog();
  }, []);

  useEffect(() => {
    if (searchParams?.get('mode') === 'register') {
      setMode('register');
    }
  }, [searchParams]);

  // Estados de Login
  const [email, setEmail] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Estados de Registro
  const [regNombre, setRegNombre] = useState('');
  const [regApellido, setRegApellido] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regContrasena, setRegContrasena] = useState('');
  const [regTelefono, setRegTelefono] = useState('');
  const [regIdEscuela, setRegIdEscuela] = useState<number>(0); // 0 = Todas las escuelas
  const [regIdCarrera, setRegIdCarrera] = useState<number>(1);
  const [showRegPassword, setShowRegPassword] = useState(false);

  // Filtrar carreras según la escuela seleccionada
  const carrerasDisponibles = useMemo(() => {
    if (regIdEscuela === 0) {
      return carreras;
    }
    return carreras.filter((c) => c.id_escuela === regIdEscuela);
  }, [carreras, regIdEscuela]);

  // Manejar cambio de escuela y actualizar carrera por defecto
  const handleEscuelaChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const escId = Number(e.target.value);
    setRegIdEscuela(escId);
    if (escId === 0) {
      setRegIdCarrera(carreras[0]?.id_carrera || 1);
    } else {
      const firstCarrera = carreras.find((c) => c.id_escuela === escId);
      if (firstCarrera) {
        setRegIdCarrera(firstCarrera.id_carrera);
      }
    }
  };

  // Estados de retroalimentación
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Si ya está autenticado, redirigir al perfil
  useEffect(() => {
    if (isAuthenticated) {
      router.push('/perfil');
    }
  }, [isAuthenticated, router]);

  // Manejar Login
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setLoading(true);

    try {
      const usuario = await api.login(email.trim(), contrasena);
      login(usuario);
      router.push('/perfil');
    } catch (err: any) {
      console.warn('Error en login con backend:', err);
      setError(err.message || 'Email o contraseña incorrectos. Verificá tus credenciales.');
    } finally {
      setLoading(false);
    }
  };

  // Manejar Registro
  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (!regNombre.trim() || !regApellido.trim() || !regEmail.trim() || !regContrasena) {
      setError('Por favor completá todos los campos obligatorios (*)');
      return;
    }

    if (regContrasena.length < 6) {
      setError('La contraseña debe contener al menos 6 caracteres');
      return;
    }

    setLoading(true);

    try {
      // 1. Enviar registro al backend de Spring Boot (Oracle DB)
      await api.registrarUsuario({
        nombre: regNombre.trim(),
        apellido: regApellido.trim(),
        email: regEmail.trim().toLowerCase(),
        contrasena: regContrasena,
        nroTelefono: regTelefono.trim() || undefined,
        idCarrera: Number(regIdCarrera)
      });

      // 2. Pre-llenar el correo en el formulario de login y mostrar mensaje de éxito
      setEmail(regEmail.trim().toLowerCase());
      setContrasena('');
      setSuccessMsg('¡Tu cuenta ha sido creada exitosamente! Ya podés iniciar sesión con tus credenciales.');
      setMode('login');

      // 3. Limpiar los campos del registro
      setRegNombre('');
      setRegApellido('');
      setRegEmail('');
      setRegContrasena('');
      setRegTelefono('');
    } catch (err: any) {
      console.error('Error al registrar usuario:', err);
      setError(err.message || 'No se pudo completar el registro. Es posible que el correo ya esté registrado.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-6 border border-gray-200/90 shadow-xl w-full relative overflow-hidden">
      {/* Luz decorativa superior */}
      <div className="h-1.5 w-full absolute top-0 left-0 bg-linear-to-r from-unvime-salud via-sky-500 to-unvime-economia" />

      {/* Encabezado y Logo */}
      <div className="text-center mb-4">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-xl bg-gray-100/80 border border-gray-200 font-black text-base text-unvime-dark mb-1.5 shadow-2xs">
          <span className="text-unvime-salud font-black">RES</span>
          <span className="font-black">UNVIME</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight leading-tight">
          {mode === 'login' ? 'Bienvenido de nuevo' : 'Crear tu Cuenta'}
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          {mode === 'login'
            ? 'Ingresá para acceder a tus apuntes, votos y debates'
            : 'Unite a la comunidad académica estudiantil de la UNViMe'}
        </p>
      </div>

      {/* Selector de Pestañas (Iniciar Sesión / Registrarse) */}
      <div className="flex p-1 bg-gray-100 rounded-xl mb-4">
        <button
          type="button"
          onClick={() => {
            setMode('login');
            setError(null);
            setSuccessMsg(null);
          }}
          className={`flex-1 py-2 rounded-lg text-xs sm:text-sm font-black transition-all cursor-pointer flex items-center justify-center gap-2 ${
            mode === 'login'
              ? 'bg-white text-gray-900 shadow-xs'
              : 'text-gray-500 hover:text-gray-900'
          }`}
        >
          <LogIn className="w-4 h-4" />
          <span>Iniciar Sesión</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setMode('register');
            setError(null);
            setSuccessMsg(null);
          }}
          className={`flex-1 py-2 rounded-lg text-xs sm:text-sm font-black transition-all cursor-pointer flex items-center justify-center gap-2 ${
            mode === 'register'
              ? 'bg-white text-gray-900 shadow-xs'
              : 'text-gray-500 hover:text-gray-900'
          }`}
        >
          <UserPlus className="w-4 h-4" />
          <span>Registrarse</span>
        </button>
      </div>

      {/* Mensajes de Alerta */}
      {error && (
        <div className="mb-3 p-3 bg-red-50 border border-red-200 rounded-xl text-xs sm:text-sm text-red-700 flex items-start gap-2.5 animate-in fade-in">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
          <span className="font-semibold">{error}</span>
        </div>
      )}

      {successMsg && (
        <div className="mb-3 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs sm:text-sm text-emerald-800 flex items-start gap-2.5 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
          <span className="font-bold">{successMsg}</span>
        </div>
      )}

      {/* ================================================================= */}
      {/* FORMULARIO DE INICIO DE SESIÓN */}
      {/* ================================================================= */}
      {mode === 'login' && (
        <form onSubmit={handleLoginSubmit} className="space-y-3.5">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              Correo Electrónico
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                <Mail className="w-4 h-4" />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ejemplo@estudiantes.unvime.edu.ar"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-unvime-salud/40 bg-white text-gray-900 font-medium"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              Contraseña
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-unvime-salud/40 bg-white text-gray-900 font-medium"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-unvime-dark hover:bg-gray-800 text-white font-black py-3 px-4 rounded-xl transition-all shadow-md text-xs sm:text-sm cursor-pointer disabled:opacity-50 mt-1.5"
          >
            {loading ? (
              <span>Validando credenciales...</span>
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                <span>Ingresar al Sistema</span>
              </>
            )}
          </button>

          {/* Botón de cambio rápido al registro */}
          <div className="text-center pt-1">
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError(null);
              }}
              className="text-xs font-bold text-unvime-salud hover:underline cursor-pointer"
            >
              ¿No tenés cuenta? Registrate acá
            </button>
          </div>
        </form>
      )}

      {/* ================================================================= */}
      {/* FORMULARIO DE REGISTRO */}
      {/* ================================================================= */}
      {mode === 'register' && (
        <form onSubmit={handleRegisterSubmit} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Nombre */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Nombre *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  required
                  value={regNombre}
                  onChange={(e) => setRegNombre(e.target.value)}
                  placeholder="Mariana"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-unvime-salud/40 bg-white font-medium"
                />
              </div>
            </div>

            {/* Apellido */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Apellido *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  required
                  value={regApellido}
                  onChange={(e) => setRegApellido(e.target.value)}
                  placeholder="García"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-unvime-salud/40 bg-white font-medium"
                />
              </div>
            </div>

            {/* Correo Electrónico */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Correo Electrónico *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="ejemplo@unvime.edu.ar"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-unvime-salud/40 bg-white font-medium"
                />
              </div>
            </div>

            {/* Teléfono */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Teléfono (Opcional)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <Phone className="w-4 h-4" />
                </div>
                <input
                  type="tel"
                  value={regTelefono}
                  onChange={(e) => setRegTelefono(e.target.value)}
                  placeholder="2657-123456"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-unvime-salud/40 bg-white font-medium"
                />
              </div>
            </div>

            {/* Escuela */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Escuela *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <Building2 className="w-4 h-4 text-unvime-salud" />
                </div>
                <select
                  value={regIdEscuela}
                  onChange={handleEscuelaChange}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-unvime-salud/40 bg-white text-gray-900 font-semibold truncate"
                >
                  <option value={0}>Todas las Escuelas</option>
                  {escuelas.map((esc) => (
                    <option key={`escuela-reg-${esc.id_escuela}`} value={esc.id_escuela}>
                      {esc.nombre.replace('Escuela de ', '')}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Carrera */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Carrera *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <GraduationCap className="w-4 h-4 text-unvime-economia" />
                </div>
                <select
                  value={regIdCarrera}
                  onChange={(e) => setRegIdCarrera(Number(e.target.value))}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-unvime-salud/40 bg-white text-gray-900 font-medium truncate"
                >
                  {regIdEscuela === 0 ? (
                    escuelas.map((esc) => {
                      const carrerasDeEscuela = carreras.filter((c) => c.id_escuela === esc.id_escuela);
                      return (
                        <optgroup key={`optgroup-esc-${esc.id_escuela}`} label={esc.nombre}>
                          {carrerasDeEscuela.map((c) => (
                            <option key={`carrera-reg-${c.id_carrera}`} value={c.id_carrera}>
                              {c.nombre}
                            </option>
                          ))}
                        </optgroup>
                      );
                    })
                  ) : (
                    carrerasDisponibles.map((c) => (
                      <option key={`carrera-reg-${c.id_carrera}`} value={c.id_carrera}>
                        {c.nombre}
                      </option>
                    ))
                  )}
                </select>
              </div>
            </div>

            {/* Contraseña */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Contraseña *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showRegPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  value={regContrasena}
                  onChange={(e) => setRegContrasena(e.target.value)}
                  placeholder="Mínimo 6 caracteres"
                  className="w-full pl-9 pr-10 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-unvime-salud/40 bg-white font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowRegPassword(!showRegPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  {showRegPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-unvime-salud hover:bg-sky-600 text-white font-black py-3 px-4 rounded-xl transition-all shadow-md text-xs sm:text-sm cursor-pointer disabled:opacity-50 mt-2"
          >
            {loading ? (
              <span>Registrando usuario en la base de datos...</span>
            ) : (
              <>
                <UserPlus className="w-4 h-4" />
                <span>Crear mi Cuenta UNViMe</span>
              </>
            )}
          </button>

          {/* Botón de cambio rápido al login */}
          <div className="text-center pt-1">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError(null);
              }}
              className="text-xs font-bold text-gray-600 hover:text-unvime-dark hover:underline cursor-pointer"
            >
              ¿Ya tenés una cuenta? Iniciá sesión acá
            </button>
          </div>
        </form>
      )}

      <div className="mt-3 pt-2.5 border-t border-gray-100 text-center">
        <Link href="/" className="text-xs text-gray-500 hover:text-unvime-salud font-medium">
          ← Volver a la página principal
        </Link>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-gray-50/70 flex flex-col justify-between selection:bg-unvime-salud selection:text-white">
      <Navbar />

      <div className="pt-20 pb-8 sm:pt-24 sm:pb-10 max-w-xl mx-auto px-4 sm:px-6 w-full flex-1 flex items-center justify-center">
        <Suspense fallback={<div className="text-center text-xs text-gray-400">Cargando...</div>}>
          <LoginFormContent />
        </Suspense>
      </div>

      <Footer />
    </main>
  );
}
