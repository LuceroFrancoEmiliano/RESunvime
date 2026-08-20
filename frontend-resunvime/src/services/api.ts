import { Usuario, Escuela, Carrera, Materia, Apunte, TemaForo, ComentarioForo, TipoDocumento } from '../types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

function getEscuelaColor(nombre?: string): 'salud' | 'economia' | 'sociales' | 'ingenieria' | 'medicina' {
  if (!nombre) return 'salud';
  const n = nombre.toLowerCase();
  if (n.includes('medicina')) return 'medicina';
  if (n.includes('ingenier') || n.includes('ambient') || n.includes('programad') || n.includes('sistem')) return 'ingenieria';
  if (n.includes('econom') || n.includes('gesti') || n.includes('empresa') || n.includes('diseño') || n.includes('logíst')) return 'economia';
  if (n.includes('social') || n.includes('educa') || n.includes('profesorado')) return 'sociales';
  if (n.includes('salud') || n.includes('kinesio') || n.includes('enferm') || n.includes('obstet') || n.includes('actividad')) return 'salud';
  return 'salud';
}

export function normalizeUsuario(u: any): Usuario {
  if (!u) return u;
  return {
    id_usuario: Number(u.id_usuario ?? u.idUsuario ?? 0),
    nombre: u.nombre ?? '',
    apellido: u.apellido ?? '',
    email: u.email ?? '',
    nro_telefono: u.nro_telefono ?? u.nroTelefono ?? '',
    id_carrera: u.id_carrera ?? u.idCarrera ? Number(u.id_carrera ?? u.idCarrera) : undefined,
    carrera_nombre: u.carrera_nombre ?? u.carreraNombre ?? '',
    escuela_nombre: u.escuela_nombre ?? u.escuelaNombre ?? '',
    fecha_registro: u.fecha_registro ? String(u.fecha_registro) : u.fechaRegistro ? String(u.fechaRegistro) : '',
    avatar_url: u.avatar_url ?? u.avatarUrl
  };
}

export function normalizeApunte(a: any): Apunte {
  if (!a) return a;
  const escNombre = a.escuela_nombre ?? a.escuelaNombre ?? '';
  const color = a.escuela_color ?? a.escuelaColor ?? getEscuelaColor(escNombre || a.carrera_nombre || a.carreraNombre);
  return {
    id_apunte: Number(a.id_apunte ?? a.idApunte ?? 0),
    id_materia: Number(a.id_materia ?? a.idMateria ?? 0),
    id_carrera: a.id_carrera ?? a.idCarrera ? Number(a.id_carrera ?? a.idCarrera) : undefined,
    materia_nombre: a.materia_nombre ?? a.materiaNombre ?? '',
    carrera_nombre: a.carrera_nombre ?? a.carreraNombre ?? '',
    escuela_nombre: escNombre,
    escuela_color: color,
    id_usuario: Number(a.id_usuario ?? a.idUsuario ?? 0),
    autor_nombre: a.autor_nombre ?? a.autorNombre ?? 'Estudiante UNViMe',
    titulo: a.titulo ?? 'Sin título',
    descripcion: a.descripcion ?? '',
    tipo_documento: (a.tipo_documento ?? a.tipoDocumento ?? 'RESUMEN') as TipoDocumento,
    ruta_archivo: a.ruta_archivo ?? a.rutaArchivo ?? '',
    fecha_subida: a.fecha_subida ? String(a.fecha_subida) : a.fechaSubida ? String(a.fechaSubida) : 'Reciente',
    votos_positivos: Number(a.votos_positivos ?? a.votosPositivos ?? 0),
    descargas_count: Number(a.descargas_count ?? a.descargasCount ?? 0),
    paginas: Number(a.paginas || 24),
    preview_text: a.preview_text ?? a.previewText ?? ''
  };
}

export function normalizeComentarioForo(c: any): ComentarioForo {
  if (!c) return c;
  return {
    id_comentario: Number(c.id_comentario ?? c.idComentario ?? 0),
    id_tema: Number(c.id_tema ?? c.idTema ?? 0),
    id_usuario: Number(c.id_usuario ?? c.idUsuario ?? 0),
    autor_nombre: c.autor_nombre ?? c.autorNombre ?? 'Estudiante',
    autor_carrera: c.autor_carrera ?? c.autorCarrera ?? 'UNViMe',
    contenido: c.contenido ?? '',
    fecha_creacion: c.fecha_creacion ? String(c.fecha_creacion) : c.fechaCreacion ? String(c.fechaCreacion) : 'Hace un momento',
    votos_positivos: Number(c.votos_positivos ?? c.votosPositivos ?? 0)
  };
}

