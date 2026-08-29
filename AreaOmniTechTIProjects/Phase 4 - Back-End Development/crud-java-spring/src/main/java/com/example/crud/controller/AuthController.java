package com.example.crud.controller;

import com.example.crud.dto.AuthDtos.AuthResponse;
import com.example.crud.dto.AuthDtos.LoginRequest;
import com.example.crud.dto.AuthDtos.RegisterRequest;
import com.example.crud.service.AuthService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * Endpoints PÚBLICOS de autenticação: /api/auth/registrar e /api/auth/login.
 * Estes são os únicos endpoints que não exigem token JWT (ver SecurityConfig).
 */
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@Tag(name = "Autenticação", description = "Registro e login de usuários (gera token JWT)")
public class AuthController {

    private final AuthService authService;

    @PostMapping("/registrar")
    public ResponseEntity<AuthResponse> registrar(@Valid @RequestBody RegisterRequest request) {
        AuthResponse resposta = authService.registrar(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(resposta);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        AuthResponse resposta = authService.login(request);
        return ResponseEntity.ok(resposta);
    }
}
