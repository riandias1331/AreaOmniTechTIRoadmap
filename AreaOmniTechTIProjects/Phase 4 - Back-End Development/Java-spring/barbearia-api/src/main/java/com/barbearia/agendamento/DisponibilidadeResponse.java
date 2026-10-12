package com.barbearia.agendamento;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

public record DisponibilidadeResponse(Long barbeiroId, Long servicoId, LocalDate data, List<LocalTime> horarios) {
}
