package com.barbearia.agendamento;

import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.LocalDateTime;

/**
 * @param clienteId só é usado quando um ADMIN agenda em nome de um cliente; clientes agendam sempre para si.
 */
public record AgendamentoRequest(
        @NotNull Long barbeiroId,
        @NotNull Long servicoId,
        @NotNull @Future LocalDateTime inicio,
        @Size(max = 300) String observacao,
        Long clienteId) {
}
