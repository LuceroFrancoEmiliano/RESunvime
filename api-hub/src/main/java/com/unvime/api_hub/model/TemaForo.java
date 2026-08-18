package com.unvime.api_hub.model;

import java.time.LocalDateTime;

public class TemaForo {
    private Long idTema;
    private String titulo;
    private String cuerpo;
    private Long idUsuario;
    private String autorNombre;
    private String autorCarrera;
    private String materiaRelacionada;
    private LocalDateTime fechaCreacion;
    private Integer respuestasCount;
    private Integer votosPositivos;

    public TemaForo() {
    }

    public TemaForo(Long idTema, String titulo, String cuerpo, Long idUsuario,
                    String autorNombre, String autorCarrera, String materiaRelacionada,
                    LocalDateTime fechaCreacion, Integer respuestasCount, Integer votosPositivos) {
        this.idTema = idTema;
        this.titulo = titulo;
        this.cuerpo = cuerpo;
        this.idUsuario = idUsuario;
        this.autorNombre = autorNombre;
        this.autorCarrera = autorCarrera;
        this.materiaRelacionada = materiaRelacionada;
        this.fechaCreacion = fechaCreacion;
        this.respuestasCount = respuestasCount;
        this.votosPositivos = votosPositivos;
    }

    public Long getIdTema() {
        return idTema;
    }

    public void setIdTema(Long idTema) {
        this.idTema = idTema;
    }

    public String getTitulo() {
        return titulo;
    }

    public void setTitulo(String titulo) {
        this.titulo = titulo;
    }

    public String getCuerpo() {
        return cuerpo;
    }

    public void setCuerpo(String cuerpo) {
        this.cuerpo = cuerpo;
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

    public String getMateriaRelacionada() {
        return materiaRelacionada;
    }

    public void setMateriaRelacionada(String materiaRelacionada) {
        this.materiaRelacionada = materiaRelacionada;
    }

    public LocalDateTime getFechaCreacion() {
        return fechaCreacion;
    }

    public void setFechaCreacion(LocalDateTime fechaCreacion) {
        this.fechaCreacion = fechaCreacion;
    }

    public Integer getRespuestasCount() {
        return respuestasCount;
    }

    public void setRespuestasCount(Integer respuestasCount) {
        this.respuestasCount = respuestasCount;
    }

    public Integer getVotosPositivos() {
        return votosPositivos;
    }

    public void setVotosPositivos(Integer votosPositivos) {
        this.votosPositivos = votosPositivos;
    }
}
