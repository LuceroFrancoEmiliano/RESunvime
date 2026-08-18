package com.unvime.api_hub.controller;

import com.unvime.api_hub.dto.CrearComentarioRequest;
import com.unvime.api_hub.dto.CrearTemaRequest;
import com.unvime.api_hub.dto.EditarComentarioRequest;
import com.unvime.api_hub.model.ComentarioForo;
import com.unvime.api_hub.model.TemaForo;
import com.unvime.api_hub.service.ForoService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/foro")
public class ForoController {

    private final ForoService foroService;

    public ForoController(ForoService foroService) {
        this.foroService = foroService;
    }

    @GetMapping("/temas")
    public List<TemaForo> getTemas() {
        return foroService.listarTemas();
    }

    @GetMapping("/temas/{idTema}")
    public ResponseEntity<?> getTemaPorId(@PathVariable Long idTema) {
        Optional<TemaForo> tema = foroService.obtenerTemaPorId(idTema);
        if (tema.isPresent()) {
            return ResponseEntity.ok(tema.get());
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Tema no encontrado"));
    }

    @GetMapping("/temas/usuario/{idUsuario}")
    public List<TemaForo> getTemasPorUsuario(@PathVariable Long idUsuario) {
        return foroService.listarTemasPorUsuario(idUsuario);
    }

    @GetMapping("/temas/{idTema}/comentarios")
    public List<ComentarioForo> getComentarios(@PathVariable Long idTema) {
        return foroService.listarComentarios(idTema);
    }

    @PostMapping("/temas")
    public ResponseEntity<?> crearTema(@RequestBody CrearTemaRequest request) {
        boolean ok = foroService.crearTema(request);
        if (ok) {
            return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("message", "Tema publicado con éxito"));
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("error", "Error al crear el tema"));
        }
    }

    @DeleteMapping("/temas/{idTema}")
    public ResponseEntity<?> eliminarTema(@PathVariable Long idTema) {
        boolean ok = foroService.eliminarTema(idTema);
        if (ok) {
            return ResponseEntity.ok(Map.of("message", "Tema de debate eliminado de la base de datos"));
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Tema no encontrado para eliminar"));
        }
    }

    @PostMapping("/temas/{idTema}/comentarios")
    public ResponseEntity<?> agregarComentario(@PathVariable Long idTema, @RequestBody CrearComentarioRequest request) {
        boolean ok = foroService.agregarComentario(idTema, request);
        if (ok) {
            return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("message", "Comentario publicado"));
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("error", "Error al publicar comentario"));
        }
    }

    @PutMapping("/comentarios/{idComentario}")
    public ResponseEntity<?> editarComentario(@PathVariable Long idComentario, @RequestBody EditarComentarioRequest request) {
        boolean ok = foroService.editarComentario(idComentario, request);
        if (ok) {
            return ResponseEntity.ok(Map.of("message", "Comentario actualizado"));
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Comentario no encontrado"));
        }
    }

    @DeleteMapping("/comentarios/{idComentario}")
    public ResponseEntity<?> eliminarComentario(@PathVariable Long idComentario) {
        boolean ok = foroService.eliminarComentario(idComentario);
        if (ok) {
            return ResponseEntity.ok(Map.of("message", "Comentario eliminado de la base de datos"));
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Comentario no encontrado"));
        }
    }

    @PostMapping("/temas/{idTema}/votar")
    public ResponseEntity<?> votarTema(@PathVariable Long idTema) {
        boolean ok = foroService.votarTema(idTema);
        if (ok) {
            return ResponseEntity.ok(Map.of("message", "Voto de tema registrado"));
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Tema no encontrado"));
        }
    }

    @PostMapping("/temas/{idTema}/desvotar")
    public ResponseEntity<?> desvotarTema(@PathVariable Long idTema) {
        boolean ok = foroService.quitarVotoTema(idTema);
        if (ok) {
            return ResponseEntity.ok(Map.of("message", "Voto de tema retirado"));
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Tema no encontrado"));
        }
    }

    @DeleteMapping("/temas/{idTema}/votar")
    public ResponseEntity<?> eliminarVotoTema(@PathVariable Long idTema) {
        return desvotarTema(idTema);
    }

    @PostMapping("/comentarios/{idComentario}/votar")
    public ResponseEntity<?> votarComentario(@PathVariable Long idComentario) {
        boolean ok = foroService.votarComentario(idComentario);
        if (ok) {
            return ResponseEntity.ok(Map.of("message", "Voto de comentario registrado"));
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Comentario no encontrado"));
        }
    }

    @PostMapping("/comentarios/{idComentario}/desvotar")
    public ResponseEntity<?> desvotarComentario(@PathVariable Long idComentario) {
        boolean ok = foroService.quitarVotoComentario(idComentario);
        if (ok) {
            return ResponseEntity.ok(Map.of("message", "Voto de comentario retirado"));
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Comentario no encontrado"));
        }
    }

    @DeleteMapping("/comentarios/{idComentario}/votar")
    public ResponseEntity<?> eliminarVotoComentario(@PathVariable Long idComentario) {
        return desvotarComentario(idComentario);
    }
}
