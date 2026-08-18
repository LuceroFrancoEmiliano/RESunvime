package com.unvime.api_hub.model;

public class Escuela {
    private Long idEscuela;
    private String nombre;

    public Escuela() {}

    public Escuela(Long idEscuela, String nombre) {
        this.idEscuela = idEscuela;
        this.nombre = nombre;
    }

    public Long getIdEscuela() { return idEscuela; }
    public void setIdEscuela(Long idEscuela) { this.idEscuela = idEscuela; }

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
}