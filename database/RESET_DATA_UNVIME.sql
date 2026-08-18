-- =============================================================================
-- SCRIPT DE LIMPIEZA Y REINICIO DE DATOS (START FROM ZERO)
-- Universidad Nacional de Villa Mercedes (UNViMe)
-- =============================================================================
-- Este script elimina todos los usuarios registrados, apuntes/resúmenes subidos,
-- publicaciones y comentarios del foro, y el historial de votos/likes.
-- MANTIENE intactas las Escuelas, Carreras y Materias del Plan de Estudio.
-- =============================================================================

-- 1. Eliminar votos registrados
DELETE FROM votos_comentarios;
DELETE FROM votos_temas;
DELETE FROM votos_apuntes;

-- 2. Eliminar comentarios del foro
DELETE FROM comentarios_foro;

-- 3. Eliminar temas y publicaciones del foro
DELETE FROM temas_foro;

-- 4. Eliminar todos los apuntes y resúmenes subidos
DELETE FROM apuntes;

-- 5. Eliminar todos los usuarios registrados
DELETE FROM usuarios;

-- 6. Confirmar cambios en la base de datos
COMMIT;

-- =============================================================================
-- (OPCIONAL) Reiniciar los contadores autoincrementales (IDENTITY) a 1:
-- =============================================================================
-- ALTER TABLE usuarios MODIFY id_usuario GENERATED ALWAYS AS IDENTITY (START WITH 1);
-- ALTER TABLE apuntes MODIFY id_apunte GENERATED ALWAYS AS IDENTITY (START WITH 1);
-- ALTER TABLE temas_foro MODIFY id_tema GENERATED ALWAYS AS IDENTITY (START WITH 1);
-- ALTER TABLE comentarios_foro MODIFY id_comentario GENERATED ALWAYS AS IDENTITY (START WITH 1);

PROMPT -> Todos los datos de usuarios, foros, apuntes y votos fueron eliminados con éxito.
PROMPT -> Las escuelas, carreras y materias siguen intactas.
