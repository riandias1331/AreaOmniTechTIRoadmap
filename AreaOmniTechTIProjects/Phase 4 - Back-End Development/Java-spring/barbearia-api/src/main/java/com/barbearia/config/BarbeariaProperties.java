package com.barbearia.config;

import java.time.DayOfWeek;
import java.time.LocalTime;
import java.time.ZoneId;
import java.util.Set;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.boot.context.properties.bind.DefaultValue;

/** Regras de funcionamento da barbearia, configuráveis em application.yml (prefixo "barbearia"). */
@ConfigurationProperties(prefix = "barbearia")
public record BarbeariaProperties(
        @DefaultValue("09:00") LocalTime abertura,
        @DefaultValue("19:00") LocalTime fechamento,
        @DefaultValue("30") int passoMinutos,
        @DefaultValue("SUNDAY") Set<DayOfWeek> diasFechados,
        @DefaultValue("60") int antecedenciaMaximaDias,
        @DefaultValue("2") int antecedenciaMinimaCancelamentoHoras,
        @DefaultValue("America/Sao_Paulo") ZoneId fusoHorario) {
}
