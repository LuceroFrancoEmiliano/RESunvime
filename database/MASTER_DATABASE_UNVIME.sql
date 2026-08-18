-- ============================================================================
-- SCRIPT MAESTRO DE BASE DE DATOS: resUNViMe (Oracle Database 19c / 21c / XE)
-- Sistema de Repositorio de Resúmenes, Apuntes y Foro Estudiantil UNViMe
-- Universidad Nacional de Villa Mercedes (San Luis, Argentina)
-- ============================================================================

-- ============================================================================
-- 1. LIMPIEZA DE TABLAS PREVIAS (En orden de dependencias)
-- ============================================================================
BEGIN
    FOR t IN (SELECT table_name FROM user_tables WHERE table_name IN (
        'VOTOS_COMENTARIOS', 'VOTOS_TEMAS', 'VOTOS_APUNTES',
        'COMENTARIOS_FORO', 'TEMAS_FORO', 'APUNTES', 'MATERIAS', 
        'USUARIOS', 'CARRERAS', 'ESCUELAS'
    )) LOOP
        EXECUTE IMMEDIATE 'DROP TABLE ' || t.table_name || ' CASCADE CONSTRAINTS';
    END LOOP;
END;
/

-- ============================================================================
-- 2. CREACIÓN DE ESTRUCTURAS DE TABLAS
-- ============================================================================

-- 2.1 ESCUELAS (5 Unidades Académicas Oficiales)
CREATE TABLE escuelas (
    id_escuela NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nombre VARCHAR2(150) NOT NULL UNIQUE
);

-- 2.2 CARRERAS (Pertenecen a una escuela)
CREATE TABLE carreras (
    id_carrera NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    id_escuela NUMBER NOT NULL,
    nombre VARCHAR2(150) NOT NULL UNIQUE,
    CONSTRAINT fk_carrera_escuela FOREIGN KEY (id_escuela) REFERENCES escuelas(id_escuela) ON DELETE CASCADE
);

-- 2.3 USUARIOS (Estudiantes registrados)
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

-- 2.4 MATERIAS (Organizadas por carrera, año y régimen cuatrimestral/anual)
CREATE TABLE materias (
    id_materia NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    id_carrera NUMBER NOT NULL,
    nombre VARCHAR2(150) NOT NULL,
    anio_cursada NUMBER NOT NULL,
    tipo_duracion VARCHAR2(25) NOT NULL,
    CONSTRAINT chk_materia_duracion CHECK (tipo_duracion IN ('ANUAL', '1ER_CUATRIMESTRE', '2DO_CUATRIMESTRE')),
    CONSTRAINT fk_materia_carrera FOREIGN KEY (id_carrera) REFERENCES carreras(id_carrera) ON DELETE CASCADE
);

-- 2.5 APUNTES Y RESÚMENES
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

-- 2.6 TEMAS Y PUBLICACIONES DEL FORO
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

-- 2.7 COMENTARIOS Y RESPUESTAS DEL FORO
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

-- 2.8 TABLAS DE REGISTRO DE VOTOS / LIKES (MULTIDISPOSITIVO)
CREATE TABLE votos_temas (
    id_tema NUMBER NOT NULL,
    id_usuario NUMBER NOT NULL,
    fecha DATE DEFAULT SYSDATE,
    PRIMARY KEY (id_tema, id_usuario),
    CONSTRAINT fk_voto_tema FOREIGN KEY (id_tema) REFERENCES temas_foro(id_tema) ON DELETE CASCADE,
    CONSTRAINT fk_voto_tema_user FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario) ON DELETE CASCADE
);

CREATE TABLE votos_comentarios (
    id_comentario NUMBER NOT NULL,
    id_usuario NUMBER NOT NULL,
    fecha DATE DEFAULT SYSDATE,
    PRIMARY KEY (id_comentario, id_usuario),
    CONSTRAINT fk_voto_comentario FOREIGN KEY (id_comentario) REFERENCES comentarios_foro(id_comentario) ON DELETE CASCADE,
    CONSTRAINT fk_voto_comentario_user FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario) ON DELETE CASCADE
);

