package com.unvime.api_hub.service;

import com.unvime.api_hub.dto.PdfAnalysisResult;
import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.io.File;
import java.io.IOException;

@Service
public class PdfAnalyzerService {

    private static final Logger log = LoggerFactory.getLogger(PdfAnalyzerService.class);

    public PdfAnalysisResult analizarPdf(File archivoPdf) {
        if (archivoPdf == null || !archivoPdf.exists()) {
            return new PdfAnalysisResult(1, "Documento UNViMe", false);
        }

        try (PDDocument document = Loader.loadPDF(archivoPdf)) {
            int totalPaginas = document.getNumberOfPages();

            // Extraer texto de las primeras páginas para el preview
            PDFTextStripper stripper = new PDFTextStripper();
            stripper.setStartPage(1);
            stripper.setEndPage(Math.min(2, totalPaginas));
            String textoCompleto = stripper.getText(document);

            String preview = "Documento de estudio y consulta académica UNViMe.";
            if (textoCompleto != null && !textoCompleto.isBlank()) {
                String limpio = textoCompleto.replaceAll("\\s+", " ").trim();
                if (limpio.length() > 350) {
                    preview = limpio.substring(0, 350) + "...";
                } else {
                    preview = limpio;
                }
            }

            log.info("PDF analizado correctamente: {} páginas detectadas.", totalPaginas);
            return new PdfAnalysisResult(totalPaginas, preview, true);
        } catch (IOException e) {
            log.warn("No se pudo extraer texto del PDF (posible escaneo o protegido): {}", e.getMessage());
            return new PdfAnalysisResult(1, "Documento de estudio y consulta académica UNViMe.", false);
        }
    }
}
