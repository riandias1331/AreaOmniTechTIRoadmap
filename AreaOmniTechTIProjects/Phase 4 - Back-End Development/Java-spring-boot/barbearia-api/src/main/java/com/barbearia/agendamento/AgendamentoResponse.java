package com.barbearia.agendamento;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record AgendamentoResponse(
        Long id,
        Long clienteId, String clienteNome,
        Long barbeiroId, String barbeiroNome,
        Long servicoId, String servicoNome,
        LocalDateTime inicio, LocalDateTime fim,
        BigDecimal preco,
        StatusAgendamento status,
        String observacao) {

    public static AgendamentoResponse from(Agendamento a) {
        return new AgendamentoResponse(
                a.getId(),
                a.getCliente().getId(), a.getCliente().getNome(),
                a.getBarbeiro().getId(), a.getBarbeiro().getNome(),
                a.getServico().getId(), a.getServico().getNome(),
                a.getInicio(), a.getFim(),
                a.getPreco(),
                a.getStatus(),
                a.getObservacao());
    }
}
