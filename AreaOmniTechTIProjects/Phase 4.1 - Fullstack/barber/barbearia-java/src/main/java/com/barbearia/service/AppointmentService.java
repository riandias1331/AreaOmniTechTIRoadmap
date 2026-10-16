package com.barbearia.service;

import com.barbearia.model.*;
import com.barbearia.model.Appointment.Status;
import com.barbearia.repo.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.*;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AppointmentService {
    public static final ZoneId ZONE = ZoneId.of("America/Sao_Paulo");
    private static final LocalTime OPEN = LocalTime.of(9, 0), CLOSE = LocalTime.of(18, 0);

    private final AppointmentRepository appointments;
    private final ServiceRepository services;

    public LocalDate today() { return LocalDate.now(ZONE); }

    /** Horários livres de 30 em 30 min, entre 09:00 e 17:30, que ainda não passaram. */
    public List<LocalTime> freeSlots(LocalDate date) {
        Set<LocalTime> taken = appointments.findByDateAndStatusNot(date, Status.CANCELADO)
                .stream().map(Appointment::getTime).collect(Collectors.toSet());
        LocalDateTime now = LocalDateTime.now(ZONE);
        List<LocalTime> free = new ArrayList<>();
        for (LocalTime t = OPEN; t.isBefore(CLOSE); t = t.plusMinutes(30)) {
            if (!taken.contains(t) && LocalDateTime.of(date, t).isAfter(now)) free.add(t);
        }
        return free;
    }

    @Transactional
    public void book(AppUser client, Long serviceId, LocalDate date, LocalTime time) {
        if (!freeSlots(date).contains(time)) throw new IllegalArgumentException("Esse horário não está mais disponível");
        ServiceItem service = services.findById(serviceId)
                .orElseThrow(() -> new IllegalArgumentException("Serviço não encontrado"));
        Appointment a = new Appointment();
        a.setClient(client);
        a.setService(service);
        a.setDate(date);
        a.setTime(time);
        appointments.save(a);
    }
}