CREATE TABLE votos_apuntes (
    id_apunte NUMBER NOT NULL,
    id_usuario NUMBER NOT NULL,
    fecha DATE DEFAULT SYSDATE,
    PRIMARY KEY (id_apunte, id_usuario),
    CONSTRAINT fk_voto_apunte FOREIGN KEY (id_apunte) REFERENCES apuntes(id_apunte) ON DELETE CASCADE,
    CONSTRAINT fk_voto_apunte_user FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario) ON DELETE CASCADE
);

-- ============================================================================
-- 3. INSERCIÓN DE DATOS OFICIALES DE LA UNViMe
-- ============================================================================

-- 3.1 ESCUELAS ACADÉMICAS
INSERT INTO escuelas (nombre) VALUES ('Escuela de Ciencias de la Salud');
INSERT INTO escuelas (nombre) VALUES ('Escuela de Gestión de Empresas y Economía');
INSERT INTO escuelas (nombre) VALUES ('Escuela de Ciencias Sociales y Educación');
INSERT INTO escuelas (nombre) VALUES ('Escuela de Ingeniería y Ciencias Ambientales');
INSERT INTO escuelas (nombre) VALUES ('Escuela de Medicina');

-- 3.2 CARRERAS OFICIALES
-- Escuela de Ciencias de la Salud
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Ciencias de la Salud'), 'Licenciatura en Kinesiología y Fisiatría');
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Ciencias de la Salud'), 'Licenciatura en Obstetricia');
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Ciencias de la Salud'), 'Licenciatura en Enfermería');
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Ciencias de la Salud'), 'Licenciatura en Actividad Física');

-- Escuela de Gestión de Empresas y Economía
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Gestión de Empresas y Economía'), 'Licenciatura en Economía');
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Gestión de Empresas y Economía'), 'Licenciatura en Diseño de Comunicación');
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Gestión de Empresas y Economía'), 'Licenciatura en Logística');
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Gestión de Empresas y Economía'), 'Tecnicatura Universitaria en Gestión Deportiva');
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Gestión de Empresas y Economía'), 'Tecnicatura Universitaria en Marketing Cultural y Deportivo');

-- Escuela de Ciencias Sociales y Educación
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Ciencias Sociales y Educación'), 'Profesorado de Educación Inicial');
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Ciencias Sociales y Educación'), 'Profesorado de Educación Primaria');

-- Escuela de Ingeniería y Ciencias Ambientales
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Ingeniería y Ciencias Ambientales'), 'Bioingeniería');
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Ingeniería y Ciencias Ambientales'), 'Ingeniería en Sistemas de Información');
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Ingeniería y Ciencias Ambientales'), 'Ingeniería en Agroindustrias');
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Ingeniería y Ciencias Ambientales'), 'Programador Universitario de Sistemas');
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Ingeniería y Ciencias Ambientales'), 'Tecnicatura Superior en Gestión Ambiental');
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Ingeniería y Ciencias Ambientales'), 'Tecnicatura Universitaria en Agroalimentos');

-- Escuela de Medicina
INSERT INTO carreras (id_escuela, nombre) VALUES ((SELECT id_escuela FROM escuelas WHERE nombre = 'Escuela de Medicina'), 'Medicina');

-- 3.3 MATERIAS DEL PLAN DE ESTUDIO OFICIAL

-- 1. Licenciatura en Kinesiología y Fisiatría
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Kinesiología y Fisiatría'), 'Anatomía Descriptiva y Funcional', 1, 'ANUAL');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Kinesiología y Fisiatría'), 'Histología y Embriología', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Kinesiología y Fisiatría'), 'Fisiología Humana', 2, 'ANUAL');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Kinesiología y Fisiatría'), 'Biomecánica y Anatomía Funcional', 2, 'ANUAL');

