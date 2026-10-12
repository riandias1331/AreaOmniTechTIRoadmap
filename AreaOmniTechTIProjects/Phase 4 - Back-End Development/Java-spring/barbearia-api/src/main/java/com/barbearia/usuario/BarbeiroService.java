package com.barbearia.usuario;

import com.barbearia.exception.ConflitoException;
import com.barbearia.exception.RecursoNaoEncontradoException;
import java.util.List;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class BarbeiroService {

    private final UsuarioRepository usuarios;
    private final PasswordEncoder encoder;

    public BarbeiroService(UsuarioRepository usuarios, PasswordEncoder encoder) {
        this.usuarios = usuarios;
        this.encoder = encoder;
    }

    @Transactional
    public UsuarioResponse criar(BarbeiroRequest req) {
        String email = Usuario.normalizarEmail(req.email());
        if (usuarios.existsByEmail(email)) {
            throw new ConflitoException("E-mail já cadastrado");
        }
        Usuario barbeiro = new Usuario(req.nome().trim(), email, encoder.encode(req.senha()), req.telefone(), Papel.BARBEIRO);
        return UsuarioResponse.from(usuarios.save(barbeiro));
    }

    @Transactional(readOnly = true)
    public List<UsuarioResponse> listarAtivos() {
        return usuarios.findByPapelAndAtivoTrueOrderByNome(Papel.BARBEIRO).stream()
                .map(UsuarioResponse::from)
                .toList();
    }

    /** Desativação lógica: preserva o histórico de agendamentos. */
    @Transactional
    public void desativar(Long id) {
        Usuario barbeiro = usuarios.findById(id)
                .filter(u -> u.getPapel() == Papel.BARBEIRO)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Barbeiro não encontrado"));
        barbeiro.setAtivo(false);
    }
}
