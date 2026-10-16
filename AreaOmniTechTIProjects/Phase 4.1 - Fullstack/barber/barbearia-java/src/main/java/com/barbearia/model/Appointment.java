package com.barbearia.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;

@Entity
@Getter @Setter @NoArgsConstructor
public class Appointment {
    public enum Status { AGENDADO, CONCLUIDO, CANCELADO }

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(optional = false, fetch = FetchType.EAGER)
    private AppUser client;
    @ManyToOne(optional = false, fetch = FetchType.EAGER)
    private ServiceItem service;
    @Column(nullable = false)
    private LocalDate date;
    @Column(nullable = false)
    private LocalTime time;
    @Enumerated(EnumType.STRING)
    private Status status = Status.AGENDADO;

    public String getDateBr() { return date.format(DateTimeFormatter.ofPattern("dd/MM/yyyy")); }
}
