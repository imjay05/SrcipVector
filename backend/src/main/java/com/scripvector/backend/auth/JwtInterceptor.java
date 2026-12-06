package com.scripvector.backend.auth;

import com.scripvector.backend.exception.ApiException;
import io.jsonwebtoken.JwtException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

@Component
public class JwtInterceptor implements HandlerInterceptor {
    private final JwtService jwt;

    public JwtInterceptor(JwtService jwt) {
        this.jwt = jwt;
    }

    @Override
    public boolean preHandle(HttpServletRequest req, HttpServletResponse res, Object handler) {
        if ("OPTIONS".equalsIgnoreCase(req.getMethod())) {
            return true;
        }

        String header = req.getHeader("Authorization");

        if (header == null || !header.startsWith("Bearer ")) {
            throw new ApiException(401, "Missing token");
        }
        try {
            req.setAttribute("userId", jwt.validateAndGetUserId(header.substring(7)));
        } catch (JwtException | IllegalArgumentException e) {
            throw new ApiException(401, "Invalid or expired token");
        }
        return true;
    }
}
