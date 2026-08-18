-- 1. Limpiamos los datos de prueba anteriores para arrancar prolijos
DELETE FROM carreras;
DELETE FROM escuelas;

-- 2. Insertamos las 5 Escuelas Oficiales
INSERT INTO escuelas (nombre) VALUES ('Escuela de Ciencias de la Salud');
INSERT INTO escuelas (nombre) VALUES ('Escuela de Gestión de Empresas y Economía');
INSERT INTO escuelas (nombre) VALUES ('Escuela de Ciencias Sociales y Educación');
INSERT INTO escuelas (nombre) VALUES ('Escuela de Ingeniería y Ciencias Ambientales');
INSERT INTO escuelas (nombre) VALUES ('Escuela de Medicina');

-- 3. Insertamos las Carreras asociándolas automáticamente a su escuela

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

-- 4. Guardamos los cambios permanentemente
COMMIT;