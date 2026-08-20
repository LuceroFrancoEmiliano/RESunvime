export interface Escuela {
  id_escuela: number;
  nombre: string;
  slug: string;
  descripcion: string;
  colorKey: 'salud' | 'economia' | 'sociales' | 'ingenieria' | 'medicina';
  hexColor: string;
  bgLight: string;
  textColor: string;
  badgeBg: string;
  carrerasCount: number;
  resumenesCount: number;
  carrerasDestacadas: string[];
}

export interface Carrera {
  id_carrera: number;
  id_escuela: number;
  nombre: string;
  duracion_anios?: number;
  descripcion?: string;
}

export interface Materia {
  id_materia: number;
  id_carrera: number;
  nombre: string;
  anio_cursada: number;
  tipo_duracion: 'ANUAL' | '1ER_CUATRIMESTRE' | '2DO_CUATRIMESTRE';
}

export interface Usuario {
  id_usuario: number;
  nombre: string;
  apellido: string;
  email?: string;
  nro_telefono?: string;
  id_carrera?: number;
  carrera_nombre?: string;
  escuela_nombre?: string;
  fecha_registro?: string;
  avatar_url?: string;
}

export type TipoDocumento = 'RESUMEN' | 'EXAMEN' | 'GUIA' | 'PRACTICO';

export interface Apunte {
  id_apunte: number;
  id_materia: number;
  id_carrera?: number;
  materia_nombre: string;
  carrera_nombre: string;
  escuela_nombre: string;
  escuela_color: 'salud' | 'economia' | 'sociales' | 'ingenieria' | 'medicina';
  id_usuario: number;
  autor_nombre: string;
  titulo: string;
  descripcion?: string;
  tipo_documento: TipoDocumento;
  ruta_archivo: string;
  fecha_subida: string;
  votos_positivos: number;
  descargas_count: number;
  paginas?: number;
  preview_text?: string;
}

export interface ComentarioForo {
  id_comentario: number;
  id_tema: number;
  id_usuario: number;
  autor_nombre: string;
  autor_carrera: string;
  contenido: string;
  fecha_creacion: string;
  votos_positivos: number;
}

export interface TemaForo {
  id_tema: number;
  titulo: string;
  cuerpo: string;
  id_usuario: number;
  autor_nombre: string;
  autor_carrera: string;
  escuela_color: 'salud' | 'economia' | 'sociales' | 'ingenieria' | 'medicina';
  materia_relacionada?: string;
  fecha_creacion: string;
  respuestas_count: number;
  votos_positivos: number;
  etiquetas: string[];
  comentarios?: ComentarioForo[];
}
