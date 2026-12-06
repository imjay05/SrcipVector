package com.scripvector.backend.dto;

public record AuthResponse(String token, UserView user) {
}
