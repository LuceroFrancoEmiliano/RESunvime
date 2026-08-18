-- ============================================================================
-- SCRIPT MAESTRO DE BASE DE DATOS: resUNViMe (Oracle Database 21c / XE)
-- Sistema de Repositorio de Resúmenes, Apuntes y Foro Estudiantil UNViMe
-- ============================================================================

-- 1. LIMPIEZA DE TABLAS PREVIAS (En orden inverso de dependencias)
BEGIN
    FOR t IN (SELECT table_name FROM user_tables WHERE table_name IN (
        'COMENTARIOS_FORO', 'TEMAS_FORO', 'APUNTES', 'MATERIAS', 'USUARIOS', 'CARRERAS', 'ESCUELAS'
    )) LOOP
        EXECUTE IMMEDIATE 'DROP TABLE ' || t.table_name || ' CASCADE CONSTRAINTS';
    END LOOP;
END;
/

-- ============================================================================
-- 2. CREACIÓN DE TABLAS
-- ============================================================================

-- A. ESCUELAS (5 Unidades Académicas Oficiales de la UNViMe)
CREATE TABLE escuelas (
    id_escuela NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nombre VARCHAR2(150) NOT NULL UNIQUE
);

-- B. CARRERAS (Pertenecen a una escuela)
CREATE TABLE carreras (
    id_carrera NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    id_escuela NUMBER NOT NULL,
    nombre VARCHAR2(150) NOT NULL UNIQUE,
    CONSTRAINT fk_carrera_escuela FOREIGN KEY (id_escuela) REFERENCES escuelas(id_escuela) ON DELETE CASCADE
);

-- C. USUARIOS (Estudiantes y miembros registrados)
CREATE TABLE usuarios (
    id_usuario NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nombre VARCHAR2(100) NOT NULL,
    apellido VARCHAR2(100) NOT NULL,
    email VARCHAR2(150) NOT NULL UNIQUE,
    contrasena VARCHAR2(255) NOT NULL,
    nro_telefono VARCHAR2(30),
    id_carrera NUMBER NOT NULL,
    fecha_registro DATE DEFAULT SYSDATE,
    CONSTRAINT fk_usuario_carrera FOREIGN KEY (id_carrera) REFERENCES carreras(id_carrera)
);

-- D. MATERIAS (Organizadas por carrera, año y régimen cuatrimestral/anual)
CREATE TABLE materias (
    id_materia NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    id_carrera NUMBER NOT NULL,
    nombre VARCHAR2(150) NOT NULL,
    anio_cursada NUMBER NOT NULL,
    tipo_duracion VARCHAR2(25) NOT NULL,
    CONSTRAINT chk_materia_duracion CHECK (tipo_duracion IN ('ANUAL', '1ER_CUATRIMESTRE', '2DO_CUATRIMESTRE')),
    CONSTRAINT fk_materia_carrera FOREIGN KEY (id_carrera) REFERENCES carreras(id_carrera) ON DELETE CASCADE
);

-- E. APUNTES Y RESÚMENES (Con autor, votos y descargas)
CREATE TABLE apuntes (
    id_apunte NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    id_materia NUMBER NOT NULL,
    id_usuario NUMBER NOT NULL,
    titulo VARCHAR2(250) NOT NULL,
    descripcion VARCHAR2(1000),
    tipo_documento VARCHAR2(50) DEFAULT 'RESUMEN',
    ruta_archivo VARCHAR2(500) NOT NULL,
    fecha_subida DATE DEFAULT SYSDATE,
    votos_positivos NUMBER DEFAULT 0,
    descargas_count NUMBER DEFAULT 0,
    CONSTRAINT chk_apunte_tipo CHECK (tipo_documento IN ('RESUMEN', 'EXAMEN', 'GUIA', 'PRACTICO')),
    CONSTRAINT fk_apunte_materia FOREIGN KEY (id_materia) REFERENCES materias(id_materia) ON DELETE CASCADE,
    CONSTRAINT fk_apunte_usuario FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario) ON DELETE CASCADE
);

-- F. TEMAS DEL FORO ESTUDIANTIL
CREATE TABLE temas_foro (
    id_tema NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    titulo VARCHAR2(250) NOT NULL,
    cuerpo CLOB NOT NULL,
    id_usuario NUMBER NOT NULL,
    materia_relacionada VARCHAR2(150),
    fecha_creacion TIMESTAMP DEFAULT SYSTIMESTAMP,
    votos_positivos NUMBER DEFAULT 0,
    CONSTRAINT fk_tema_usuario FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario) ON DELETE CASCADE
);

-- G. COMENTARIOS Y RESPUESTAS DEL FORO
CREATE TABLE comentarios_foro (
    id_comentario NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    id_tema NUMBER NOT NULL,
    id_usuario NUMBER NOT NULL,
    contenido CLOB NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT SYSTIMESTAMP,
    votos_positivos NUMBER DEFAULT 0,
    CONSTRAINT fk_comentario_tema FOREIGN KEY (id_tema) REFERENCES temas_foro(id_tema) ON DELETE CASCADE,
    CONSTRAINT fk_comentario_usuario FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario) ON DELETE CASCADE
);

