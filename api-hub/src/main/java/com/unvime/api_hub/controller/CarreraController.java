package com.unvime.api_hub.controller;

import com.unvime.api_hub.model.Carrera;
import com.unvime.api_hub.service.CarreraService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/carreras")
public class CarreraController {

    private final CarreraService carreraService;

    public CarreraController(CarreraService carreraService) {
        this.carreraService = carreraService;
    }

    @GetMapping
    public List<Carrera> getCarreras() {
        return carreraService.listarCarreras();
    }

    @GetMapping("/escuela/{idEscuela}")
    public List<Carrera> getCarrerasPorEscuela(@PathVariable Long idEscuela) {
        return carreraService.listarPorEscuela(idEscuela);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Carrera> getCarreraPorId(@PathVariable Long id) {
        Carrera c = carreraService.obtenerPorId(id);
        if (c == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(c);
    }
}