package com.barbearia.agendamento;

import com.barbearia.usuario.Usuario;
import jakarta.validation.Valid;
import java.net.URI;
import java.time.LocalDate;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/agendamentos")
public class AgendamentoController {

    private final AgendamentoService service;

    public AgendamentoController(AgendamentoService service) {
        this.service = service;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('CLIENTE', 'ADMIN')")
    public ResponseEntity<AgendamentoResponse> criar(@Valid @RequestBody AgendamentoRequest req,
                                                     @AuthenticationPrincipal Usuario autor) {
        AgendamentoResponse criado = service.criar(req, autor);
        return ResponseEntity.created(URI.create("/api/agendamentos/" + criado.id())).body(criado);
    }

    /** Cliente vê só os seus, barbeiro vê só a própria agenda, admin vê tudo e pode filtrar. */
    @GetMapping
    public Page<AgendamentoResponse> listar(
            @RequestParam(required = false) Long barbeiroId,
            @RequestParam(required = false) Long clienteId,
            @RequestParam(required = false) StatusAgendamento status,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate de,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate ate,
            @PageableDefault(size = 20, sort = "inicio") Pageable pageable,
            @AuthenticationPrincipal Usuario autor) {
        return service.listar(barbeiroId, clienteId, status, de, ate, pageable, autor);
    }

    @GetMapping("/disponibilidade")
    public DisponibilidadeResponse disponibilidade(
            @RequestParam Long barbeiroId,
            @RequestParam Long servicoId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate data) {
        return service.disponibilidade(barbeiroId, servicoId, data);
    }

    @GetMapping("/{id}")
    public AgendamentoResponse buscar(@PathVariable Long id, @AuthenticationPrincipal Usuario autor) {
        return service.buscar(id, autor);
    }

    @PatchMapping("/{id}/cancelar")
    public AgendamentoResponse cancelar(@PathVariable Long id, @AuthenticationPrincipal Usuario autor) {
        return service.cancelar(id, autor);
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('ADMIN', 'BARBEIRO')")
    public AgendamentoResponse atualizarStatus(@PathVariable Long id, @Valid @RequestBody StatusRequest req,
                                               @AuthenticationPrincipal Usuario autor) {
        return service.atualizarStatus(id, req.status(), autor);
    }
}
