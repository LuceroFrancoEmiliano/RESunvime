package com.unvime.api_hub.repository;

import com.unvime.api_hub.model.Materia;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class MateriaRepository {

    private final JdbcTemplate jdbcTemplate;

    public MateriaRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    private final RowMapper<Materia> materiaRowMapper = (rs, rowNum) -> new Materia(
            rs.getLong("id_materia"),
            rs.getLong("id_carrera"),
            rs.getString("nombre"),
            rs.getInt("anio_cursada"),
            rs.getString("tipo_duracion")
    );

    public List<Materia> obtenerTodas() {
        String sql = "SELECT id_materia, id_carrera, nombre, anio_cursada, tipo_duracion FROM materias ORDER BY anio_cursada ASC, nombre ASC";
        return jdbcTemplate.query(sql, materiaRowMapper);
    }

    public List<Materia> obtenerPorCarrera(Long idCarrera) {
        String sql = "SELECT id_materia, id_carrera, nombre, anio_cursada, tipo_duracion FROM materias WHERE id_carrera = ? ORDER BY anio_cursada ASC, nombre ASC";
        return jdbcTemplate.query(sql, materiaRowMapper, idCarrera);
    }

    public List<Materia> obtenerPorCarreraYAnio(Long idCarrera, Integer anioCursada) {
        String sql = "SELECT id_materia, id_carrera, nombre, anio_cursada, tipo_duracion FROM materias WHERE id_carrera = ? AND anio_cursada = ? ORDER BY nombre ASC";
        return jdbcTemplate.query(sql, materiaRowMapper, idCarrera, anioCursada);
    }

    public Materia obtenerPorId(Long idMateria) {
        String sql = "SELECT id_materia, id_carrera, nombre, anio_cursada, tipo_duracion FROM materias WHERE id_materia = ?";
        List<Materia> resultados = jdbcTemplate.query(sql, materiaRowMapper, idMateria);
        return resultados.isEmpty() ? null : resultados.get(0);
    }
}