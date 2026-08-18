package com.unvime.api_hub.repository;

import jakarta.annotation.PostConstruct;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Map;

@Repository
public class VotoRepository {

    private final JdbcTemplate jdbcTemplate;

    public VotoRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @PostConstruct
    public void inicializarTablasVotos() {
        try {
            jdbcTemplate.execute(
                "BEGIN " +
                "  EXECUTE IMMEDIATE 'CREATE TABLE votos_temas (" +
                "    id_tema NUMBER NOT NULL, " +
                "    id_usuario NUMBER NOT NULL, " +
                "    fecha DATE DEFAULT SYSDATE, " +
                "    PRIMARY KEY (id_tema, id_usuario)" +
                "  )'; " +
                "EXCEPTION WHEN OTHERS THEN NULL; " +
                "END;"
            );
            jdbcTemplate.execute(
                "BEGIN " +
                "  EXECUTE IMMEDIATE 'CREATE TABLE votos_comentarios (" +
                "    id_comentario NUMBER NOT NULL, " +
                "    id_usuario NUMBER NOT NULL, " +
                "    fecha DATE DEFAULT SYSDATE, " +
                "    PRIMARY KEY (id_comentario, id_usuario)" +
                "  )'; " +
                "EXCEPTION WHEN OTHERS THEN NULL; " +
                "END;"
            );
            jdbcTemplate.execute(
                "BEGIN " +
                "  EXECUTE IMMEDIATE 'CREATE TABLE votos_apuntes (" +
                "    id_apunte NUMBER NOT NULL, " +
                "    id_usuario NUMBER NOT NULL, " +
                "    fecha DATE DEFAULT SYSDATE, " +
                "    PRIMARY KEY (id_apunte, id_usuario)" +
                "  )'; " +
                "EXCEPTION WHEN OTHERS THEN NULL; " +
                "END;"
            );
        } catch (Exception e) {
            System.err.println("Nota sobre tablas de votos: " + e.getMessage());
        }
    }

