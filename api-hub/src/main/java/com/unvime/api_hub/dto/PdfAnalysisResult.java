package com.unvime.api_hub.dto;

public class PdfAnalysisResult {
    private int paginas;
    private String previewText;
    private boolean valido;

    public PdfAnalysisResult() {
    }

    public PdfAnalysisResult(int paginas, String previewText, boolean valido) {
        this.paginas = paginas;
        this.previewText = previewText;
        this.valido = valido;
    }

    public int getPaginas() {
        return paginas;
    }

    public void setPaginas(int paginas) {
        this.paginas = paginas;
    }

    public String getPreviewText() {
        return previewText;
    }

    public void setPreviewText(String previewText) {
        this.previewText = previewText;
    }

    public boolean isValido() {
        return valido;
    }

    public void setValido(boolean valido) {
        this.valido = valido;
    }
}
