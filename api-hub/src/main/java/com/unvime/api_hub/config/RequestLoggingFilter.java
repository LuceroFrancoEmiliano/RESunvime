package com.unvime.api_hub.config;

import jakarta.servlet.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
@Order(Ordered.HIGHEST_PRECEDENCE)
public class RequestLoggingFilter implements Filter {

    private static final Logger log = LoggerFactory.getLogger("UNViMe-ServerLogger");

    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
            throws IOException, ServletException {

        HttpServletRequest req = (HttpServletRequest) request;
        HttpServletResponse res = (HttpServletResponse) response;

        long startTime = System.currentTimeMillis();
        String method = req.getMethod();
        String uri = req.getRequestURI();
        String queryString = req.getQueryString() != null ? "?" + req.getQueryString() : "";

        // Ejecución de la petición
        chain.doFilter(request, response);

        long duration = System.currentTimeMillis() - startTime;
        int status = res.getStatus();

        // Imprimir en consola de la terminal del servidor
        String colorCode = status >= 200 && status < 300 ? "\u001B[32m" : status >= 400 ? "\u001B[31m" : "\u001B[33m";
        String resetColor = "\u001B[0m";

        System.out.println(String.format("%s[HTTP %s] %s%s -> %d (%d ms)%s",
                colorCode, method, uri, queryString, status, duration, resetColor));
    }
}
