package com.unvime.api_hub.controller;

import com.unvime.api_hub.dto.VotoRequest;
import com.unvime.api_hub.repository.VotoRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/votos")
public class VotoController {

    private final VotoRepository votoRepository;

    public VotoController(VotoRepository votoRepository) {
        this.votoRepository = votoRepository;
    }

    @GetMapping("/usuario/{idUsuario}")
    public ResponseEntity<?> obtenerVotosUsuario(@PathVariable Long idUsuario) {
        List<Long> temas = votoRepository.obtenerTemasVotadosPorUsuario(idUsuario);
        List<Long> comentarios = votoRepository.obtenerComentariosVotadosPorUsuario(idUsuario);
        List<Long> apuntes = votoRepository.obtenerApuntesVotadosPorUsuario(idUsuario);

        return ResponseEntity.ok(Map.of(
            "temas", temas,
            "comentarios", comentarios,
            "apuntes", apuntes
        ));
    }

    @PostMapping("/temas/{idTema}/toggle")
    public ResponseEntity<?> toggleVotoTema(
            @PathVariable Long idTema,
            @RequestBody(required = false) VotoRequest request
    ) {
        Long idUsuario = (request != null && request.getIdUsuario() != null) ? request.getIdUsuario() : 1L;
        Map<String, Object> result = votoRepository.toggleVotoTema(idTema, idUsuario);
        return ResponseEntity.ok(result);
    }

    @PostMapping("/comentarios/{idComentario}/toggle")
    public ResponseEntity<?> toggleVotoComentario(
            @PathVariable Long idComentario,
            @RequestBody(required = false) VotoRequest request
    ) {
        Long idUsuario = (request != null && request.getIdUsuario() != null) ? request.getIdUsuario() : 1L;
        Map<String, Object> result = votoRepository.toggleVotoComentario(idComentario, idUsuario);
        return ResponseEntity.ok(result);
    }

    @PostMapping("/apuntes/{idApunte}/toggle")
    public ResponseEntity<?> toggleVotoApunte(
            @PathVariable Long idApunte,
            @RequestBody(required = false) VotoRequest request
    ) {
        Long idUsuario = (request != null && request.getIdUsuario() != null) ? request.getIdUsuario() : 1L;
        Map<String, Object> result = votoRepository.toggleVotoApunte(idApunte, idUsuario);
        return ResponseEntity.ok(result);
    }
}
