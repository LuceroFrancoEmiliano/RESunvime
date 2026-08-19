package com.unvime.api_hub.service;

import com.unvime.api_hub.model.Carrera;
import com.unvime.api_hub.repository.CarreraRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CarreraService {

    private final CarreraRepository carreraRepository;

    public CarreraService(CarreraRepository carreraRepository) {
        this.carreraRepository = carreraRepository;
    }

    public List<Carrera> listarCarreras() {
        return carreraRepository.obtenerTodas();
    }

    public List<Carrera> listarPorEscuela(Long idEscuela) {
        return carreraRepository.obtenerPorEscuela(idEscuela);
    }

    public Carrera obtenerPorId(Long idCarrera) {
        return carreraRepository.obtenerPorId(idCarrera);
    }
}