export function normalizeTemaForo(t: any): TemaForo {
  if (!t) return t;
  const mat = t.materia_relacionada ?? t.materiaRelacionada ?? '';
  const car = t.autor_carrera ?? t.autorCarrera ?? '';
  const color = t.escuela_color ?? t.escuelaColor ?? getEscuelaColor(car || mat);
  const rawComentarios = t.comentarios || [];
  return {
    id_tema: Number(t.id_tema ?? t.idTema ?? 0),
    titulo: t.titulo ?? '',
    cuerpo: t.cuerpo ?? '',
    id_usuario: Number(t.id_usuario ?? t.idUsuario ?? 0),
    autor_nombre: t.autor_nombre ?? t.autorNombre ?? 'Estudiante UNViMe',
    autor_carrera: car || 'UNViMe',
    escuela_color: color,
    materia_relacionada: mat,
    fecha_creacion: t.fecha_creacion ? String(t.fecha_creacion) : t.fechaCreacion ? String(t.fechaCreacion) : 'Reciente',
    respuestas_count: Number(t.respuestas_count ?? t.respuestasCount ?? (Array.isArray(rawComentarios) ? rawComentarios.length : 0)),
    votos_positivos: Number(t.votos_positivos ?? t.votosPositivos ?? 0),
    etiquetas: Array.isArray(t.etiquetas) && t.etiquetas.length > 0 ? t.etiquetas : (mat ? [mat] : ['UNViMe']),
    comentarios: Array.isArray(rawComentarios) ? rawComentarios.map(normalizeComentarioForo) : []
  };
}

const ESCUELA_METADATA_MAP: Record<number, {
  slug: string;
  descripcion: string;
  colorKey: 'salud' | 'economia' | 'sociales' | 'ingenieria' | 'medicina';
  hexColor: string;
  bgLight: string;
  textColor: string;
  badgeBg: string;
  carrerasDestacadas: string[];
}> = {
  1: {
    slug: 'ciencias-de-la-salud',
    descripcion: 'Formación humanística y científica en el cuidado, rehabilitación y bienestar integral de las personas.',
    colorKey: 'salud',
    hexColor: '#0ea5e9',
    bgLight: 'bg-sky-50',
    textColor: 'text-sky-600',
    badgeBg: 'bg-sky-100 text-sky-800 border-sky-200',
    carrerasDestacadas: ['Licenciatura en Kinesiología y Fisiatría', 'Licenciatura en Obstetricia', 'Licenciatura en Enfermería', 'Licenciatura en Actividad Física']
  },
  2: {
    slug: 'gestion-de-empresas-y-economia',
    descripcion: 'Liderazgo, finanzas, comunicación y gestión estratégica orientada al desarrollo socioeconómico.',
    colorKey: 'economia',
    hexColor: '#f97316',
    bgLight: 'bg-orange-50',
    textColor: 'text-orange-600',
    badgeBg: 'bg-orange-100 text-orange-800 border-orange-200',
    carrerasDestacadas: ['Licenciatura en Economía', 'Licenciatura en Diseño de Comunicación', 'Licenciatura en Logística', 'Tec. Univ. en Gestión Deportiva']
  },
  3: {
    slug: 'ciencias-sociales-y-educacion',
    descripcion: 'Compromiso pedagógico, transformación cultural y formación docente con mirada crítica e inclusiva.',
    colorKey: 'sociales',
    hexColor: '#d946ef',
    bgLight: 'bg-fuchsia-50',
    textColor: 'text-fuchsia-600',
    badgeBg: 'bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200',
    carrerasDestacadas: ['Profesorado de Educación Inicial', 'Profesorado de Educación Primaria']
  },
  4: {
    slug: 'ingenieria-y-ciencias-ambientales',
    descripcion: 'Innovación tecnológica, desarrollo de software, agroindustria y gestión sustentable de los recursos.',
    colorKey: 'ingenieria',
    hexColor: '#10b981',
    bgLight: 'bg-emerald-50',
    textColor: 'text-emerald-600',
    badgeBg: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    carrerasDestacadas: ['Tec. Univ. en Programación', 'Ingeniería en Sistemas de Información', 'Ingeniería en Agroalimentos', 'Tec. Univ. en Gestión Ambiental']
  },
  5: {
    slug: 'medicina',
    descripcion: 'Excelencia médica y compromiso con la salud comunitaria.',
    colorKey: 'medicina',
    hexColor: '#ef4444',
    bgLight: 'bg-rose-50',
    textColor: 'text-rose-600',
    badgeBg: 'bg-rose-100 text-rose-800 border-rose-200',
    carrerasDestacadas: ['Medicina']
  }
};

