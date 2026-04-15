package com.instagram.identity_service.service;

import com.instagram.identity_service.dto.AuthResponse;
import com.instagram.identity_service.dto.LoginRequest;
import com.instagram.identity_service.dto.RegisterRequest;
import com.instagram.identity_service.entity.UserAuth;
import com.instagram.identity_service.repository.UserAuthRepository;
import com.instagram.identity_service.security.JwtService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    private final UserAuthRepository repository;
    private final JwtService jwtService;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public AuthService(UserAuthRepository repository, JwtService jwtService) {
        this.repository = repository;
        this.jwtService = jwtService;
    }

    public AuthResponse register(RegisterRequest request) {
        UserAuth user = new UserAuth();
        user.setUsername(request.username());
        user.setEmail(request.email());
        user.setPassword(encoder.encode(request.password()));
        UserAuth saved = repository.save(user);
        String token = jwtService.generateToken(saved.getId(), saved.getUsername());
        return new AuthResponse(token, saved.getId(), saved.getUsername());
    }

    public AuthResponse login(LoginRequest request) {
        UserAuth user = repository.findByEmail(request.email())
                .orElseThrow(() -> new RuntimeException("User not found"));
        if (!encoder.matches(request.password(), user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }
        String token = jwtService.generateToken(user.getId(), user.getUsername());
        return new AuthResponse(token, user.getId(), user.getUsername());
    }
}
