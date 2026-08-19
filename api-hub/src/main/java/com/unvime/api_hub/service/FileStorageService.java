package com.unvime.api_hub.service;

import com.unvime.api_hub.dto.PdfAnalysisResult;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.net.MalformedURLException;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.text.Normalizer;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Stream;

@Service
public class FileStorageService {

    private static final Logger log = LoggerFactory.getLogger(FileStorageService.class);
    private final Path storageLocation = Paths.get("uploads").toAbsolutePath().normalize();
    private final PdfAnalyzerService pdfAnalyzerService;

    public FileStorageService(PdfAnalyzerService pdfAnalyzerService) {
        this.pdfAnalyzerService = pdfAnalyzerService;
        try {
            Files.createDirectories(this.storageLocation);
        } catch (Exception ex) {
            throw new RuntimeException("No se pudo crear el directorio de subidas.", ex);
        }
    }

    public String guardarArchivo(MultipartFile file) {
        Map<String, Object> res = guardarYAnalizar(file);
        return (String) res.get("ruta_archivo");
    }

    public Map<String, Object> guardarYAnalizar(MultipartFile file) {
        if (file.isEmpty()) {
            throw new RuntimeException("No se puede subir un archivo vacío.");
        }

        String originalFilename = file.getOriginalFilename();
        String extension = "";
        String baseName = "archivo";

        if (originalFilename != null && originalFilename.contains(".")) {
            int lastDot = originalFilename.lastIndexOf(".");
            extension = originalFilename.substring(lastDot).toLowerCase();
            baseName = originalFilename.substring(0, lastDot);
        }

        // Sanitizar nombre de archivo para evitar errores con caracteres especiales
        String normalized = Normalizer.normalize(baseName, Normalizer.Form.NFD)
                .replaceAll("\\p{M}", "")
                .replaceAll("[^a-zA-Z0-9._-]", "_")
                .replaceAll("_+", "_");

        String nuevoNombre = UUID.randomUUID().toString() + "_" + normalized + extension;

        try {
            Path targetPath = this.storageLocation.resolve(nuevoNombre);
            Files.copy(file.getInputStream(), targetPath, StandardCopyOption.REPLACE_EXISTING);

            int paginas = 1;
            String previewText = "Documento de estudio UNViMe";

            if (".pdf".equals(extension) || "application/pdf".equalsIgnoreCase(file.getContentType())) {
                File savedFile = targetPath.toFile();
                PdfAnalysisResult analysis = pdfAnalyzerService.analizarPdf(savedFile);
                paginas = analysis.getPaginas();
                previewText = analysis.getPreviewText();
            }

            Map<String, Object> response = new HashMap<>();
            response.put("ruta_archivo", "/uploads/" + nuevoNombre);
            response.put("nombre_original", originalFilename);
            response.put("paginas", paginas);
            response.put("preview_text", previewText);
            return response;
        } catch (IOException ex) {
            throw new RuntimeException("Error al guardar el archivo: " + nuevoNombre, ex);
        }
    }

    public Resource cargarComoRecurso(String nombreArchivo) {
        try {
            if (nombreArchivo == null || nombreArchivo.isBlank()) {
                throw new RuntimeException("Nombre de archivo vacío");
            }

            // 1. Decodificar posibles caracteres codificados por URL (%2C, %26, %20, etc.)
            String decodedName = URLDecoder.decode(nombreArchivo, StandardCharsets.UTF_8);
            String cleanName = Paths.get(decodedName).getFileName().toString();
            Path filePath = this.storageLocation.resolve(cleanName).normalize();
            Resource resource = new UrlResource(filePath.toUri());

            if (resource.exists() && resource.isReadable()) {
                return resource;
            }

            // 2. Probar con el nombre sin decodificar
            String rawClean = Paths.get(nombreArchivo).getFileName().toString();
            Path rawPath = this.storageLocation.resolve(rawClean).normalize();
            Resource rawResource = new UrlResource(rawPath.toUri());
            if (rawResource.exists() && rawResource.isReadable()) {
                return rawResource;
            }

            // 3. Fallback inteligente: buscar por prefijo UUID si contiene '_'
            if (cleanName.contains("_")) {
                String prefix = cleanName.split("_")[0];
                try (Stream<Path> stream = Files.list(this.storageLocation)) {
                    Optional<Path> found = stream
                            .filter(p -> p.getFileName().toString().startsWith(prefix))
                            .findFirst();
                    if (found.isPresent()) {
                        Resource foundResource = new UrlResource(found.get().toUri());
                        if (foundResource.exists() && foundResource.isReadable()) {
                            log.info("Archivo encontrado por prefijo UUID: {}", found.get().getFileName());
                            return foundResource;
                        }
                    }
                }
            }

            log.warn("Archivo no encontrado en uploads: {}", nombreArchivo);
            throw new RuntimeException("Archivo no encontrado: " + nombreArchivo);
        } catch (MalformedURLException ex) {
            throw new RuntimeException("Ruta de archivo inválida: " + nombreArchivo, ex);
        } catch (IOException ex) {
            throw new RuntimeException("Error al acceder a los archivos: " + nombreArchivo, ex);
        }
    }
}