export function normalizeEscuela(e: any): Escuela {
  if (!e) return e;
  const id = Number(e.id_escuela ?? e.idEscuela ?? 0);
  const meta = ESCUELA_METADATA_MAP[id] || {
    slug: (e.nombre || '').toLowerCase().replace(/\s+/g, '-'),
    descripcion: 'Carreras y programas académicos oficiales de la UNViMe.',
    colorKey: getEscuelaColor(e.nombre),
    hexColor: '#0ea5e9',
    bgLight: 'bg-sky-50',
    textColor: 'text-sky-600',
    badgeBg: 'bg-sky-100 text-sky-800 border-sky-200',
    carrerasDestacadas: []
  };

  return {
    id_escuela: id,
    nombre: e.nombre ?? '',
    slug: meta.slug,
    descripcion: meta.descripcion,
    colorKey: meta.colorKey,
    hexColor: meta.hexColor,
    bgLight: meta.bgLight,
    textColor: meta.textColor,
    badgeBg: meta.badgeBg,
    carrerasCount: Number(e.carrerasCount || e.carreras_count || (meta.carrerasDestacadas?.length || 0)),
    resumenesCount: Number(e.resumenesCount || e.resumenes_count || 0),
    carrerasDestacadas: meta.carrerasDestacadas
  };
}

export function normalizeMateria(m: any): Materia {
  if (!m) return m;
  return {
    id_materia: Number(m.id_materia ?? m.idMateria ?? 0),
    id_carrera: Number(m.id_carrera ?? m.idCarrera ?? 0),
    nombre: m.nombre ?? '',
    anio_cursada: Number(m.anio_cursada ?? m.anioCursada ?? 1),
    tipo_duracion: m.tipo_duracion ?? m.tipoDuracion ?? 'ANUAL'
  };
}

export function normalizeCarrera(c: any): Carrera {
  if (!c) return c;
  return {
    id_carrera: Number(c.id_carrera ?? c.idCarrera ?? 0),
    id_escuela: Number(c.id_escuela ?? c.idEscuela ?? 0),
    nombre: c.nombre ?? '',
    duracion_anios: c.duracion_anios ?? c.duracionAnios,
    descripcion: c.descripcion
  };
}

