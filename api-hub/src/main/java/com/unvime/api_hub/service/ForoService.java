package com.unvime.api_hub.service;

import com.unvime.api_hub.dto.CrearComentarioRequest;
import com.unvime.api_hub.dto.CrearTemaRequest;
import com.unvime.api_hub.dto.EditarComentarioRequest;
import com.unvime.api_hub.model.ComentarioForo;
import com.unvime.api_hub.model.TemaForo;
import com.unvime.api_hub.repository.ForoRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ForoService {

    private final ForoRepository foroRepository;

    public ForoService(ForoRepository foroRepository) {
        this.foroRepository = foroRepository;
    }

    public List<TemaForo> listarTemas() {
        return foroRepository.obtenerTemas();
    }

    public Optional<TemaForo> obtenerTemaPorId(Long idTema) {
        return foroRepository.obtenerTemaPorId(idTema);
    }

    public List<TemaForo> listarTemasPorUsuario(Long idUsuario) {
        return foroRepository.obtenerTemasPorUsuario(idUsuario);
    }

    public List<ComentarioForo> listarComentarios(Long idTema) {
        return foroRepository.obtenerComentariosPorTema(idTema);
    }

    public boolean crearTema(CrearTemaRequest request) {
        int filas = foroRepository.crearTema(
                request.getTitulo(),
                request.getCuerpo(),
                request.getIdUsuario(),
                request.getMateriaRelacionada()
        );
        return filas > 0;
    }

    public boolean agregarComentario(Long idTema, CrearComentarioRequest request) {
        int filas = foroRepository.agregarComentario(
                idTema,
                request.getIdUsuario(),
                request.getContenido()
        );
        return filas > 0;
    }

    public boolean editarComentario(Long idComentario, EditarComentarioRequest request) {
        int filas = foroRepository.actualizarComentario(idComentario, request.getContenido());
        return filas > 0;
    }

    public boolean eliminarComentario(Long idComentario) {
        int filas = foroRepository.eliminarComentario(idComentario);
        return filas > 0;
    }

    public boolean eliminarTema(Long idTema) {
        int filas = foroRepository.eliminarTema(idTema);
        return filas > 0;
    }

    public boolean votarTema(Long idTema) {
        int filas = foroRepository.incrementarVotoTema(idTema);
        return filas > 0;
    }

    public boolean quitarVotoTema(Long idTema) {
        int filas = foroRepository.decrementarVotoTema(idTema);
        return filas > 0;
    }

    public boolean votarComentario(Long idComentario) {
        int filas = foroRepository.incrementarVotoComentario(idComentario);
        return filas > 0;
    }

    public boolean quitarVotoComentario(Long idComentario) {
        int filas = foroRepository.decrementarVotoComentario(idComentario);
        return filas > 0;
    }
}
