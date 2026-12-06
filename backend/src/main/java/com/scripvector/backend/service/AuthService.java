package com.scripvector.backend.service;

import at.favre.lib.crypto.bcrypt.BCrypt;
import com.scripvector.backend.auth.JwtService;
import com.scripvector.backend.dto.AuthResponse;
import com.scripvector.backend.dto.LoginRequest;
import com.scripvector.backend.dto.SignupRequest;
import com.scripvector.backend.dto.UserView;
import com.scripvector.backend.exception.ApiException;
import com.scripvector.backend.model.User;
import com.scripvector.backend.repository.UserRepository;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    private final UserRepository users;
    private final JwtService jwt;

    public AuthService(UserRepository users, JwtService jwt) {
        this.users = users;
        this.jwt = jwt;
    }

    public AuthResponse signup(SignupRequest request) {
        String email = request.email().trim().toLowerCase();

        if (users.existsByEmail(email)) {
            throw new ApiException(409, "Email already registered");
        }

        User user = new User();
        user.setName(request.name().trim());
        user.setEmail(email);
        user.setPasswordHash(BCrypt.withDefaults().hashToString(12, request.password().toCharArray()));
        users.save(user);
        return new AuthResponse(jwt.generate(user.getId(), email), UserView.from(user));
    }

    public AuthResponse login(LoginRequest r) {
        User user = users.findByEmail(r.email().trim().toLowerCase())
                         .orElseThrow(() -> new ApiException(401, "Invalid email or password"));

        if (!BCrypt.verifyer().verify(r.password().toCharArray(), user.getPasswordHash()).verified) {
            throw new ApiException(401, "Invalid email or password");
        }

        return new AuthResponse(jwt.generate(user.getId(), user.getEmail()), UserView.from(user));
    }

    public UserView me(String userId) {
        return UserView.from(users.findById(userId)
                       .orElseThrow(() -> new ApiException(404, "User not found")));
    }
}
