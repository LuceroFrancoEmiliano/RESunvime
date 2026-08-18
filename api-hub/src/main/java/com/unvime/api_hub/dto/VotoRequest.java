package com.unvime.api_hub.dto;

public class VotoRequest {
    private Long idUsuario;

    public VotoRequest() {}

    public VotoRequest(Long idUsuario) {
        this.idUsuario = idUsuario;
    }

    public Long getIdUsuario() {
        return idUsuario;
    }

    public void setIdUsuario(Long idUsuario) {
        this.idUsuario = idUsuario;
    }
}
