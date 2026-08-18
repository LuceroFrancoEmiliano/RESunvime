package com.unvime.api_hub.repository;

import com.unvime.api_hub.model.ComentarioForo;
import com.unvime.api_hub.model.TemaForo;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.sql.Timestamp;
import java.util.List;
import java.util.Optional;

@Repository
public class ForoRepository {

    private final JdbcTemplate jdbcTemplate;

    public ForoRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    private final RowMapper<TemaForo> temaRowMapper = (rs, rowNum) -> {
        Timestamp ts = rs.getTimestamp("fecha_creacion");
        return new TemaForo(
                rs.getLong("id_tema"),
                rs.getString("titulo"),
                rs.getString("cuerpo"),
                rs.getLong("id_usuario"),
                rs.getString("autor_nombre"),
                rs.getString("autor_carrera"),
                rs.getString("materia_relacionada"),
                ts != null ? ts.toLocalDateTime() : null,
                rs.getInt("respuestas_count"),
                rs.getInt("votos_positivos")
        );
    };

    private final RowMapper<ComentarioForo> comentarioRowMapper = (rs, rowNum) -> {
        Timestamp ts = rs.getTimestamp("fecha_creacion");
        return new ComentarioForo(
                rs.getLong("id_comentario"),
                rs.getLong("id_tema"),
                rs.getLong("id_usuario"),
                rs.getString("autor_nombre"),
                rs.getString("autor_carrera"),
                rs.getString("contenido"),
                ts != null ? ts.toLocalDateTime() : null,
                rs.getInt("votos_positivos")
        );
    };

    private static final String BASE_TEMA_SELECT =
            "SELECT t.id_tema, t.titulo, t.cuerpo, t.id_usuario, " +
            "(u.nombre || ' ' || u.apellido) AS autor_nombre, " +
            "c.nombre AS autor_carrera, t.materia_relacionada, t.fecha_creacion, " +
            "(SELECT COUNT(*) FROM comentarios_foro cf WHERE cf.id_tema = t.id_tema) AS respuestas_count, " +
            "NVL(t.votos_positivos, 0) AS votos_positivos " +
            "FROM temas_foro t " +
            "INNER JOIN usuarios u ON t.id_usuario = u.id_usuario " +
            "INNER JOIN carreras c ON u.id_carrera = c.id_carrera ";

    public List<TemaForo> obtenerTemas() {
        String sql = BASE_TEMA_SELECT + "ORDER BY t.fecha_creacion DESC";
        return jdbcTemplate.query(sql, temaRowMapper);
    }

    public Optional<TemaForo> obtenerTemaPorId(Long idTema) {
        String sql = BASE_TEMA_SELECT + "WHERE t.id_tema = ?";
        try {
            TemaForo tema = jdbcTemplate.queryForObject(sql, temaRowMapper, idTema);
            return Optional.ofNullable(tema);
        } catch (EmptyResultDataAccessException e) {
            return Optional.empty();
        }
    }

    public List<TemaForo> obtenerTemasPorUsuario(Long idUsuario) {
        String sql = BASE_TEMA_SELECT + "WHERE t.id_usuario = ? ORDER BY t.fecha_creacion DESC";
        return jdbcTemplate.query(sql, temaRowMapper, idUsuario);
    }

    public List<ComentarioForo> obtenerComentariosPorTema(Long idTema) {
        String sql = "SELECT cf.id_comentario, cf.id_tema, cf.id_usuario, " +
                     "(u.nombre || ' ' || u.apellido) AS autor_nombre, " +
                     "c.nombre AS autor_carrera, cf.contenido, cf.fecha_creacion, " +
                     "NVL(cf.votos_positivos, 0) AS votos_positivos " +
                     "FROM comentarios_foro cf " +
                     "INNER JOIN usuarios u ON cf.id_usuario = u.id_usuario " +
                     "INNER JOIN carreras c ON u.id_carrera = c.id_carrera " +
                     "WHERE cf.id_tema = ? " +
                     "ORDER BY cf.fecha_creacion ASC";
        return jdbcTemplate.query(sql, comentarioRowMapper, idTema);
    }

    public int crearTema(String titulo, String cuerpo, Long idUsuario, String materiaRelacionada) {
        String sql = "INSERT INTO temas_foro (titulo, cuerpo, id_usuario, materia_relacionada, fecha_creacion, votos_positivos) " +
                     "VALUES (?, ?, ?, ?, SYSDATE, 0)";
        return jdbcTemplate.update(sql, titulo, cuerpo, idUsuario, materiaRelacionada);
    }

    public int agregarComentario(Long idTema, Long idUsuario, String contenido) {
        String sql = "INSERT INTO comentarios_foro (id_tema, id_usuario, contenido, fecha_creacion, votos_positivos) " +
                     "VALUES (?, ?, ?, SYSDATE, 0)";
        return jdbcTemplate.update(sql, idTema, idUsuario, contenido);
    }

    public int actualizarComentario(Long idComentario, String contenido) {
        String sql = "UPDATE comentarios_foro SET contenido = ? WHERE id_comentario = ?";
        return jdbcTemplate.update(sql, contenido, idComentario);
    }

    public int eliminarComentario(Long idComentario) {
        String sql = "DELETE FROM comentarios_foro WHERE id_comentario = ?";
        return jdbcTemplate.update(sql, idComentario);
    }

    public int eliminarTema(Long idTema) {
        // En cascada primero borra los comentarios si no estuviera la constraint
        jdbcTemplate.update("DELETE FROM comentarios_foro WHERE id_tema = ?", idTema);
        String sql = "DELETE FROM temas_foro WHERE id_tema = ?";
        return jdbcTemplate.update(sql, idTema);
    }

    public int incrementarVotoTema(Long idTema) {
        String sql = "UPDATE temas_foro SET votos_positivos = NVL(votos_positivos, 0) + 1 WHERE id_tema = ?";
        return jdbcTemplate.update(sql, idTema);
    }

    public int decrementarVotoTema(Long idTema) {
        String sql = "UPDATE temas_foro SET votos_positivos = CASE WHEN NVL(votos_positivos, 0) > 0 THEN votos_positivos - 1 ELSE 0 END WHERE id_tema = ?";
        return jdbcTemplate.update(sql, idTema);
    }

    public int incrementarVotoComentario(Long idComentario) {
        String sql = "UPDATE comentarios_foro SET votos_positivos = NVL(votos_positivos, 0) + 1 WHERE id_comentario = ?";
        return jdbcTemplate.update(sql, idComentario);
    }

    public int decrementarVotoComentario(Long idComentario) {
        String sql = "UPDATE comentarios_foro SET votos_positivos = CASE WHEN NVL(votos_positivos, 0) > 0 THEN votos_positivos - 1 ELSE 0 END WHERE id_comentario = ?";
        return jdbcTemplate.update(sql, idComentario);
    }
}
