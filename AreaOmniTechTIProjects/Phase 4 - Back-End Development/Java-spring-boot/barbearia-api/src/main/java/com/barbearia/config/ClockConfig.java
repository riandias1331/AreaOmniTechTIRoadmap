package com.barbearia.config;

import java.time.Clock;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class ClockConfig {

    /** Relógio injetável: facilita testes e garante o fuso horário da barbearia. */
    @Bean
    Clock clock(BarbeariaProperties props) {
        return Clock.system(props.fusoHorario());
    }
}
