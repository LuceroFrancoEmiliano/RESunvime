package com.unvime.api_hub.service;

import com.unvime.api_hub.model.Materia;
import com.unvime.api_hub.repository.MateriaRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MateriaService {

    private final MateriaRepository materiaRepository;

    public MateriaService(MateriaRepository materiaRepository) {
        this.materiaRepository = materiaRepository;
    }

    public List<Materia> listarMaterias() {
        return materiaRepository.obtenerTodas();
    }

    public List<Materia> listarPorCarrera(Long idCarrera) {
        return materiaRepository.obtenerPorCarrera(idCarrera);
    }

    public List<Materia> listarPorCarreraYAnio(Long idCarrera, Integer anio) {
        return materiaRepository.obtenerPorCarreraYAnio(idCarrera, anio);
    }

    public Materia obtenerPorId(Long idMateria) {
        return materiaRepository.obtenerPorId(idMateria);
    }
}