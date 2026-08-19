package com.unvime.api_hub.controller;

import com.unvime.api_hub.model.Escuela;
import com.unvime.api_hub.service.EscuelaService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/escuelas")
public class EscuelaController {

    private final EscuelaService escuelaService;

    public EscuelaController(EscuelaService escuelaService) {
        this.escuelaService = escuelaService;
    }

    @GetMapping
    public List<Escuela> getEscuelas() {
        return escuelaService.listarEscuelas();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Escuela> getEscuelaPorId(@PathVariable Long id) {
        Escuela esc = escuelaService.obtenerPorId(id);
        if (esc == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(esc);
    }
}