export const api = {
  // ==========================================
  // AUTENTICACIÓN Y USUARIOS
  // ==========================================
  async login(email: string, contrasena: string): Promise<Usuario> {
    const res = await fetch(`${API_BASE_URL}/usuarios/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, contrasena })
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.error || 'Credenciales inválidas');
    }

    const data = await res.json();
    return normalizeUsuario(data);
  },

  async registrarUsuario(data: {
    nombre: string;
    apellido: string;
    email: string;
    contrasena: string;
    nroTelefono?: string;
    idCarrera: number;
  }): Promise<any> {
    const res = await fetch(`${API_BASE_URL}/usuarios/registro`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.error || 'Error al registrar usuario');
    }

    return res.json().catch(() => ({ message: 'Registrado con éxito' }));
  },

  // ==========================================
  // ESCUELAS, CARRERAS Y MATERIAS (DESDE LA BASE DE DATOS)
  // ==========================================
  async getEscuelas(): Promise<Escuela[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/escuelas`, { cache: 'no-store' });
      if (!res.ok) throw new Error('Error al obtener escuelas');
      const data = await res.json();
      return Array.isArray(data) ? data.map(normalizeEscuela) : [];
    } catch (e) {
      console.error('Error cargando escuelas de la API:', e);
      return [];
    }
  },

  async getEscuelaPorId(idEscuela: number): Promise<Escuela | null> {
    try {
      const res = await fetch(`${API_BASE_URL}/escuelas/${idEscuela}`, { cache: 'no-store' });
      if (!res.ok) return null;
      const data = await res.json();
      return normalizeEscuela(data);
    } catch (e) {
      console.error('Error cargando escuela por ID:', e);
      return null;
    }
  },

  async getCarreras(): Promise<Carrera[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/carreras`, { cache: 'no-store' });
      if (!res.ok) throw new Error('Error al obtener carreras');
      const data = await res.json();
      return Array.isArray(data) ? data.map(normalizeCarrera) : [];
    } catch (e) {
      console.error('Error cargando carreras de la API:', e);
      return [];
    }
  },

  async getCarrerasPorEscuela(idEscuela: number): Promise<Carrera[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/carreras/escuela/${idEscuela}`, { cache: 'no-store' });
      if (!res.ok) throw new Error('Error al obtener carreras por escuela');
      const data = await res.json();
      return Array.isArray(data) ? data.map(normalizeCarrera) : [];
    } catch (e) {
      console.error('Error cargando carreras por escuela:', e);
      return [];
    }
  },

  async getCarreraPorId(idCarrera: number): Promise<Carrera | null> {
    try {
      const res = await fetch(`${API_BASE_URL}/carreras/${idCarrera}`, { cache: 'no-store' });
      if (!res.ok) return null;
      const data = await res.json();
      return normalizeCarrera(data);
    } catch (e) {
      console.error('Error cargando carrera por ID:', e);
      return null;
    }
  },

  async getMaterias(): Promise<Materia[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/materias`, { cache: 'no-store' });
      if (!res.ok) throw new Error('Error al obtener materias');
      const data = await res.json();
      return Array.isArray(data) ? data.map(normalizeMateria) : [];
    } catch (e) {
      console.error('Error cargando materias de la API:', e);
      return [];
    }
  },

  async getMateriaPorId(idMateria: number): Promise<Materia | null> {
    try {
      const res = await fetch(`${API_BASE_URL}/materias/${idMateria}`, { cache: 'no-store' });
      if (!res.ok) return null;
      const data = await res.json();
      return normalizeMateria(data);
    } catch (e) {
      console.error('Error cargando materia por ID:', e);
      return null;
    }
  },

  async getMateriasPorCarrera(idCarrera: number): Promise<Materia[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/materias/carrera/${idCarrera}`, { cache: 'no-store' });
      if (!res.ok) throw new Error('Error al obtener materias');
      const data = await res.json();
      return Array.isArray(data) ? data.map(normalizeMateria) : [];
    } catch (e) {
      console.error('Error cargando materias por carrera:', e);
      return [];
    }
  },

  async getMateriasPorCarreraYAnio(idCarrera: number, anio: number): Promise<Materia[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/materias/carrera/${idCarrera}/anio/${anio}`, { cache: 'no-store' });
      if (!res.ok) return [];
      const data = await res.json();
      return Array.isArray(data) ? data.map(normalizeMateria) : [];
    } catch (e) {
      console.error('Error cargando materias por carrera y año:', e);
      return [];
    }
  },

  // ==========================================
  // APUNTES Y RESÚMENES (PERSISTENCIA Y ARCHIVOS)
  // ==========================================
  async getApuntes(): Promise<Apunte[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/apuntes`, { cache: 'no-store' });
      if (!res.ok) return [];
      const data = await res.json();
      return Array.isArray(data) ? data.map(normalizeApunte) : [];
    } catch (e) {
      console.warn('Servidor inaccesible:', e);
      return [];
    }
  },

  async getApuntePorId(idApunte: number): Promise<Apunte | null> {
    try {
      const res = await fetch(`${API_BASE_URL}/apuntes/${idApunte}`, { cache: 'no-store' });
      if (!res.ok) return null;
      const data = await res.json();
      return normalizeApunte(data);
    } catch (e) {
      return null;
    }
  },

  async getApuntesPorUsuario(idUsuario: number): Promise<Apunte[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/apuntes/usuario/${idUsuario}`, { cache: 'no-store' });
      if (!res.ok) return [];
      const data = await res.json();
      return Array.isArray(data) ? data.map(normalizeApunte) : [];
    } catch (e) {
      return [];
    }
  },

  async getApuntesPorCarrera(idCarrera: number): Promise<Apunte[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/apuntes/carrera/${idCarrera}`, { cache: 'no-store' });
      if (!res.ok) return [];
      const data = await res.json();
      return Array.isArray(data) ? data.map(normalizeApunte) : [];
    } catch (e) {
      return [];
    }
  },

  getPdfViewUrl(rutaArchivo?: string): string {
    if (!rutaArchivo) return '';
    if (rutaArchivo.startsWith('http://') || rutaArchivo.startsWith('https://')) {
      return rutaArchivo;
    }
    const fileName = rutaArchivo.replace(/^\/?uploads\//, '');
    return `${API_BASE_URL}/apuntes/archivo/${fileName}`;
  },

  async subirArchivoFisico(file: File): Promise<{
    ruta_archivo: string;
    nombre_original: string;
    paginas?: number;
    preview_text?: string;
  }> {
    const formData = new FormData();
    formData.append('file', file);

    const res = await fetch(`${API_BASE_URL}/apuntes/subir-archivo`, {
      method: 'POST',
      body: formData
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Error al guardar el archivo en el servidor');
    }

    return res.json();
  },

  async crearApunte(data: {
    idMateria: number;
    idUsuario: number;
    titulo: string;
    descripcion?: string;
    tipoDocumento: string;
    rutaArchivo: string;
  }): Promise<any> {
    const res = await fetch(`${API_BASE_URL}/apuntes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.error || 'Error al registrar apunte en la base de datos');
    }

    return res.json().catch(() => ({ message: 'Apunte creado' }));
  },

  async editarApunte(idApunte: number, data: {
    titulo: string;
    descripcion?: string;
    tipo_documento: string;
    ruta_archivo?: string;
    id_materia?: number;
  }): Promise<any> {
    const payload = {
      titulo: data.titulo,
      descripcion: data.descripcion,
      tipoDocumento: data.tipo_documento,
      rutaArchivo: data.ruta_archivo,
      idMateria: data.id_materia
    };

    const res = await fetch(`${API_BASE_URL}/apuntes/${idApunte}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.error || 'Error al actualizar apunte');
    }

    return res.json().catch(() => ({ message: 'Apunte actualizado' }));
  },

  async eliminarApunte(idApunte: number): Promise<any> {
    const res = await fetch(`${API_BASE_URL}/apuntes/${idApunte}`, {
      method: 'DELETE'
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.error || 'Error al eliminar apunte');
    }

    return res.json().catch(() => ({ message: 'Apunte eliminado' }));
  },

  async votarApunte(idApunte: number): Promise<any> {
    const res = await fetch(`${API_BASE_URL}/apuntes/${idApunte}/votar`, {
      method: 'POST'
    });
    return res.json().catch(() => ({ message: 'Voto registrado' }));
  },

  async desvotarApunte(idApunte: number): Promise<any> {
    const res = await fetch(`${API_BASE_URL}/apuntes/${idApunte}/desvotar`, {
      method: 'POST'
    });
    return res.json().catch(() => ({ message: 'Voto retirado' }));
  },

  async registrarDescarga(idApunte: number): Promise<any> {
    const res = await fetch(`${API_BASE_URL}/apuntes/${idApunte}/descarga`, {
      method: 'POST'
    });
    return res.json().catch(() => ({ message: 'Descarga registrada' }));
  },

  // ==========================================
  // FORO Y DEBATES ESTUDIANTILES (PERSISTENCIA TOTAL)
  // ==========================================
  async getTemasForo(): Promise<TemaForo[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/foro/temas`, { cache: 'no-store' });
      if (!res.ok) return [];
      const data = await res.json();
      return Array.isArray(data) ? data.map(normalizeTemaForo) : [];
    } catch (e) {
      console.warn('Servidor inaccesible:', e);
      return [];
    }
  },

  async getTemaForoPorId(idTema: number): Promise<TemaForo | null> {
    try {
      const res = await fetch(`${API_BASE_URL}/foro/temas/${idTema}`, { cache: 'no-store' });
      if (!res.ok) return null;
      const data = await res.json();
      return normalizeTemaForo(data);
    } catch (e) {
      return null;
    }
  },

  async getComentariosTema(idTema: number): Promise<ComentarioForo[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/foro/temas/${idTema}/comentarios`, { cache: 'no-store' });
      if (!res.ok) return [];
      const data = await res.json();
      return Array.isArray(data) ? data.map(normalizeComentarioForo) : [];
    } catch (e) {
      return [];
    }
  },

  async crearTemaForo(data: {
    titulo: string;
    cuerpo: string;
    idUsuario: number;
    materiaRelacionada?: string;
  }): Promise<any> {
    const res = await fetch(`${API_BASE_URL}/foro/temas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.error || 'Error al publicar tema en la base de datos');
    }

    return res.json().catch(() => ({ message: 'Tema creado' }));
  },

  async eliminarTemaForo(idTema: number): Promise<any> {
    const res = await fetch(`${API_BASE_URL}/foro/temas/${idTema}`, {
      method: 'DELETE'
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.error || 'Error al eliminar tema');
    }

    return res.json().catch(() => ({ message: 'Tema eliminado' }));
  },

  async crearComentario(idTema: number, data: { idUsuario: number; contenido: string }): Promise<any> {
    const res = await fetch(`${API_BASE_URL}/foro/temas/${idTema}/comentarios`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.error || 'Error al guardar comentario en la base de datos');
    }

    return res.json().catch(() => ({ message: 'Comentario creado' }));
  },

  async editarComentario(idComentario: number, contenido: string): Promise<any> {
    if (!idComentario) return { message: 'Sin id' };
    const res = await fetch(`${API_BASE_URL}/foro/comentarios/${idComentario}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contenido })
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.error || 'Error al actualizar comentario');
    }

    return res.json().catch(() => ({ message: 'Comentario actualizado' }));
  },

  async eliminarComentario(idComentario: number): Promise<any> {
    if (!idComentario) return { message: 'Sin id' };
    const res = await fetch(`${API_BASE_URL}/foro/comentarios/${idComentario}`, {
      method: 'DELETE'
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.error || 'Error al eliminar comentario de la base de datos');
    }

    return res.json().catch(() => ({ message: 'Comentario eliminado' }));
  },

  async votarTema(idTema: number): Promise<any> {
    try {
      const res = await fetch(`${API_BASE_URL}/foro/temas/${idTema}/votar`, {
        method: 'POST'
      });
      return await res.json().catch(() => ({ message: 'Voto registrado' }));
    } catch {
      return { message: 'Voto registrado localmente' };
    }
  },

  async desvotarTema(idTema: number): Promise<any> {
    try {
      const res = await fetch(`${API_BASE_URL}/foro/temas/${idTema}/desvotar`, {
        method: 'POST'
      });
      return await res.json().catch(() => ({ message: 'Voto retirado' }));
    } catch {
      return { message: 'Voto retirado localmente' };
    }
  },

  async votarComentario(idComentario: number): Promise<any> {
    if (!idComentario) return { message: 'Sin id' };
    try {
      const res = await fetch(`${API_BASE_URL}/foro/comentarios/${idComentario}/votar`, {
        method: 'POST'
      });
      return await res.json().catch(() => ({ message: 'Voto registrado' }));
    } catch {
      return { message: 'Voto registrado localmente' };
    }
  },

  async desvotarComentario(idComentario: number): Promise<any> {
    if (!idComentario) return { message: 'Sin id' };
    try {
      const res = await fetch(`${API_BASE_URL}/foro/comentarios/${idComentario}/desvotar`, {
        method: 'POST'
      });
      return await res.json().catch(() => ({ message: 'Voto retirado' }));
    } catch {
      return { message: 'Voto retirado localmente' };
    }
  },

  // ==========================================
  // VOTOS PERSISTENTES MULTIDISPOSITIVO (ORACLE DB)
  // ==========================================
  async getVotosUsuario(idUsuario: number): Promise<{ temas: number[]; comentarios: number[]; apuntes: number[] }> {
    if (!idUsuario) return { temas: [], comentarios: [], apuntes: [] };
    try {
      const res = await fetch(`${API_BASE_URL}/votos/usuario/${idUsuario}`, { cache: 'no-store' });
      if (!res.ok) return { temas: [], comentarios: [], apuntes: [] };
      return await res.json();
    } catch {
      return { temas: [], comentarios: [], apuntes: [] };
    }
  },

  async toggleVotoTema(idTema: number, idUsuario: number): Promise<{ voted: boolean; votos: number; message: string }> {
    try {
      const res = await fetch(`${API_BASE_URL}/votos/temas/${idTema}/toggle`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idUsuario: idUsuario || 1 })
      });
      if (!res.ok) throw new Error('Error al alternar voto');
      return await res.json();
    } catch {
      return { voted: true, votos: 1, message: 'Voto alternado' };
    }
  },

  async toggleVotoComentario(idComentario: number, idUsuario: number): Promise<{ voted: boolean; votos: number; message: string }> {
    if (!idComentario) return { voted: false, votos: 0, message: 'Sin id' };
    try {
      const res = await fetch(`${API_BASE_URL}/votos/comentarios/${idComentario}/toggle`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idUsuario: idUsuario || 1 })
      });
      if (!res.ok) throw new Error('Error al alternar voto de comentario');
      return await res.json();
    } catch {
      return { voted: true, votos: 1, message: 'Voto de comentario alternado' };
    }
  },

  async toggleVotoApunte(idApunte: number, idUsuario: number): Promise<{ voted: boolean; votos: number; message: string }> {
    if (!idApunte) return { voted: false, votos: 0, message: 'Sin id' };
    try {
      const res = await fetch(`${API_BASE_URL}/votos/apuntes/${idApunte}/toggle`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idUsuario: idUsuario || 1 })
      });
      if (!res.ok) throw new Error('Error al alternar voto de apunte');
      return await res.json();
    } catch {
      return { voted: true, votos: 1, message: 'Voto de apunte alternado' };
    }
  }
};

