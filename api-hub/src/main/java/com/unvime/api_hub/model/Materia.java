package com.unvime.api_hub.model;

public class Materia {
    private Long idMateria;
    private Long idCarrera;
    private String nombre;
    private Integer anioCursada;
    private String tipoDuracion;

    public Materia() {}

    public Materia(Long idMateria, Long idCarrera, String nombre, Integer anioCursada, String tipoDuracion) {
        this.idMateria = idMateria;
        this.idCarrera = idCarrera;
        this.nombre = nombre;
        this.anioCursada = anioCursada;
        this.tipoDuracion = tipoDuracion;
    }

    // Getters y Setters
    public Long getIdMateria() { return idMateria; }
    public void setIdMateria(Long idMateria) { this.idMateria = idMateria; }

    public Long getIdCarrera() { return idCarrera; }
    public void setIdCarrera(Long idCarrera) { this.idCarrera = idCarrera; }

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    public Integer getAnioCursada() { return anioCursada; }
    public void setAnioCursada(Integer anioCursada) { this.anioCursada = anioCursada; }

    public String getTipoDuracion() { return tipoDuracion; }
    public void setTipoDuracion(String tipoDuracion) { this.tipoDuracion = tipoDuracion; }
}