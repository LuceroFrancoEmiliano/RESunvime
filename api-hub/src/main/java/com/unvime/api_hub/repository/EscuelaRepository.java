package com.unvime.api_hub.repository;

import com.unvime.api_hub.model.Escuela;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class EscuelaRepository {

    private final JdbcTemplate jdbcTemplate;

    public EscuelaRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    private final RowMapper<Escuela> escuelaRowMapper = (rs, rowNum) -> new Escuela(
            rs.getLong("id_escuela"),
            rs.getString("nombre")
    );

    public List<Escuela> obtenerTodas() {
        String sql = "SELECT id_escuela, nombre FROM escuelas ORDER BY nombre ASC";
        return jdbcTemplate.query(sql, escuelaRowMapper);
    }

    public Escuela obtenerPorId(Long idEscuela) {
        String sql = "SELECT id_escuela, nombre FROM escuelas WHERE id_escuela = ?";
        List<Escuela> resultados = jdbcTemplate.query(sql, escuelaRowMapper, idEscuela);
        return resultados.isEmpty() ? null : resultados.get(0);
    }
}