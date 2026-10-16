package com.barbearia.agendamento;

import com.barbearia.config.BarbeariaProperties;
import com.barbearia.exception.ConflitoException;
import com.barbearia.exception.RecursoNaoEncontradoException;
import com.barbearia.exception.RegraNegocioException;
import com.barbearia.servico.Servico;
import com.barbearia.servico.ServicoRepository;
import com.barbearia.usuario.Papel;
import com.barbearia.usuario.Usuario;
import com.barbearia.usuario.UsuarioRepository;
import java.time.Clock;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AgendamentoService {

    private final AgendamentoRepository agendamentos;
    private final UsuarioRepository usuarios;
    private final ServicoRepository servicos;
    private final BarbeariaProperties props;
    private final Clock clock;

    public AgendamentoService(AgendamentoRepository agendamentos, UsuarioRepository usuarios,
                              ServicoRepository servicos, BarbeariaProperties props, Clock clock) {
        this.agendamentos = agendamentos;
        this.usuarios = usuarios;
        this.servicos = servicos;
        this.props = props;
        this.clock = clock;
    }

    @Transactional
    public AgendamentoResponse criar(AgendamentoRequest req, Usuario autor) {
        Usuario cliente = resolverCliente(req, autor);

        // Lock na linha do barbeiro: duas requisições simultâneas para o mesmo barbeiro são
        // processadas em fila, então a checagem de conflito abaixo não sofre condição de corrida.
        Usuario barbeiro = usuarios.findByIdForUpdate(req.barbeiroId())
                .filter(u -> u.getPapel() == Papel.BARBEIRO && u.isAtivo())
                .orElseThrow(() -> new RecursoNaoEncontradoException("Barbeiro não encontrado"));
        Servico servico = servicos.findById(req.servicoId())
                .filter(Servico::isAtivo)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Serviço não encontrado"));

        LocalDateTime inicio = req.inicio();
        LocalDateTime fim = inicio.plusMinutes(servico.getDuracaoMinutos());
        validarJanela(inicio, fim);

        if (agendamentos.existeConflitoDoBarbeiro(barbeiro.getId(), inicio, fim)) {
            throw new ConflitoException("O barbeiro já possui um agendamento neste horário");
        }
        if (agendamentos.existeConflitoDoCliente(cliente.getId(), inicio, fim)) {
            throw new ConflitoException("O cliente já possui um agendamento neste horário");
        }

        Agendamento agendamento = new Agendamento(cliente, barbeiro, servico, inicio, fim, req.observacao());
        return AgendamentoResponse.from(agendamentos.save(agendamento));
    }

    @Transactional(readOnly = true)
    public Page<AgendamentoResponse> listar(Long barbeiroId, Long clienteId, StatusAgendamento status,
                                            LocalDate de, LocalDate ate, Pageable pageable, Usuario autor) {
        // Quem não é admin só enxerga os próprios agendamentos, independente do filtro enviado.
        if (autor.getPapel() == Papel.CLIENTE) {
            clienteId = autor.getId();
        } else if (autor.getPapel() == Papel.BARBEIRO) {
            barbeiroId = autor.getId();
        }
        LocalDate inicioPeriodo = de != null ? de : LocalDate.now(clock);
        LocalDate fimPeriodo = ate != null ? ate : inicioPeriodo.plusDays(30);
        if (fimPeriodo.isBefore(inicioPeriodo)) {
            throw new RegraNegocioException("A data final deve ser igual ou posterior à data inicial");
        }

        Specification<Agendamento> spec = Specification.allOf(
                AgendamentoSpecs.doBarbeiro(barbeiroId),
                AgendamentoSpecs.doCliente(clienteId),
                AgendamentoSpecs.comStatus(status),
                AgendamentoSpecs.comInicioEntre(inicioPeriodo.atStartOfDay(), fimPeriodo.plusDays(1).atStartOfDay()));
        return agendamentos.findAll(spec, pageable).map(AgendamentoResponse::from);
    }

    @Transactional(readOnly = true)
    public AgendamentoResponse buscar(Long id, Usuario autor) {
        return AgendamentoResponse.from(buscarComPermissao(id, autor));
    }

    @Transactional
    public AgendamentoResponse cancelar(Long id, Usuario autor) {
        Agendamento agendamento = buscarComPermissao(id, autor);
        if (!agendamento.getStatus().ativo()) {
            throw new RegraNegocioException("Só é possível cancelar agendamentos agendados ou confirmados");
        }
        if (autor.getPapel() == Papel.CLIENTE) {
            LocalDateTime limite = LocalDateTime.now(clock).plusHours(props.antecedenciaMinimaCancelamentoHoras());
            if (limite.isAfter(agendamento.getInicio())) {
                throw new RegraNegocioException("Cancelamento exige antecedência mínima de "
                        + props.antecedenciaMinimaCancelamentoHoras() + " hora(s)");
            }
        }
        agendamento.setStatus(StatusAgendamento.CANCELADO);
        return AgendamentoResponse.from(agendamento);
    }

    @Transactional
    public AgendamentoResponse atualizarStatus(Long id, StatusAgendamento novo, Usuario autor) {
        Agendamento agendamento = buscarComPermissao(id, autor);
        if (!agendamento.getStatus().podeIrPara(novo)) {
            throw new RegraNegocioException(
                    "Transição inválida: " + agendamento.getStatus() + " -> " + novo);
        }
        agendamento.setStatus(novo);
        return AgendamentoResponse.from(agendamento);
    }

    /** Horários de início livres para o barbeiro e o serviço escolhidos, em um dia. */
    @Transactional(readOnly = true)
    public DisponibilidadeResponse disponibilidade(Long barbeiroId, Long servicoId, LocalDate data) {
        Usuario barbeiro = usuarios.findById(barbeiroId)
                .filter(u -> u.getPapel() == Papel.BARBEIRO && u.isAtivo())
                .orElseThrow(() -> new RecursoNaoEncontradoException("Barbeiro não encontrado"));
        Servico servico = servicos.findById(servicoId)
                .filter(Servico::isAtivo)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Serviço não encontrado"));

        List<LocalTime> livres = new ArrayList<>();
        LocalDateTime agora = LocalDateTime.now(clock);
        LocalDate hoje = agora.toLocalDate();
        boolean dataValida = !diaFechado(data) && !data.isBefore(hoje)
                && !data.isAfter(hoje.plusDays(props.antecedenciaMaximaDias()));

        if (dataValida) {
            List<Agendamento> ocupados = agendamentos.ativosDoBarbeiroNoPeriodo(
                    barbeiro.getId(), data.atStartOfDay(), data.plusDays(1).atStartOfDay());
            LocalDateTime limite = data.atTime(props.fechamento());
            for (LocalDateTime inicio = data.atTime(props.abertura());
                 !inicio.plusMinutes(servico.getDuracaoMinutos()).isAfter(limite);
                 inicio = inicio.plusMinutes(props.passoMinutos())) {
                LocalDateTime fim = inicio.plusMinutes(servico.getDuracaoMinutos());
                LocalDateTime candidatoInicio = inicio;
                boolean ocupado = ocupados.stream()
                        .anyMatch(a -> a.getInicio().isBefore(fim) && a.getFim().isAfter(candidatoInicio));
                if (inicio.isAfter(agora) && !ocupado) {
                    livres.add(inicio.toLocalTime());
                }
            }
        }
        return new DisponibilidadeResponse(barbeiro.getId(), servico.getId(), data, livres);
    }

    // ---------- regras auxiliares ----------

    private Usuario resolverCliente(AgendamentoRequest req, Usuario autor) {
        if (autor.getPapel() == Papel.CLIENTE) {
            return autor;
        }
        if (req.clienteId() == null) {
            throw new RegraNegocioException("Informe o clienteId para agendar em nome de um cliente");
        }
        return usuarios.findById(req.clienteId())
                .filter(u -> u.getPapel() == Papel.CLIENTE && u.isAtivo())
                .orElseThrow(() -> new RecursoNaoEncontradoException("Cliente não encontrado"));
    }

    private void validarJanela(LocalDateTime inicio, LocalDateTime fim) {
        LocalDateTime agora = LocalDateTime.now(clock);

        if (inicio.getSecond() != 0 || inicio.getNano() != 0 || inicio.getMinute() % props.passoMinutos() != 0) {
            throw new RegraNegocioException(
                    "O horário deve ser múltiplo de " + props.passoMinutos() + " minutos (ex.: 10:00, 10:30)");
        }
        if (!inicio.isAfter(agora)) {
            throw new RegraNegocioException("O horário deve estar no futuro");
        }
        if (inicio.toLocalDate().isAfter(agora.toLocalDate().plusDays(props.antecedenciaMaximaDias()))) {
            throw new RegraNegocioException("Agendamentos só podem ser feitos com até "
                    + props.antecedenciaMaximaDias() + " dias de antecedência");
        }
        if (diaFechado(inicio.toLocalDate())) {
            throw new RegraNegocioException("A barbearia não funciona neste dia da semana");
        }
        LocalDateTime abertura = inicio.toLocalDate().atTime(props.abertura());
        LocalDateTime fechamento = inicio.toLocalDate().atTime(props.fechamento());
        if (inicio.isBefore(abertura) || fim.isAfter(fechamento)) {
            throw new RegraNegocioException("Fora do expediente (" + props.abertura() + " às " + props.fechamento() + ")");
        }
    }

    private boolean diaFechado(LocalDate data) {
        return props.diasFechados().contains(data.getDayOfWeek());
    }

    /** Devolve 404 (e não 403) quando o agendamento é de outra pessoa, para não revelar que ele existe. */
    private Agendamento buscarComPermissao(Long id, Usuario autor) {
        Agendamento agendamento = agendamentos.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Agendamento não encontrado"));
        boolean permitido = switch (autor.getPapel()) {
            case ADMIN -> true;
            case CLIENTE -> agendamento.getCliente().getId().equals(autor.getId());
            case BARBEIRO -> agendamento.getBarbeiro().getId().equals(autor.getId());
        };
        if (!permitido) {
            throw new RecursoNaoEncontradoException("Agendamento não encontrado");
        }
        return agendamento;
    }
}
