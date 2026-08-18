-- ==========================================
-- LIMPIEZA PREVIA (Opcional, para evitar errores al darle F5 repetidas veces)
-- ==========================================
DROP TABLE apuntes CASCADE CONSTRAINTS;
DROP TABLE materias CASCADE CONSTRAINTS;
DROP TABLE usuarios CASCADE CONSTRAINTS;
DROP TABLE carreras CASCADE CONSTRAINTS;
DROP TABLE escuelas CASCADE CONSTRAINTS;

-- ==========================================
-- CREACIÓN DE TABLAS
-- ==========================================

-- 1. ESCUELAS
CREATE TABLE escuelas (
    id_escuela NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nombre VARCHAR2(150) NOT NULL UNIQUE
);

-- 2. CARRERAS}
CREATE TABLE carreras (
    id_carrera NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    id_escuela NUMBER NOT NULL,
    nombre VARCHAR2(150) NOT NULL UNIQUE,
    CONSTRAINT fk_carrera_escuela FOREIGN KEY (id_escuela) REFERENCES escuelas(id_escuela) ON DELETE CASCADE
);

-- 3. USUARIOS (Necesario para los apuntes)
CREATE TABLE usuarios (
    id_usuario NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nombre VARCHAR2(100) NOT NULL,
    apellido VARCHAR2(100) NOT NULL,
    nro_telefono VARCHAR2(20),
    id_carrera NUMBER NOT NULL, 
    fecha_registro DATE DEFAULT SYSDATE,
    CONSTRAINT fk_usuario_carrera FOREIGN KEY (id_carrera) REFERENCES carreras(id_carrera)
);

-- 4. MATERIAS (Con año y tipo de duración)
CREATE TABLE materias (
    id_materia NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    id_carrera NUMBER NOT NULL,
    nombre VARCHAR2(150) NOT NULL,
    anio_cursada NUMBER NOT NULL, -- Ej: 1, 2, 3...
    tipo_duracion VARCHAR2(20) NOT NULL, -- Nueva columna
    CONSTRAINT chk_duracion CHECK (tipo_duracion IN ('ANUAL', '1ER_CUATRIMESTRE', '2DO_CUATRIMESTRE')),
    CONSTRAINT fk_materia_carrera FOREIGN KEY (id_carrera) REFERENCES carreras(id_carrera) ON DELETE CASCADE
);

-- 5. APUNTES (Normalizado y con tipo de documento)
CREATE TABLE apuntes (
    id_apunte NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    id_materia NUMBER NOT NULL, -- Solo necesitamos esto, el resto se deduce
    id_usuario NUMBER NOT NULL, -- La persona que lo subió
    titulo VARCHAR2(200) NOT NULL,
    tipo_documento VARCHAR2(50) NOT NULL, -- Ej: 'RESUMEN', 'EXAMEN', 'GUIA'
    ruta_archivo VARCHAR2(500) NOT NULL,
    fecha_subida DATE DEFAULT SYSDATE,
    votos_positivos NUMBER DEFAULT 0,
    CONSTRAINT fk_apunte_materia FOREIGN KEY (id_materia) REFERENCES materias(id_materia) ON DELETE CASCADE,
    CONSTRAINT fk_apunte_usuario FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario) ON DELETE CASCADE
);