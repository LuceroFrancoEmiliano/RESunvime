package com.unvime.api_hub.model;

import java.time.LocalDate;

public class Apunte {
    private Long idApunte;
    private Long idMateria;
    private String materiaNombre;
    private String carreraNombre;
    private String escuelaNombre;
    private Long idUsuario;
    private String autorNombre;
    private String titulo;
    private String descripcion;
    private String tipoDocumento;
    private String rutaArchivo;
    private LocalDate fechaSubida;
    private Integer votosPositivos;
    private Integer descargasCount;

    public Apunte() {
    }

    public Apunte(Long idApunte, Long idMateria, String materiaNombre, String carreraNombre,
                  String escuelaNombre, Long idUsuario, String autorNombre, String titulo,
                  String descripcion, String tipoDocumento, String rutaArchivo,
                  LocalDate fechaSubida, Integer votosPositivos, Integer descargasCount) {
        this.idApunte = idApunte;
        this.idMateria = idMateria;
        this.materiaNombre = materiaNombre;
        this.carreraNombre = carreraNombre;
        this.escuelaNombre = escuelaNombre;
        this.idUsuario = idUsuario;
        this.autorNombre = autorNombre;
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.tipoDocumento = tipoDocumento;
        this.rutaArchivo = rutaArchivo;
        this.fechaSubida = fechaSubida;
        this.votosPositivos = votosPositivos;
        this.descargasCount = descargasCount;
    }

    public Long getIdApunte() {
        return idApunte;
    }

    public void setIdApunte(Long idApunte) {
        this.idApunte = idApunte;
    }

    public Long getIdMateria() {
        return idMateria;
    }

    public void setIdMateria(Long idMateria) {
        this.idMateria = idMateria;
    }

    public String getMateriaNombre() {
        return materiaNombre;
    }

    public void setMateriaNombre(String materiaNombre) {
        this.materiaNombre = materiaNombre;
    }

    public String getCarreraNombre() {
        return carreraNombre;
    }

    public void setCarreraNombre(String carreraNombre) {
        this.carreraNombre = carreraNombre;
    }

    public String getEscuelaNombre() {
        return escuelaNombre;
    }

    public void setEscuelaNombre(String escuelaNombre) {
        this.escuelaNombre = escuelaNombre;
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

    public String getTitulo() {
        return titulo;
    }

    public void setTitulo(String titulo) {
        this.titulo = titulo;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }

    public String getTipoDocumento() {
        return tipoDocumento;
    }

    public void setTipoDocumento(String tipoDocumento) {
        this.tipoDocumento = tipoDocumento;
    }

    public String getRutaArchivo() {
        return rutaArchivo;
    }

    public void setRutaArchivo(String rutaArchivo) {
        this.rutaArchivo = rutaArchivo;
    }

    public LocalDate getFechaSubida() {
        return fechaSubida;
    }

    public void setFechaSubida(LocalDate fechaSubida) {
        this.fechaSubida = fechaSubida;
    }

    public Integer getVotosPositivos() {
        return votosPositivos;
    }

    public void setVotosPositivos(Integer votosPositivos) {
        this.votosPositivos = votosPositivos;
    }

    public Integer getDescargasCount() {
        return descargasCount;
    }

    public void setDescargasCount(Integer descargasCount) {
        this.descargasCount = descargasCount;
    }
}
