package com.todoapi.security;

import com.todoapi.repository.UserRepository;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.lang.NonNull;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Collections;

/**
 * Este filtro roda ANTES de cada requisição chegar no Controller.
 * Fluxo:
 * 1. Lê o header "Authorization: Bearer <token>"
 * 2. Extrai o username do token
 * 3. Se válido, registra o usuário como "autenticado" no contexto do
 *    Spring Security para essa requisição (SecurityContextHolder)
 * 4. Se não houver token ou for inválido, a requisição segue sem
 *    autenticação -- e quem decide se bloqueia é o SecurityConfig.
 */
@Component
@RequiredArgsConstructor // Lombok: gera construtor com os campos "final" abaixo (injeção de dependência)
public class JwtFilter extends OncePerRequestFilter {

    private final JwtUtil jwtUtil;
    private final UserRepository userRepository;

    @Override
    protected void doFilterInternal(
            @NonNull HttpServletRequest request,
            @NonNull HttpServletResponse response,
            @NonNull FilterChain filterChain
    ) throws ServletException, IOException {

        String authHeader = request.getHeader("Authorization");

        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            filterChain.doFilter(request, response); // sem token, segue o fluxo
            return;
        }

        String token = authHeader.substring(7); // remove "Bearer "
        String username = jwtUtil.extractUsername(token);

        if (username != null && SecurityContextHolder.getContext().getAuthentication() == null) {
            var userOpt = userRepository.findByUsername(username);

            if (userOpt.isPresent() && jwtUtil.isTokenValid(token, username)) {
                var authToken = new UsernamePasswordAuthenticationToken(
                        username, null, Collections.emptyList()
                );
                authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                SecurityContextHolder.getContext().setAuthentication(authToken);
            }
        }

        filterChain.doFilter(request, response);
    }
}
