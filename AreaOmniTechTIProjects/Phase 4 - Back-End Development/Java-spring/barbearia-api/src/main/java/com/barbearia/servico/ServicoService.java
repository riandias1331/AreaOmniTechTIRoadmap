package com.barbearia.servico;

import com.barbearia.exception.RecursoNaoEncontradoException;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ServicoService {

    private final ServicoRepository servicos;

    public ServicoService(ServicoRepository servicos) {
        this.servicos = servicos;
    }

    @Transactional(readOnly = true)
    public List<ServicoResponse> listarAtivos() {
        return servicos.findByAtivoTrueOrderByNome().stream().map(ServicoResponse::from).toList();
    }

    @Transactional
    public ServicoResponse criar(ServicoRequest req) {
        Servico servico = new Servico(req.nome().trim(), req.descricao(), req.duracaoMinutos(), req.preco());
        return ServicoResponse.from(servicos.save(servico));
    }

    @Transactional
    public ServicoResponse atualizar(Long id, ServicoRequest req) {
        Servico servico = buscarAtivo(id);
        servico.atualizar(req.nome().trim(), req.descricao(), req.duracaoMinutos(), req.preco());
        return ServicoResponse.from(servico);
    }

    /** Desativação lógica: agendamentos antigos continuam referenciando o serviço. */
    @Transactional
    public void desativar(Long id) {
        buscarAtivo(id).setAtivo(false);
    }

    private Servico buscarAtivo(Long id) {
        return servicos.findById(id)
                .filter(Servico::isAtivo)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Serviço não encontrado"));
    }
}
