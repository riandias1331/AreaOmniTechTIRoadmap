package com.barbearia.agendamento;

import jakarta.validation.constraints.NotNull;

public record StatusRequest(@NotNull StatusAgendamento status) {
}
