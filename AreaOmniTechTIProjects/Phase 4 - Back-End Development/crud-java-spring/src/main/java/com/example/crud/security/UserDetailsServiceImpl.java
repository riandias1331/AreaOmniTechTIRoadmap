package com.example.crud.security;

import com.example.crud.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

/**
 * Implementação da interface UserDetailsService, exigida pelo Spring Security.
 *
 * Sempre que o Spring Security precisar carregar um usuário (por exemplo,
 * durante o login ou ao validar um token JWT), ele vai chamar loadUserByUsername(),
 * e nós buscamos esse usuário no PostgreSQL (Neon) através do UserRepository.
 */
@Service
@RequiredArgsConstructor // Lombok: gera um construtor com os campos "final" abaixo (injeção de dependência)
public class UserDetailsServiceImpl implements UserDetailsService {

    private final UserRepository userRepository;

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("Usuário não encontrado com e-mail: " + email));
    }
}
