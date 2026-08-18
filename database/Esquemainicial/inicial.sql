-- 1. Tabla de Escuelas (Ej: Escuela de Ingeniería y Ciencias Ambientales)
CREATE TABLE escuelas (
    id_escuela NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nombre VARCHAR2(150) NOT NULL UNIQUE
);

-- 2. Tabla de Carreras (Pertenecen a una escuela)
CREATE TABLE carreras (
    id_carrera NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    id_escuela NUMBER NOT NULL,
    nombre VARCHAR2(150) NOT NULL UNIQUE,
    CONSTRAINT fk_carrera_escuela FOREIGN KEY (id_escuela) REFERENCES escuelas(id_escuela) ON DELETE CASCADE
);

-- 3. Tabla de Usuarios (Estudiantes registrados)
CREATE TABLE usuarios (
    id_usuario NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nombre VARCHAR2(100) NOT NULL,
    apellido VARCHAR2(100) NOT NULL,
    nro_telefono VARCHAR2(20),
    id_carrera NUMBER NOT NULL, -- Sabiendo la carrera, derivamos la escuela
    fecha_registro DATE DEFAULT SYSDATE,
    CONSTRAINT fk_usuario_carrera FOREIGN KEY (id_carrera) REFERENCES carreras(id_carrera)
);