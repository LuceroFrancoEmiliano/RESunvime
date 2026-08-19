package com.unvime.api_hub.controller;

import com.unvime.api_hub.dto.CrearApunteRequest;
import com.unvime.api_hub.dto.EditarApunteRequest;
import com.unvime.api_hub.model.Apunte;
import com.unvime.api_hub.service.ApunteService;
import com.unvime.api_hub.service.FileStorageService;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/apuntes")
public class ApunteController {

    private final ApunteService apunteService;
    private final FileStorageService fileStorageService;

    public ApunteController(ApunteService apunteService, FileStorageService fileStorageService) {
        this.apunteService = apunteService;
        this.fileStorageService = fileStorageService;
    }

    @GetMapping
    public List<Apunte> getApuntes() {
        return apunteService.listarTodos();
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getApuntePorId(@PathVariable Long id) {
        Optional<Apunte> apunte = apunteService.obtenerPorId(id);
        if (apunte.isPresent()) {
            return ResponseEntity.ok(apunte.get());
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Apunte no encontrado");
    }

    @GetMapping("/materia/{idMateria}")
    public List<Apunte> getApuntesPorMateria(@PathVariable Long idMateria) {
        return apunteService.listarPorMateria(idMateria);
    }

    @GetMapping("/usuario/{idUsuario}")
    public List<Apunte> getApuntesPorUsuario(@PathVariable Long idUsuario) {
        return apunteService.listarPorUsuario(idUsuario);
    }

    @GetMapping("/carrera/{idCarrera}")
    public List<Apunte> getApuntesPorCarrera(@PathVariable Long idCarrera) {
        return apunteService.listarPorCarrera(idCarrera);
    }

    @GetMapping("/archivo/**")
    public ResponseEntity<Resource> verArchivoPdf(jakarta.servlet.http.HttpServletRequest request) {
        try {
            String uri = request.getRequestURI();
            String prefix = "/api/apuntes/archivo/";
            int index = uri.indexOf(prefix);
            String nombreArchivo = (index != -1) ? uri.substring(index + prefix.length()) : "";

            Resource recurso = fileStorageService.cargarComoRecurso(nombreArchivo);
            String contentType = "application/pdf";
            String filename = recurso.getFilename();
            if (filename != null && !filename.toLowerCase().endsWith(".pdf")) {
                contentType = "application/octet-stream";
            }

            return ResponseEntity.ok()
                    .contentType(MediaType.parseMediaType(contentType))
                    .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + filename + "\"")
                    .body(recurso);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    @PostMapping
    public ResponseEntity<?> crearApunte(@RequestBody CrearApunteRequest request) {
        boolean ok = apunteService.crearApunte(request);
        if (ok) {
            return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("message", "Apunte subido exitosamente"));
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("error", "Error al subir el apunte"));
        }
    }

    @PostMapping("/subir-archivo")
    public ResponseEntity<?> subirArchivoFisico(@RequestParam("file") MultipartFile file) {
        try {
            Map<String, Object> resultado = fileStorageService.guardarYAnalizar(file);
            return ResponseEntity.ok(resultado);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "No se pudo procesar el archivo: " + e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> editarApunte(@PathVariable Long id, @RequestBody EditarApunteRequest request) {
        boolean ok = apunteService.editarApunte(id, request);
        if (ok) {
            return ResponseEntity.ok(Map.of("message", "Apunte actualizado correctamente"));
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Apunte no encontrado para actualizar"));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminarApunte(@PathVariable Long id) {
        boolean ok = apunteService.eliminarApunte(id);
        if (ok) {
            return ResponseEntity.ok(Map.of("message", "Apunte eliminado de la base de datos"));
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Apunte no encontrado para eliminar"));
        }
    }

    @PostMapping("/{idApunte}/votar")
    public ResponseEntity<?> votarApunte(@PathVariable Long idApunte) {
        boolean ok = apunteService.votarApunte(idApunte);
        if (ok) {
            return ResponseEntity.ok(Map.of("message", "Voto registrado con éxito"));
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Apunte no encontrado"));
        }
    }

    @PostMapping("/{idApunte}/desvotar")
    public ResponseEntity<?> desvotarApunte(@PathVariable Long idApunte) {
        boolean ok = apunteService.quitarVotoApunte(idApunte);
        if (ok) {
            return ResponseEntity.ok(Map.of("message", "Voto de apunte retirado con éxito"));
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Apunte no encontrado"));
        }
    }

    @DeleteMapping("/{idApunte}/votar")
    public ResponseEntity<?> eliminarVotoApunte(@PathVariable Long idApunte) {
        return desvotarApunte(idApunte);
    }

    @PostMapping("/{idApunte}/descarga")
    public ResponseEntity<?> registrarDescarga(@PathVariable Long idApunte) {
        boolean ok = apunteService.registrarDescarga(idApunte);
        if (ok) {
            return ResponseEntity.ok(Map.of("message", "Descarga contabilizada"));
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Apunte no encontrado"));
        }
    }
}
