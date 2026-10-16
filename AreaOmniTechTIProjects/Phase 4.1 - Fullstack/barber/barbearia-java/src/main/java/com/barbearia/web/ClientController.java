package com.barbearia.web;

import com.barbearia.model.Appointment;
import com.barbearia.repo.*;
import com.barbearia.service.AppointmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;
import java.security.Principal;
import java.time.LocalDate;
import java.time.LocalTime;

@Controller
@RequiredArgsConstructor
public class ClientController {
    private final AppointmentService service;
    private final AppointmentRepository appointments;
    private final ServiceRepository services;
    private final UserRepository users;

    @GetMapping("/")
    String booking(@RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date, Model model) {
        LocalDate today = service.today();
        LocalDate d = (date == null || date.isBefore(today)) ? today : date;
        model.addAttribute("today", today);
        model.addAttribute("date", d);
        model.addAttribute("services", services.findAll());
        model.addAttribute("slots", service.freeSlots(d));
        return "booking";
    }

    @PostMapping("/agendar")
    String book(@RequestParam Long serviceId,
                @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
                @RequestParam @DateTimeFormat(pattern = "HH:mm") LocalTime time,
                Principal principal, RedirectAttributes ra) {
        try {
            service.book(users.findByEmail(principal.getName()).orElseThrow(), serviceId, date, time);
            ra.addFlashAttribute("ok", "Horário agendado com sucesso!");
            return "redirect:/meus";
        } catch (IllegalArgumentException e) {
            ra.addFlashAttribute("error", e.getMessage());
            return "redirect:/?date=" + date;
        }
    }

    @GetMapping("/meus")
    String mine(Principal principal, Model model) {
        var user = users.findByEmail(principal.getName()).orElseThrow();
        model.addAttribute("list", appointments.findByClientOrderByDateDescTimeDesc(user));
        return "my";
    }

    @PostMapping("/meus/{id}/cancelar")
    String cancel(@PathVariable Long id, Principal principal) {
        appointments.findById(id)
                .filter(a -> a.getClient().getEmail().equals(principal.getName()))
                .ifPresent(a -> { a.setStatus(Appointment.Status.CANCELADO); appointments.save(a); });
        return "redirect:/meus";
    }
}
