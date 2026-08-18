-- =======================================================
-- INGENIERÍA EN SISTEMAS DE INFORMACIÓN (1er Año)
-- =======================================================
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) 
VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Matemática Discreta', 1, '1ER_CUATRIMESTRE');

INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) 
VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Introducción al Análisis Matemático', 1, '1ER_CUATRIMESTRE');

INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) 
VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Introducción a la Programación', 1, '1ER_CUATRIMESTRE');

INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) 
VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Química', 1, '1ER_CUATRIMESTRE');

INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) 
VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Álgebra Lineal y Geometría Analítica', 1, '2DO_CUATRIMESTRE');

INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) 
VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Cálculo I', 1, '2DO_CUATRIMESTRE');

INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) 
VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Algoritmos y Estructuras de Datos I', 1, '2DO_CUATRIMESTRE');

INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) 
VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Ingeniería en Sistemas de Información'), 'Arquitectura de Computadoras', 1, '2DO_CUATRIMESTRE');


-- =======================================================
-- PROGRAMADOR UNIVERSITARIO DE SISTEMAS (1er Año)
-- =======================================================
INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) 
VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Programador Universitario de Sistemas'), 'Matemáticas I', 1, '1ER_CUATRIMESTRE');

INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) 
VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Programador Universitario de Sistemas'), 'Expresión de Problemas y Algoritmos', 1, '1ER_CUATRIMESTRE');

INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) 
VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Programador Universitario de Sistemas'), 'Diseño Web', 1, '1ER_CUATRIMESTRE');

INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) 
VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Programador Universitario de Sistemas'), 'Inglés Técnico I', 1, '1ER_CUATRIMESTRE');

INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) 
VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Programador Universitario de Sistemas'), 'Matemáticas II', 1, '2DO_CUATRIMESTRE');

INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) 
VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Programador Universitario de Sistemas'), 'Paradigmas de Programación', 1, '2DO_CUATRIMESTRE');

INSERT INTO materias (id_carrera, nombre, anio_cursada, tipo_duracion) 
VALUES ((SELECT id_carrera FROM carreras WHERE nombre = 'Programador Universitario de Sistemas'), 'Programación I', 1, '2DO_CUATRIMESTRE');

-- Guardamos los cambios permanentemente
COMMIT;