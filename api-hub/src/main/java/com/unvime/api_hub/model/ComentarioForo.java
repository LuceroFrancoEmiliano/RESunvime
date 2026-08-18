package com.unvime.api_hub.model;

import java.time.LocalDateTime;

public class ComentarioForo {
    private Long idComentario;
    private Long idTema;
    private Long idUsuario;
    private String autorNombre;
    private String autorCarrera;
    private String contenido;
    private LocalDateTime fechaCreacion;
    private Integer votosPositivos;

    public ComentarioForo() {
    }

    public ComentarioForo(Long idComentario, Long idTema, Long idUsuario,
                          String autorNombre, String autorCarrera, String contenido,
                          LocalDateTime fechaCreacion, Integer votosPositivos) {
        this.idComentario = idComentario;
        this.idTema = idTema;
        this.idUsuario = idUsuario;
        this.autorNombre = autorNombre;
        this.autorCarrera = autorCarrera;
        this.contenido = contenido;
        this.fechaCreacion = fechaCreacion;
        this.votosPositivos = votosPositivos;
    }

    public Long getIdComentario() {
        return idComentario;
    }

    public void setIdComentario(Long idComentario) {
        this.idComentario = idComentario;
    }

    public Long getIdTema() {
        return idTema;
    }

    public void setIdTema(Long idTema) {
        this.idTema = idTema;
    }

    public Long getIdUsuario() {
        return idUsuario;
    }

    public void setIdUsuario(Long idUsuario) {
        this.idUsuario = idUsuario;
    }

    public String getAutorNombre() {
        return autorNombre;
    }

    public void setAutorNombre(String autorNombre) {
        this.autorNombre = autorNombre;
    }

    public String getAutorCarrera() {
        return autorCarrera;
    }

    public void setAutorCarrera(String autorCarrera) {
        this.autorCarrera = autorCarrera;
    }

    public String getContenido() {
        return contenido;
    }

    public void setContenido(String contenido) {
        this.contenido = contenido;
    }

    public LocalDateTime getFechaCreacion() {
        return fechaCreacion;
    }

    public void setFechaCreacion(LocalDateTime fechaCreacion) {
        this.fechaCreacion = fechaCreacion;
    }

    public Integer getVotosPositivos() {
        return votosPositivos;
    }

    public void setVotosPositivos(Integer votosPositivos) {
        this.votosPositivos = votosPositivos;
    }
}
