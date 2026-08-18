package com.unvime.api_hub.dto;

public class CrearTemaRequest {
    private String titulo;
    private String cuerpo;
    private Long idUsuario;
    private String materiaRelacionada;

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

    public String getMateriaRelacionada() {
        return materiaRelacionada;
    }

    public void setMateriaRelacionada(String materiaRelacionada) {
        this.materiaRelacionada = materiaRelacionada;
    }
}
