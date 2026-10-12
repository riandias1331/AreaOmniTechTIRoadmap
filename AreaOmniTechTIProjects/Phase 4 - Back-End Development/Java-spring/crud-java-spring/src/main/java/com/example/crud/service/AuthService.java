package com.example.crud.service;

import com.example.crud.dto.AuthDtos.AuthResponse;
import com.example.crud.dto.AuthDtos.LoginRequest;
import com.example.crud.dto.AuthDtos.RegisterRequest;
import com.example.crud.exception.BusinessException;
import com.example.crud.model.User;
import com.example.crud.repository.UserRepository;
import com.example.crud.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

/**
 * Regras de negócio para registro e login de usuários.
 * Interage com o PostgreSQL (Neon) através do UserRepository.
 */
@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    /** Cria um novo usuário e já devolve um token JWT (login automático após registro). */
    public AuthResponse registrar(RegisterRequest request) {
        if (userRepository.existsByEmail(request.email())) {
            throw new BusinessException("Já existe um usuário cadastrado com este e-mail");
        }

        User novoUsuario = User.builder()
                .nome(request.nome())
                .email(request.email())
                // NUNCA salvamos a senha em texto puro — sempre com hash (BCrypt)
                .senha(passwordEncoder.encode(request.senha()))
                .role(User.Role.USER)
                .build();

        userRepository.save(novoUsuario);

        String token = jwtService.gerarToken(novoUsuario);
        return new AuthResponse(token, novoUsuario.getNome(), novoUsuario.getEmail());
    }

    /** Autentica um usuário existente e devolve um token JWT em caso de sucesso. */
    public AuthResponse login(LoginRequest request) {
        // O AuthenticationManager já verifica e-mail + senha (comparando o hash via PasswordEncoder).
        // Se as credenciais forem inválidas, ele lança BadCredentialsException automaticamente,
        // que é tratada pelo GlobalExceptionHandler.
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.email(), request.senha())
        );

        User usuario = userRepository.findByEmail(request.email())
                .orElseThrow(() -> new BusinessException("Usuário não encontrado"));

        String token = jwtService.gerarToken(usuario);
        return new AuthResponse(token, usuario.getNome(), usuario.getEmail());
    }
}
