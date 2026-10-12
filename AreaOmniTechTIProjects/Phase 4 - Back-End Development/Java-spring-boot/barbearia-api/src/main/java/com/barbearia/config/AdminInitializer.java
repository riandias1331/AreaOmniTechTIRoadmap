package com.barbearia.config;

import com.barbearia.usuario.Papel;
import com.barbearia.usuario.Usuario;
import com.barbearia.usuario.UsuarioRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/** Cria o administrador inicial a partir de variáveis de ambiente (nada de senha no código). */
@Component
public class AdminInitializer implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(AdminInitializer.class);

    private final UsuarioRepository usuarios;
    private final PasswordEncoder encoder;
    private final String nome;
    private final String email;
    private final String senha;

    public AdminInitializer(UsuarioRepository usuarios, PasswordEncoder encoder,
                            @Value("${app.admin.nome:Administrador}") String nome,
                            @Value("${app.admin.email:}") String email,
                            @Value("${app.admin.senha:}") String senha) {
        this.usuarios = usuarios;
        this.encoder = encoder;
        this.nome = nome;
        this.email = email;
        this.senha = senha;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (email.isBlank() || senha.isBlank()) {
            log.info("ADMIN_EMAIL/ADMIN_PASSWORD não definidos: nenhum administrador será criado.");
            return;
        }
        if (senha.length() < 8) {
            throw new IllegalStateException("ADMIN_PASSWORD deve ter pelo menos 8 caracteres.");
        }
        String emailNormalizado = Usuario.normalizarEmail(email);
        if (usuarios.existsByEmail(emailNormalizado)) {
            return;
        }
        usuarios.save(new Usuario(nome, emailNormalizado, encoder.encode(senha), null, Papel.ADMIN));
        log.info("Administrador inicial criado: {}", emailNormalizado);
    }
}