-- ============================================================================
-- 3. INSERCIÓN DE DATOS OFICIALES DE LA UNViMe
-- ============================================================================

-- 3.1 ESCUELAS
INSERT INTO escuelas (nombre) VALUES ('Escuela de Ciencias de la Salud');
INSERT INTO escuelas (nombre) VALUES ('Escuela de Gestión de Empresas y Economía');
INSERT INTO escuelas (nombre) VALUES ('Escuela de Ciencias Sociales y Educación');
INSERT INTO escuelas (nombre) VALUES ('Escuela de Ingeniería y Ciencias Ambientales');
INSERT INTO escuelas (nombre) VALUES ('Escuela de Medicina');

-- 3.2 CARRERAS
-- Salud
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Ciencias de la Salud'), 'Licenciatura en Kinesiología y Fisiatría');
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Ciencias de la Salud'), 'Licenciatura en Obstetricia');
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Ciencias de la Salud'), 'Licenciatura en Enfermería');
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Ciencias de la Salud'), 'Licenciatura en Actividad Física');

-- Economía
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Gestión de Empresas y Economía'), 'Licenciatura en Economía');
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Gestión de Empresas y Economía'), 'Licenciatura en Diseño de Comunicación');
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Gestión de Empresas y Economía'), 'Licenciatura en Logística');
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Gestión de Empresas y Economía'), 'Tecnicatura Universitaria en Gestión Deportiva');
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Gestión de Empresas y Economía'), 'Tecnicatura Universitaria en Marketing Cultural y Deportivo');

-- Sociales y Educación
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Ciencias Sociales y Educación'), 'Profesorado de Educación Inicial');
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Ciencias Sociales y Educación'), 'Profesorado de Educación Primaria');

-- Ingeniería y Ambientales
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Ingeniería y Ciencias Ambientales'), 'Bioingeniería');
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Ingeniería y Ciencias Ambientales'), 'Ingeniería en Sistemas de Información');
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Ingeniería y Ciencias Ambientales'), 'Ingeniería en Agroindustrias');
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Ingeniería y Ciencias Ambientales'), 'Programador Universitario de Sistemas');
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Ingeniería y Ciencias Ambientales'), 'Tecnicatura Superior en Gestión Ambiental');
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Ingeniería y Ciencias Ambientales'), 'Tecnicatura Universitaria en Agroalimentos');

-- Medicina
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Medicina'), 'Medicina');

-- 3.3 USUARIOS DE PRUEBA
INSERT INTO usuarios (nombre, apellido, email, contrasena, nro_telefono, id_carrera) 
VALUES ('Franco', 'Lucero', 'flucero@estudiantes.unvime.edu.ar', '123456', '2657-112233', (SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'));

INSERT INTO usuarios (nombre, apellido, email, contrasena, nro_telefono, id_carrera) 
VALUES ('Lucía', 'Fernández', 'lfernandez@estudiantes.unvime.edu.ar', '123456', '2657-445566', (SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Kinesiología y Fisiatría'));

INSERT INTO usuarios (nombre, apellido, email, contrasena, nro_telefono, id_carrera) 
VALUES ('Martín', 'Quiroga', 'mquiroga@estudiantes.unvime.edu.ar', '123456', '2657-778899', (SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Economía'));

INSERT INTO usuarios (nombre, apellido, email, contrasena, nro_telefono, id_carrera) 
VALUES ('Camila', 'Sosa', 'csosa@estudiantes.unvime.edu.ar', '123456', '2657-990011', (SELECT id_carrera FROM carreras WHERE nombre = 'Medicina'));

-- 3.4 MATERIAS
-- Ingeniería en Sistemas
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Matemática Discreta', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Introducción al Análisis Matemático', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Introducción a la Programación', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Química', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Álgebra Lineal y Geometría Analítica', 1, '2DO_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Cálculo I', 1, '2DO_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Algoritmos y Estructuras de Datos I', 1, '2DO_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Arquitectura de Computadoras', 1, '2DO_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Bases de Datos I', 2, '1ER_CUATRIMESTRE');

-- Programador Universitario
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Programador Universitario de Sistemas'), 'Matemáticas I', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Programador Universitario de Sistemas'), 'Expresión de Problemas y Algoritmos', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Programador Universitario de Sistemas'), 'Diseño Web', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Programador Universitario de Sistemas'), 'Inglés Técnico I', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Programador Universitario de Sistemas'), 'Matemáticas II', 1, '2DO_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Programador Universitario de Sistemas'), 'Paradigmas de Programación', 1, '2DO_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Programador Universitario de Sistemas'), 'Programación I', 1, '2DO_CUATRIMESTRE');

-- Kinesiología
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Kinesiología y Fisiatría'), 'Anatomía Descriptiva y Funcional', 1, 'ANUAL');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Kinesiología y Fisiatría'), 'Histología y Embriología', 1, '1ER_CUATRIMESTRE');

-- Economía
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Economía'), 'Introducción a la Economía', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Economía'), 'Microeconomía I', 2, '1ER_CUATRIMESTRE');

