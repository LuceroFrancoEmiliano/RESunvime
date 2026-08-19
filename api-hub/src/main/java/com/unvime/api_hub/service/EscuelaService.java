package com.unvime.api_hub.service;

import com.unvime.api_hub.model.Escuela;
import com.unvime.api_hub.repository.EscuelaRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EscuelaService {

    private final EscuelaRepository escuelaRepository;

    public EscuelaService(EscuelaRepository escuelaRepository) {
        this.escuelaRepository = escuelaRepository;
    }

    public List<Escuela> listarEscuelas() {
        return escuelaRepository.obtenerTodas();
    }

    public Escuela obtenerPorId(Long idEscuela) {
        return escuelaRepository.obtenerPorId(idEscuela);
    }
}