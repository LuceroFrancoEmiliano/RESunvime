package com.unvime.api_hub.model;

public class Carrera {
    private Long idCarrera;
    private Long idEscuela;
    private String nombre;

    public Carrera() {}

    public Carrera(Long idCarrera, Long idEscuela, String nombre) {
        this.idCarrera = idCarrera;
        this.idEscuela = idEscuela;
        this.nombre = nombre;
    }

    public Long getIdCarrera() { return idCarrera; }
    public void setIdCarrera(Long idCarrera) { this.idCarrera = idCarrera; }

    public Long getIdEscuela() { return idEscuela; }
    public void setIdEscuela(Long idEscuela) { this.idEscuela = idEscuela; }

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
}