-- Medicina
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Medicina'), 'Anatomía Médica I', 1, 'ANUAL');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Medicina'), 'Histología y Embriología Médica', 1, 'ANUAL');

-- 3.5 APUNTES Y RESÚMENES
INSERT INTO apuntes (id_materia, id_usuario, titulo, descripcion, tipo_documento, ruta_archivo, fecha_subida, votos_positivos, descargas_count)
VALUES (
    (SELECT id_materia FROM materias WHERE nombre = 'Algoritmos y Estructuras de Datos I'),
    (SELECT id_usuario FROM usuarios WHERE email = 'flucero@estudiantes.unvime.edu.ar'),
    'Guía Práctica Resuelta: Árboles AVL, Grafos y Complejidad Big-O',
    'Ejercicios de parciales anteriores explicados paso a paso con código en Java y diagramas.',
    'GUIA',
    '/apuntes/aed-arboles-grafos.pdf',
    SYSDATE - 5,
    115,
    480
);

INSERT INTO apuntes (id_materia, id_usuario, titulo, descripcion, tipo_documento, ruta_archivo, fecha_subida, votos_positivos, descargas_count)
VALUES (
    (SELECT id_materia FROM materias WHERE nombre = 'Anatomía Descriptiva y Funcional'),
    (SELECT id_usuario FROM usuarios WHERE email = 'lfernandez@estudiantes.unvime.edu.ar'),
    'Resumen Completo Miembro Superior e Inferior + Tablas Musculares',
    'Contiene inserciones, inervaciones, irrigación y movimientos articulares con esquemas claros.',
    'RESUMEN',
    '/apuntes/anatomia-resumen.pdf',
    SYSDATE - 8,
    84,
    312
);

INSERT INTO apuntes (id_materia, id_usuario, titulo, descripcion, tipo_documento, ruta_archivo, fecha_subida, votos_positivos, descargas_count)
VALUES (
    (SELECT id_materia FROM materias WHERE nombre = 'Microeconomía I'),
    (SELECT id_usuario FROM usuarios WHERE email = 'mquiroga@estudiantes.unvime.edu.ar'),
    'Teoría del Consumidor y Equilibrio de Mercado - Modelo Examen 2026',
    'Compendio de ejercicios resueltos de curvas de indiferencia, Lagrange y elasticidades.',
    'EXAMEN',
    '/apuntes/microeconomia-parcial.pdf',
    SYSDATE - 10,
    62,
    195
);

INSERT INTO apuntes (id_materia, id_usuario, titulo, descripcion, tipo_documento, ruta_archivo, fecha_subida, votos_positivos, descargas_count)
VALUES (
    (SELECT id_materia FROM materias WHERE nombre = 'Histología y Embriología Médica'),
    (SELECT id_usuario FROM usuarios WHERE email = 'csosa@estudiantes.unvime.edu.ar'),
    'Atlas Histológico Comentado: Tejido Epitelial, Conectivo y Nervioso',
    'Microfotografías reales con rotulaciones y preguntas de opción múltiple frecuentes en parciales.',
    'RESUMEN',
    '/apuntes/histologia-atlas.pdf',
    SYSDATE - 3,
    140,
    620
);

-- 3.6 FORO ESTUDIANTIL
INSERT INTO temas_foro (titulo, cuerpo, id_usuario, materia_relacionada, fecha_creacion, votos_positivos)
VALUES (
    '¿Alguien tiene modelos de 2do parcial de Álgebra Lineal (Prof. Gómez)?',
    'Hola gente! Estamos armando grupo de estudio para el recuperatorio del jueves. Si alguien tiene ejercicios resueltos de transformaciones lineales y autovalores, se agradece un montón.',
    (SELECT id_usuario FROM usuarios WHERE email = 'flucero@estudiantes.unvime.edu.ar'),
    'Álgebra Lineal y Geometría Analítica',
    SYSTIMESTAMP - INTERVAL '2' HOUR,
    23
);

INSERT INTO comentarios_foro (id_tema, id_usuario, contenido, fecha_creacion, votos_positivos)
VALUES (
    (SELECT id_tema FROM temas_foro WHERE titulo LIKE '%Álgebra Lineal%'),
    (SELECT id_usuario FROM usuarios WHERE email = 'lfernandez@estudiantes.unvime.edu.ar'),
    '¡Hola Franco! En la biblioteca de resúmenes subieron una guía con 10 ejercicios resueltos del año pasado, fijate en la materia Álgebra.',
    SYSTIMESTAMP - INTERVAL '1' HOUR,
    8
);

-- Guardamos todos los cambios permanentemente en Oracle
COMMIT;