    // ==========================================
    // VOTOS EN TEMAS DEL FORO
    // ==========================================
    public boolean haVotadoTema(Long idTema, Long idUsuario) {
        if (idTema == null || idUsuario == null) return false;
        try {
            Integer count = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM votos_temas WHERE id_tema = ? AND id_usuario = ?",
                Integer.class,
                idTema, idUsuario
            );
            return count != null && count > 0;
        } catch (Exception e) {
            return false;
        }
    }

    public Map<String, Object> toggleVotoTema(Long idTema, Long idUsuario) {
        boolean yaVoto = haVotadoTema(idTema, idUsuario);
        if (yaVoto) {
            jdbcTemplate.update("DELETE FROM votos_temas WHERE id_tema = ? AND id_usuario = ?", idTema, idUsuario);
            jdbcTemplate.update(
                "UPDATE temas_foro SET votos_positivos = CASE WHEN NVL(votos_positivos, 0) > 0 THEN votos_positivos - 1 ELSE 0 END WHERE id_tema = ?",
                idTema
            );
        } else {
            jdbcTemplate.update("INSERT INTO votos_temas (id_tema, id_usuario, fecha) VALUES (?, ?, SYSDATE)", idTema, idUsuario);
            jdbcTemplate.update("UPDATE temas_foro SET votos_positivos = NVL(votos_positivos, 0) + 1 WHERE id_tema = ?", idTema);
        }

        Integer totalVotos = 0;
        try {
            totalVotos = jdbcTemplate.queryForObject("SELECT NVL(votos_positivos, 0) FROM temas_foro WHERE id_tema = ?", Integer.class, idTema);
        } catch (Exception ignored) {}

        return Map.of(
            "voted", !yaVoto,
            "votos", totalVotos != null ? totalVotos : 0,
            "message", !yaVoto ? "Voto registrado" : "Voto retirado"
        );
    }

    public List<Long> obtenerTemasVotadosPorUsuario(Long idUsuario) {
        if (idUsuario == null) return List.of();
        try {
            return jdbcTemplate.queryForList("SELECT id_tema FROM votos_temas WHERE id_usuario = ?", Long.class, idUsuario);
        } catch (Exception e) {
            return List.of();
        }
    }

    // ==========================================
    // VOTOS EN COMENTARIOS DEL FORO
    // ==========================================
    public boolean haVotadoComentario(Long idComentario, Long idUsuario) {
        if (idComentario == null || idUsuario == null) return false;
        try {
            Integer count = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM votos_comentarios WHERE id_comentario = ? AND id_usuario = ?",
                Integer.class,
                idComentario, idUsuario
            );
            return count != null && count > 0;
        } catch (Exception e) {
            return false;
        }
    }

    public Map<String, Object> toggleVotoComentario(Long idComentario, Long idUsuario) {
        boolean yaVoto = haVotadoComentario(idComentario, idUsuario);
        if (yaVoto) {
            jdbcTemplate.update("DELETE FROM votos_comentarios WHERE id_comentario = ? AND id_usuario = ?", idComentario, idUsuario);
            jdbcTemplate.update(
                "UPDATE comentarios_foro SET votos_positivos = CASE WHEN NVL(votos_positivos, 0) > 0 THEN votos_positivos - 1 ELSE 0 END WHERE id_comentario = ?",
                idComentario
            );
        } else {
            jdbcTemplate.update("INSERT INTO votos_comentarios (id_comentario, id_usuario, fecha) VALUES (?, ?, SYSDATE)", idComentario, idUsuario);
            jdbcTemplate.update("UPDATE comentarios_foro SET votos_positivos = NVL(votos_positivos, 0) + 1 WHERE id_comentario = ?", idComentario);
        }

        Integer totalVotos = 0;
        try {
            totalVotos = jdbcTemplate.queryForObject("SELECT NVL(votos_positivos, 0) FROM comentarios_foro WHERE id_comentario = ?", Integer.class, idComentario);
        } catch (Exception ignored) {}

        return Map.of(
            "voted", !yaVoto,
            "votos", totalVotos != null ? totalVotos : 0,
            "message", !yaVoto ? "Voto de comentario registrado" : "Voto de comentario retirado"
        );
    }

    public List<Long> obtenerComentariosVotadosPorUsuario(Long idUsuario) {
        if (idUsuario == null) return List.of();
        try {
            return jdbcTemplate.queryForList("SELECT id_comentario FROM votos_comentarios WHERE id_usuario = ?", Long.class, idUsuario);
        } catch (Exception e) {
            return List.of();
        }
    }

    // ==========================================
    // VOTOS EN APUNTES Y RESÚMENES
    // ==========================================
    public boolean haVotadoApunte(Long idApunte, Long idUsuario) {
        if (idApunte == null || idUsuario == null) return false;
        try {
            Integer count = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM votos_apuntes WHERE id_apunte = ? AND id_usuario = ?",
                Integer.class,
                idApunte, idUsuario
            );
            return count != null && count > 0;
        } catch (Exception e) {
            return false;
        }
    }

    public Map<String, Object> toggleVotoApunte(Long idApunte, Long idUsuario) {
        boolean yaVoto = haVotadoApunte(idApunte, idUsuario);
        if (yaVoto) {
            jdbcTemplate.update("DELETE FROM votos_apuntes WHERE id_apunte = ? AND id_usuario = ?", idApunte, idUsuario);
            jdbcTemplate.update(
                "UPDATE apuntes SET votos_positivos = CASE WHEN NVL(votos_positivos, 0) > 0 THEN votos_positivos - 1 ELSE 0 END WHERE id_apunte = ?",
                idApunte
            );
        } else {
            jdbcTemplate.update("INSERT INTO votos_apuntes (id_apunte, id_usuario, fecha) VALUES (?, ?, SYSDATE)", idApunte, idUsuario);
            jdbcTemplate.update("UPDATE apuntes SET votos_positivos = NVL(votos_positivos, 0) + 1 WHERE id_apunte = ?", idApunte);
        }

        Integer totalVotos = 0;
        try {
            totalVotos = jdbcTemplate.queryForObject("SELECT NVL(votos_positivos, 0) FROM apuntes WHERE id_apunte = ?", Integer.class, idApunte);
        } catch (Exception ignored) {}

        return Map.of(
            "voted", !yaVoto,
            "votos", totalVotos != null ? totalVotos : 0,
            "message", !yaVoto ? "Voto de apunte registrado" : "Voto de apunte retirado"
        );
    }

    public List<Long> obtenerApuntesVotadosPorUsuario(Long idUsuario) {
        if (idUsuario == null) return List.of();
        try {
            return jdbcTemplate.queryForList("SELECT id_apunte FROM votos_apuntes WHERE id_usuario = ?", Long.class, idUsuario);
        } catch (Exception e) {
            return List.of();
        }
    }
}
