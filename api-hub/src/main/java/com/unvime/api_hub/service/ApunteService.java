package com.unvime.api_hub.service;

import com.unvime.api_hub.dto.CrearApunteRequest;
import com.unvime.api_hub.dto.EditarApunteRequest;
import com.unvime.api_hub.model.Apunte;
import com.unvime.api_hub.repository.ApunteRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ApunteService {

    private final ApunteRepository apunteRepository;

    public ApunteService(ApunteRepository apunteRepository) {
        this.apunteRepository = apunteRepository;
    }

    public List<Apunte> listarTodos() {
        return apunteRepository.obtenerTodos();
    }

    public Optional<Apunte> obtenerPorId(Long idApunte) {
        return apunteRepository.obtenerPorId(idApunte);
    }

    public List<Apunte> listarPorMateria(Long idMateria) {
        return apunteRepository.obtenerPorMateria(idMateria);
    }

    public List<Apunte> listarPorUsuario(Long idUsuario) {
        return apunteRepository.obtenerPorUsuario(idUsuario);
    }

    public List<Apunte> listarPorCarrera(Long idCarrera) {
        return apunteRepository.obtenerPorCarrera(idCarrera);
    }

    public boolean crearApunte(CrearApunteRequest request) {
        int filas = apunteRepository.crear(
                request.getIdMateria(),
                request.getIdUsuario(),
                request.getTitulo(),
                request.getDescripcion(),
                request.getTipoDocumento(),
                request.getRutaArchivo()
        );
        return filas > 0;
    }

    public boolean editarApunte(Long idApunte, EditarApunteRequest request) {
        int filas = apunteRepository.actualizar(
                idApunte,
                request.getTitulo(),
                request.getDescripcion(),
                request.getTipo_documento(),
                request.getRuta_archivo(),
                request.getId_materia()
        );
        return filas > 0;
    }

    public boolean eliminarApunte(Long idApunte) {
        int filas = apunteRepository.eliminar(idApunte);
        return filas > 0;
    }

    public boolean votarApunte(Long idApunte) {
        int filas = apunteRepository.incrementarVoto(idApunte);
        return filas > 0;
    }

    public boolean quitarVotoApunte(Long idApunte) {
        int filas = apunteRepository.decrementarVoto(idApunte);
        return filas > 0;
    }

    public boolean registrarDescarga(Long idApunte) {
        int filas = apunteRepository.incrementarDescarga(idApunte);
        return filas > 0;
    }
}
