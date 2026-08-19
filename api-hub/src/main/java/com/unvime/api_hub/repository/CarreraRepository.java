package com.unvime.api_hub.repository;

import com.unvime.api_hub.model.Carrera;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class CarreraRepository {

    private final JdbcTemplate jdbcTemplate;

    public CarreraRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    private final RowMapper<Carrera> carreraRowMapper = (rs, rowNum) -> new Carrera(
            rs.getLong("id_carrera"),
            rs.getLong("id_escuela"),
            rs.getString("nombre")
    );

    public List<Carrera> obtenerTodas() {
        String sql = "SELECT id_carrera, id_escuela, nombre FROM carreras ORDER BY nombre ASC";
        return jdbcTemplate.query(sql, carreraRowMapper);
    }

    public List<Carrera> obtenerPorEscuela(Long idEscuela) {
        String sql = "SELECT id_carrera, id_escuela, nombre FROM carreras WHERE id_escuela = ? ORDER BY nombre ASC";
        return jdbcTemplate.query(sql, carreraRowMapper, idEscuela);
    }

    public Carrera obtenerPorId(Long idCarrera) {
        String sql = "SELECT id_carrera, id_escuela, nombre FROM carreras WHERE id_carrera = ?";
        List<Carrera> resultados = jdbcTemplate.query(sql, carreraRowMapper, idCarrera);
        return resultados.isEmpty() ? null : resultados.get(0);
    }
}