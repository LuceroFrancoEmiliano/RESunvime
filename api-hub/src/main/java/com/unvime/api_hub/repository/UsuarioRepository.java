package com.unvime.api_hub.repository;

import com.unvime.api_hub.model.Usuario;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class UsuarioRepository {

    private final JdbcTemplate jdbcTemplate;

    public UsuarioRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    private final RowMapper<Usuario> usuarioRowMapper = (rs, rowNum) -> new Usuario(
            rs.getLong("id_usuario"),
            rs.getString("nombre"),
            rs.getString("apellido"),
            rs.getString("email"),
            rs.getString("contrasena"),
            rs.getLong("id_carrera")
    );

    public Usuario autenticar(String email, String contrasena) {
        String sql = "SELECT id_usuario, nombre, apellido, email, contrasena, id_carrera FROM usuarios WHERE email = ? AND contrasena = ?";
        List<Usuario> usuarios = jdbcTemplate.query(sql, usuarioRowMapper, email, contrasena);
        if (usuarios.isEmpty()) {
            return null;
        }
        return usuarios.get(0);
    }

    public Usuario obtenerPorId(Long idUsuario) {
        String sql = "SELECT id_usuario, nombre, apellido, email, contrasena, id_carrera FROM usuarios WHERE id_usuario = ?";
        List<Usuario> usuarios = jdbcTemplate.query(sql, usuarioRowMapper, idUsuario);
        return usuarios.isEmpty() ? null : usuarios.get(0);
    }

    public boolean existeEmail(String email) {
        String sql = "SELECT COUNT(*) FROM usuarios WHERE LOWER(email) = LOWER(?)";
        Integer count = jdbcTemplate.queryForObject(sql, Integer.class, email);
        return count != null && count > 0;
    }

    public int registrar(String nombre, String apellido, String email, String contrasena, String nroTelefono, Long idCarrera) {
        String sql = "INSERT INTO usuarios (nombre, apellido, email, contrasena, nro_telefono, id_carrera, fecha_registro) " +
                     "VALUES (?, ?, ?, ?, ?, ?, SYSDATE)";
        return jdbcTemplate.update(sql, nombre, apellido, email, contrasena, nroTelefono, idCarrera);
    }
}