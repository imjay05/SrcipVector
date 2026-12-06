package com.scripvector.backend.controller;

import com.scripvector.backend.dto.AuthResponse;
import com.scripvector.backend.dto.LoginRequest;
import com.scripvector.backend.dto.SignupRequest;
import com.scripvector.backend.dto.UserView;
import com.scripvector.backend.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AuthService auth;

    public AuthController(AuthService auth) {
        this.auth = auth;
    }

    @PostMapping("/signup")
    @ResponseStatus(HttpStatus.CREATED)
    public AuthResponse signup(@Valid @RequestBody SignupRequest request) {
        return auth.signup(request);
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest request) {
        return auth.login(request);
    }

    @GetMapping("/me")
    public UserView me(@RequestAttribute("userId") String userId) {
        return auth.me(userId);
    }
}
