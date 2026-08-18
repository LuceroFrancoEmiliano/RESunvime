package com.unvime.api_hub.service;

import com.unvime.api_hub.dto.RegistroUsuarioRequest;
import com.unvime.api_hub.model.Usuario;
import com.unvime.api_hub.repository.UsuarioRepository;
import org.springframework.stereotype.Service;

@Service
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;

    public UsuarioService(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    public Usuario login(String email, String contrasena) {
        return usuarioRepository.autenticar(email, contrasena);
    }

    public Usuario obtenerPorId(Long idUsuario) {
        Usuario usuario = usuarioRepository.obtenerPorId(idUsuario);
        if (usuario != null) {
            usuario.setContrasena(null);
        }
        return usuario;
    }

    public boolean existeEmail(String email) {
        if (email == null || email.trim().isEmpty()) return false;
        return usuarioRepository.existeEmail(email.trim());
    }

    public boolean registrar(RegistroUsuarioRequest request) {
        int rows = usuarioRepository.registrar(
                request.getNombre(),
                request.getApellido(),
                request.getEmail(),
                request.getContrasena(),
                request.getNroTelefono(),
                request.getIdCarrera()
        );
        return rows > 0;
    }
}