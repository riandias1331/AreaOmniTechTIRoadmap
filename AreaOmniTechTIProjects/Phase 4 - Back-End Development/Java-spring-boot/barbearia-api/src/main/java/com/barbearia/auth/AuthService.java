package com.barbearia.auth;

import com.barbearia.exception.ConflitoException;
import com.barbearia.security.JwtService;
import com.barbearia.usuario.Papel;
import com.barbearia.usuario.Usuario;
import com.barbearia.usuario.UsuarioRepository;
import com.barbearia.usuario.UsuarioResponse;
import java.time.Instant;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UsuarioRepository usuarios;
    private final PasswordEncoder encoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public AuthService(UsuarioRepository usuarios, PasswordEncoder encoder,
                       AuthenticationManager authenticationManager, JwtService jwtService) {
        this.usuarios = usuarios;
        this.encoder = encoder;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }

    /** Auto-cadastro: sempre cria um CLIENTE. Barbeiros e admins só são criados por um ADMIN. */
    @Transactional
    public UsuarioResponse registrar(RegistroRequest req) {
        String email = Usuario.normalizarEmail(req.email());
        if (usuarios.existsByEmail(email)) {
            throw new ConflitoException("E-mail já cadastrado");
        }
        Usuario cliente = new Usuario(req.nome().trim(), email, encoder.encode(req.senha()), req.telefone(), Papel.CLIENTE);
        return UsuarioResponse.from(usuarios.save(cliente));
    }

    public TokenResponse login(LoginRequest req) {
        Authentication auth = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(Usuario.normalizarEmail(req.email()), req.senha()));
        Usuario usuario = (Usuario) auth.getPrincipal();
        return new TokenResponse(jwtService.gerar(usuario), "Bearer", Instant.now().plus(jwtService.getValidade()));
    }
}
