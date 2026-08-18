package com.unvime.api_hub.dto;

public class EditarApunteRequest {
    private String titulo;
    private String descripcion;
    private String tipo_documento;
    private String ruta_archivo;
    private Long id_materia;

    public EditarApunteRequest() {}

    public String getTitulo() { return titulo; }
    public void setTitulo(String titulo) { this.titulo = titulo; }

    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }

    public String getTipo_documento() { return tipo_documento; }
    public void setTipo_documento(String tipo_documento) { this.tipo_documento = tipo_documento; }

    public String getRuta_archivo() { return ruta_archivo; }
    public void setRuta_archivo(String ruta_archivo) { this.ruta_archivo = ruta_archivo; }

    public Long getId_materia() { return id_materia; }
    public void setId_materia(Long id_materia) { this.id_materia = id_materia; }
}