-- 2. Licenciatura en Obstetricia
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Obstetricia'), 'Anatomía y Fisiología Obstétrica', 1, 'ANUAL');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Obstetricia'), 'Embriología y Genética Humana', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Obstetricia'), 'Obstetricia Normal I', 2, 'ANUAL');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Obstetricia'), 'Salud Pública y Epidemiología', 2, '2DO_CUATRIMESTRE');

-- 3. Licenciatura en Enfermería
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Enfermería'), 'Fundamentos de Enfermería', 1, 'ANUAL');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Enfermería'), 'Anatomofisiología Humana', 1, 'ANUAL');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Enfermería'), 'Microbiología y Parasitología', 1, '2DO_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Enfermería'), 'Enfermería Comunitaria y del Adulto', 2, 'ANUAL');

-- 4. Licenciatura en Actividad Física
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Actividad Física'), 'Anatomía y Fisiología del Ejercicio', 1, 'ANUAL');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Actividad Física'), 'Teoría del Entrenamiento Deportivo', 1, '2DO_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Actividad Física'), 'Biomecánica de la Actividad Física', 2, '1ER_CUATRIMESTRE');

-- 5. Licenciatura en Economía
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Economía'), 'Introducción a la Economía', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Economía'), 'Contabilidad Básica', 1, '2DO_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Economía'), 'Microeconomía I', 2, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Economía'), 'Macroeconomía I', 2, '2DO_CUATRIMESTRE');

-- 6. Licenciatura en Diseño de Comunicación
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Diseño de Comunicación'), 'Taller de Diseño y Comunicación I', 1, 'ANUAL');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Diseño de Comunicación'), 'Morfología y Tipografía', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Diseño de Comunicación'), 'Historia de la Comunicación Visual', 1, '2DO_CUATRIMESTRE');

-- 7. Licenciatura en Logística
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Logística'), 'Introducción a la Logística Integral', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Logística'), 'Gestión y Control de Almacenes', 1, '2DO_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Licenciatura en Logística'), 'Transporte y Distribución Física', 2, '1ER_CUATRIMESTRE');

-- 8. Tecnicatura Universitaria en Gestión Deportiva
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Tecnicatura Universitaria en Gestión Deportiva'), 'Administración y Gestión Deportiva', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Tecnicatura Universitaria en Gestión Deportiva'), 'Legislación y Derecho Deportivo', 1, '2DO_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Tecnicatura Universitaria en Gestión Deportiva'), 'Organización de Eventos Deportivos', 2, '1ER_CUATRIMESTRE');

-- 9. Tecnicatura Universitaria en Marketing Cultural y Deportivo
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Tecnicatura Universitaria en Marketing Cultural y Deportivo'), 'Fundamentos de Marketing Estratégico', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Tecnicatura Universitaria en Marketing Cultural y Deportivo'), 'Gestión y Producción Cultural', 1, '2DO_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Tecnicatura Universitaria en Marketing Cultural y Deportivo'), 'Marketing Digital y Redes Sociales', 2, '1ER_CUATRIMESTRE');

-- 10. Profesorado de Educación Inicial
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Profesorado de Educación Inicial'), 'Pedagogía de la Primera Infancia', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Profesorado de Educación Inicial'), 'Psicología del Desarrollo Infantil', 1, 'ANUAL');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Profesorado de Educación Inicial'), 'Didáctica de la Educación Inicial', 2, 'ANUAL');

-- 11. Profesorado de Educación Primaria
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Profesorado de Educación Primaria'), 'Pedagogía', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Profesorado de Educación Primaria'), 'Psicología del Desarrollo y Aprendizaje', 1, 'ANUAL');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Profesorado de Educación Primaria'), 'Didáctica General', 2, 'ANUAL');

