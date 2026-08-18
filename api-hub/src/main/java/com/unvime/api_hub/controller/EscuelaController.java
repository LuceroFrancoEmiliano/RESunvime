package com.unvime.api_hub.controller;

import com.unvime.api_hub.model.Escuela;
import com.unvime.api_hub.service.EscuelaService;
import org.springframework.web.bind.annotation.GetMapping;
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
}