package com.example.todo.service;

import com.example.todo.dto.AuthRequest;
import com.example.todo.dto.AuthResponse;
import com.example.todo.model.User;
import com.example.todo.repository.UserRepository;
import com.example.todo.security.JwtService;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AuthService {

    private final UserRepository users;
    private final PasswordEncoder encoder;
    private final JwtService jwt;

    public AuthService(UserRepository users, PasswordEncoder encoder, JwtService jwt) {
        this.users = users;
        this.encoder = encoder;
        this.jwt = jwt;
    }

    public AuthResponse register(AuthRequest req) {
        if (users.existsByUsername(req.username())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Usuário já existe");
        }
        users.save(new User(req.username(), encoder.encode(req.password())));
        return new AuthResponse(jwt.generateToken(req.username()));
    }

    public AuthResponse login(AuthRequest req) {
        User user = users.findByUsername(req.username()).orElseThrow(AuthService::invalidCredentials);
        if (!encoder.matches(req.password(), user.getPassword())) {
            throw invalidCredentials();
        }
        return new AuthResponse(jwt.generateToken(user.getUsername()));
    }

    private static ResponseStatusException invalidCredentials() {
        return new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Usuário ou senha inválidos");
    }
}
