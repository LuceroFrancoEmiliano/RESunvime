package com.unvime.api_hub.service;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
public class FileStorageService {

    private final Path storageLocation = Paths.get("uploads").toAbsolutePath().normalize();

    public FileStorageService() {
        try {
            Files.createDirectories(this.storageLocation);
        } catch (Exception ex) {
            throw new RuntimeException("No se pudo crear el directorio de subidas.", ex);
        }
    }

    public String guardarArchivo(MultipartFile file) {
        if (file.isEmpty()) {
            throw new RuntimeException("No se puede subir un archivo vacío.");
        }

        String originalFilename = file.getOriginalFilename();
        String extension = "";
        if (originalFilename != null && originalFilename.contains(".")) {
            extension = originalFilename.substring(originalFilename.lastIndexOf("."));
        }

        String nuevoNombre = UUID.randomUUID().toString() + "_" + (originalFilename != null ? originalFilename.replaceAll("\\s+", "_") : "archivo" + extension);

        try {
            Path targetPath = this.storageLocation.resolve(nuevoNombre);
            Files.copy(file.getInputStream(), targetPath, StandardCopyOption.REPLACE_EXISTING);
            return "/uploads/" + nuevoNombre;
        } catch (IOException ex) {
            throw new RuntimeException("Error al guardar el archivo: " + nuevoNombre, ex);
        }
    }
}