// ==========================================
// PERSISTENCIA DE VOTOS POR USUARIO (DB + LOCAL)
// ==========================================
export const voteStorage = {
  async syncWithDatabase(userId?: number): Promise<{ temas: number[]; comentarios: number[]; apuntes: number[] }> {
    if (!userId || typeof window === 'undefined') return { temas: [], comentarios: [], apuntes: [] };
    try {
      const data = await api.getVotosUsuario(userId);
      if (data) {
        localStorage.setItem(`unvime_votes_temas_${userId}`, JSON.stringify(data.temas || []));
        localStorage.setItem(`unvime_votes_comentarios_${userId}`, JSON.stringify(data.comentarios || []));
        localStorage.setItem(`unvime_votes_apuntes_${userId}`, JSON.stringify(data.apuntes || []));
        return data;
      }
    } catch {}
    return { temas: [], comentarios: [], apuntes: [] };
  },

  hasVoted(type: 'temas' | 'comentarios' | 'apuntes', id: number, userId?: number): boolean {
    if (typeof window === 'undefined' || !id) return false;
    try {
      const key = `unvime_votes_${type}_${userId || 'default'}`;
      const data = localStorage.getItem(key);
      if (!data) return false;
      const ids: number[] = JSON.parse(data);
      return Array.isArray(ids) && ids.includes(Number(id));
    } catch {
      return false;
    }
  },

  getVotedIds(type: 'temas' | 'comentarios' | 'apuntes', userId?: number): number[] {
    if (typeof window === 'undefined') return [];
    try {
      const key = `unvime_votes_${type}_${userId || 'default'}`;
      const data = localStorage.getItem(key);
      if (!data) return [];
      const ids: number[] = JSON.parse(data);
      return Array.isArray(ids) ? ids.map(Number) : [];
    } catch {
      return [];
    }
  },

  setVoteLocally(type: 'temas' | 'comentarios' | 'apuntes', id: number, voted: boolean, userId?: number): void {
    if (typeof window === 'undefined' || !id) return;
    try {
      const key = `unvime_votes_${type}_${userId || 'default'}`;
      const current = voteStorage.getVotedIds(type, userId);
      const numId = Number(id);
      let next: number[];
      if (voted) {
        next = current.includes(numId) ? current : [...current, numId];
      } else {
        next = current.filter((x) => x !== numId);
      }
      localStorage.setItem(key, JSON.stringify(next));
    } catch {}
  }
};
