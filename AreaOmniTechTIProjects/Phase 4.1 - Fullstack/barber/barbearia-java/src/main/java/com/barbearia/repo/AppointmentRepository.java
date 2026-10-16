package com.barbearia.repo;

import com.barbearia.model.AppUser;
import com.barbearia.model.Appointment;
import com.barbearia.model.Appointment.Status;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    List<Appointment> findByClientOrderByDateDescTimeDesc(AppUser client);
    List<Appointment> findAllByOrderByDateAscTimeAsc();
    List<Appointment> findByDateAndStatusNot(LocalDate date, Status status);
}
