package com.unvime.api_hub.repository;

import com.unvime.api_hub.model.Apunte;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.sql.Date;
import java.util.List;
import java.util.Optional;

@Repository
public class ApunteRepository {

    private final JdbcTemplate jdbcTemplate;

    public ApunteRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    private final RowMapper<Apunte> apunteRowMapper = (rs, rowNum) -> {
        Date sqlDate = rs.getDate("fecha_subida");
        return new Apunte(
                rs.getLong("id_apunte"),
                rs.getLong("id_materia"),
                rs.getString("materia_nombre"),
                rs.getString("carrera_nombre"),
                rs.getString("escuela_nombre"),
                rs.getLong("id_usuario"),
                rs.getString("autor_nombre"),
                rs.getString("titulo"),
                rs.getString("descripcion"),
                rs.getString("tipo_documento"),
                rs.getString("ruta_archivo"),
                sqlDate != null ? sqlDate.toLocalDate() : null,
                rs.getInt("votos_positivos"),
                rs.getInt("descargas_count")
        );
    };

    private static final String BASE_SELECT =
            "SELECT a.id_apunte, a.id_materia, m.nombre AS materia_nombre, " +
            "c.nombre AS carrera_nombre, e.nombre AS escuela_nombre, " +
            "a.id_usuario, (u.nombre || ' ' || u.apellido) AS autor_nombre, " +
            "a.titulo, a.descripcion, a.tipo_documento, a.ruta_archivo, " +
            "a.fecha_subida, NVL(a.votos_positivos, 0) AS votos_positivos, " +
            "NVL(a.descargas_count, 0) AS descargas_count " +
            "FROM apuntes a " +
            "INNER JOIN materias m ON a.id_materia = m.id_materia " +
            "INNER JOIN carreras c ON m.id_carrera = c.id_carrera " +
            "INNER JOIN escuelas e ON c.id_escuela = e.id_escuela " +
            "INNER JOIN usuarios u ON a.id_usuario = u.id_usuario ";

    public List<Apunte> obtenerTodos() {
        String sql = BASE_SELECT + "ORDER BY a.votos_positivos DESC, a.fecha_subida DESC";
        return jdbcTemplate.query(sql, apunteRowMapper);
    }

    public Optional<Apunte> obtenerPorId(Long idApunte) {
        String sql = BASE_SELECT + "WHERE a.id_apunte = ?";
        try {
            Apunte apunte = jdbcTemplate.queryForObject(sql, apunteRowMapper, idApunte);
            return Optional.ofNullable(apunte);
        } catch (EmptyResultDataAccessException e) {
            return Optional.empty();
        }
    }

    public List<Apunte> obtenerPorMateria(Long idMateria) {
        String sql = BASE_SELECT + "WHERE a.id_materia = ? ORDER BY a.votos_positivos DESC";
        return jdbcTemplate.query(sql, apunteRowMapper, idMateria);
    }

    public List<Apunte> obtenerPorUsuario(Long idUsuario) {
        String sql = BASE_SELECT + "WHERE a.id_usuario = ? ORDER BY a.fecha_subida DESC";
        return jdbcTemplate.query(sql, apunteRowMapper, idUsuario);
    }

    public List<Apunte> obtenerPorCarrera(Long idCarrera) {
        String sql = BASE_SELECT + "WHERE m.id_carrera = ? ORDER BY a.votos_positivos DESC";
        return jdbcTemplate.query(sql, apunteRowMapper, idCarrera);
    }

    public int crear(Long idMateria, Long idUsuario, String titulo, String descripcion,
                     String tipoDocumento, String rutaArchivo) {
        String sql = "INSERT INTO apuntes (id_materia, id_usuario, titulo, descripcion, tipo_documento, ruta_archivo, fecha_subida, votos_positivos, descargas_count) " +
                     "VALUES (?, ?, ?, ?, ?, ?, SYSDATE, 0, 0)";
        return jdbcTemplate.update(sql, idMateria, idUsuario, titulo, descripcion, tipoDocumento, rutaArchivo);
    }

    public int actualizar(Long idApunte, String titulo, String descripcion, String tipoDocumento, String rutaArchivo, Long idMateria) {
        if (rutaArchivo != null && !rutaArchivo.isBlank()) {
            if (idMateria != null) {
                String sql = "UPDATE apuntes SET titulo = ?, descripcion = ?, tipo_documento = ?, ruta_archivo = ?, id_materia = ? WHERE id_apunte = ?";
                return jdbcTemplate.update(sql, titulo, descripcion, tipoDocumento, rutaArchivo, idMateria, idApunte);
            } else {
                String sql = "UPDATE apuntes SET titulo = ?, descripcion = ?, tipo_documento = ?, ruta_archivo = ? WHERE id_apunte = ?";
                return jdbcTemplate.update(sql, titulo, descripcion, tipoDocumento, rutaArchivo, idApunte);
            }
        } else {
            if (idMateria != null) {
                String sql = "UPDATE apuntes SET titulo = ?, descripcion = ?, tipo_documento = ?, id_materia = ? WHERE id_apunte = ?";
                return jdbcTemplate.update(sql, titulo, descripcion, tipoDocumento, idMateria, idApunte);
            } else {
                String sql = "UPDATE apuntes SET titulo = ?, descripcion = ?, tipo_documento = ? WHERE id_apunte = ?";
                return jdbcTemplate.update(sql, titulo, descripcion, tipoDocumento, idApunte);
            }
        }
    }

    public int eliminar(Long idApunte) {
        String sql = "DELETE FROM apuntes WHERE id_apunte = ?";
        return jdbcTemplate.update(sql, idApunte);
    }

    public int incrementarVoto(Long idApunte) {
        String sql = "UPDATE apuntes SET votos_positivos = NVL(votos_positivos, 0) + 1 WHERE id_apunte = ?";
        return jdbcTemplate.update(sql, idApunte);
    }

    public int decrementarVoto(Long idApunte) {
        String sql = "UPDATE apuntes SET votos_positivos = CASE WHEN NVL(votos_positivos, 0) > 0 THEN votos_positivos - 1 ELSE 0 END WHERE id_apunte = ?";
        return jdbcTemplate.update(sql, idApunte);
    }

    public int incrementarDescarga(Long idApunte) {
        String sql = "UPDATE apuntes SET descargas_count = NVL(descargas_count, 0) + 1 WHERE id_apunte = ?";
        return jdbcTemplate.update(sql, idApunte);
    }
}
