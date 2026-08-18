package com.unvime.api_hub.controller;

import com.unvime.api_hub.dto.LoginRequest;
import com.unvime.api_hub.dto.RegistroUsuarioRequest;
import com.unvime.api_hub.model.Usuario;
import com.unvime.api_hub.service.UsuarioService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {

    private final UsuarioService usuarioService;

    public UsuarioController(UsuarioService usuarioService) {
        this.usuarioService = usuarioService;
    }

    @PostMapping("/login")
    public ResponseEntity<?> iniciarSesion(@RequestBody LoginRequest request) {
        Usuario usuario = usuarioService.login(request.getEmail(), request.getContrasena());
        
        if (usuario != null) {
            usuario.setContrasena(null);
            return ResponseEntity.ok(usuario);
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Email o contraseña incorrectos");
        }
    }

    @PostMapping("/registro")
    public ResponseEntity<?> registrar(@RequestBody RegistroUsuarioRequest request) {
        if (request.getEmail() != null && usuarioService.existeEmail(request.getEmail())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(java.util.Map.of("error", "El correo electrónico ya está registrado. Por favor, iniciá sesión o utilizá otro correo."));
        }

        boolean ok = usuarioService.registrar(request);
        if (ok) {
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(java.util.Map.of("message", "Usuario registrado con éxito"));
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(java.util.Map.of("error", "Error al registrar usuario. Verificá los datos ingresados."));
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> obtenerPorId(@PathVariable Long id) {
        Usuario usuario = usuarioService.obtenerPorId(id);
        if (usuario != null) {
            return ResponseEntity.ok(usuario);
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Usuario no encontrado");
        }
    }
}