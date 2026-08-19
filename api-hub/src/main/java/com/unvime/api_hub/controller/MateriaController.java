package com.unvime.api_hub.controller;

import com.unvime.api_hub.model.Materia;
import com.unvime.api_hub.service.MateriaService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/materias")
public class MateriaController {

    private final MateriaService materiaService;

    public MateriaController(MateriaService materiaService) {
        this.materiaService = materiaService;
    }

    @GetMapping
    public List<Materia> getMaterias() {
        return materiaService.listarMaterias();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Materia> getMateriaPorId(@PathVariable Long id) {
        Materia m = materiaService.obtenerPorId(id);
        if (m == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(m);
    }

    @GetMapping("/carrera/{idCarrera}")
    public List<Materia> getMateriasPorCarrera(@PathVariable Long idCarrera) {
        return materiaService.listarPorCarrera(idCarrera);
    }

    @GetMapping("/carrera/{idCarrera}/anio/{anio}")
    public List<Materia> getMateriasPorCarreraYAnio(@PathVariable Long idCarrera, @PathVariable Integer anio) {
        return materiaService.listarPorCarreraYAnio(idCarrera, anio);
    }
}