-- 12. Bioingeniería
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Bioingeniería'), 'Matemática y Cálculo Aplicado', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Bioingeniería'), 'Biología Celular y Molecular', 1, '2DO_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Bioingeniería'), 'Física Biomédica y Señales', 2, 'ANUAL');

-- 13. Ingeniería en Sistemas de Información
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Matemática Discreta', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Introducción al Análisis Matemático', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Introducción a la Programación', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Química', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Álgebra Lineal y Geometría Analítica', 1, '2DO_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Cálculo I', 1, '2DO_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Algoritmos y Estructuras de Datos I', 1, '2DO_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Arquitectura de Computadoras', 1, '2DO_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Bases de Datos I', 2, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Paradigmas y Lenguajes de Programación', 2, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Sistemas Operativos', 2, '2DO_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Ingeniería de Software I', 3, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Redes y Comunicaciones', 3, '2DO_CUATRIMESTRE');

-- 14. Ingeniería en Agroindustrias
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Agroindustrias'), 'Química Orgánica y Biológica', 1, 'ANUAL');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Agroindustrias'), 'Microbiología Industrial', 1, '2DO_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Agroindustrias'), 'Procesos de Conservación Agroindustrial', 2, 'ANUAL');

-- 15. Programador Universitario de Sistemas
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Programador Universitario de Sistemas'), 'Matemáticas I', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Programador Universitario de Sistemas'), 'Expresión de Problemas y Algoritmos', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Programador Universitario de Sistemas'), 'Diseño Web', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Programador Universitario de Sistemas'), 'Inglés Técnico I', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Programador Universitario de Sistemas'), 'Matemáticas II', 1, '2DO_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Programador Universitario de Sistemas'), 'Paradigmas de Programación', 1, '2DO_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Programador Universitario de Sistemas'), 'Programación I', 1, '2DO_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Programador Universitario de Sistemas'), 'Bases de Datos Relacionales', 2, '1ER_CUATRIMESTRE');

-- 16. Tecnicatura Superior en Gestión Ambiental
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Tecnicatura Superior en Gestión Ambiental'), 'Ecología General y Recursos Naturales', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Tecnicatura Superior en Gestión Ambiental'), 'Química Ambiental', 1, '2DO_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Tecnicatura Superior en Gestión Ambiental'), 'Legislación y Evaluación de Impacto Ambiental', 2, 'ANUAL');

-- 17. Tecnicatura Universitaria en Agroalimentos
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Tecnicatura Universitaria en Agroalimentos'), 'Bromatología y Nutrición', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Tecnicatura Universitaria en Agroalimentos'), 'Higiene y Seguridad en Agroalimentos', 1, '2DO_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Tecnicatura Universitaria en Agroalimentos'), 'Control de Calidad de Materias Primas', 2, '1ER_CUATRIMESTRE');

-- 18. Medicina
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Medicina'), 'Anatomía Médica I', 1, 'ANUAL');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Medicina'), 'Histología y Embriología Médica', 1, 'ANUAL');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Medicina'), 'Biología Celular y Genética', 1, '1ER_CUATRIMESTRE');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Medicina'), 'Fisiología y Biofísica', 2, 'ANUAL');
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Medicina'), 'Farmacología General', 3, 'ANUAL');

-- ============================================================================
-- 4. CONFIRMACIÓN PERMANENTE DE LA TRANSACCIÓN
-- ============================================================================
COMMIT;

PROMPT ============================================================================
PROMPT -> ¡Base de datos de resUNViMe creada y configurada con exito!
PROMPT -> Tablas creadas: ESCUELAS, CARRERAS, USUARIOS, MATERIAS, APUNTES,
PROMPT                   TEMAS_FORO, COMENTARIOS_FORO, VOTOS_TEMAS,
PROMPT                   VOTOS_COMENTARIOS, VOTOS_APUNTES.
PROMPT -> Datos oficiales cargados: 5 Escuelas, 18 Carreras, 45+ Materias.
PROMPT ============================================================================
