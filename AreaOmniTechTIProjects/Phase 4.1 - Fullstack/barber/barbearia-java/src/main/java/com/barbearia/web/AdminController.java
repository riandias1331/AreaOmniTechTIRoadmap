package com.barbearia.web;

import com.barbearia.model.*;
import com.barbearia.repo.*;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

@Controller
@RequestMapping("/admin")
@RequiredArgsConstructor
public class AdminController {
    private final AppointmentRepository appointments;
    private final ServiceRepository services;

    @GetMapping
    String panel(@RequestParam(required = false) Long edit, Model model) {
        model.addAttribute("appointments", appointments.findAllByOrderByDateAscTimeAsc());
        model.addAttribute("services", services.findAll());
        model.addAttribute("edit", edit == null ? null : services.findById(edit).orElse(null));
        return "admin";
    }

    @PostMapping("/agendamentos/{id}/status")
    String status(@PathVariable Long id, @RequestParam Appointment.Status status) {
        appointments.findById(id).ifPresent(a -> { a.setStatus(status); appointments.save(a); });
        return "redirect:/admin";
    }

    @PostMapping("/servicos")
    String save(@ModelAttribute ServiceItem item, RedirectAttributes ra) {
        if (item.getName() == null || item.getName().isBlank() || item.getPrice() == null || item.getPrice().signum() < 0) {
            ra.addFlashAttribute("error", "Informe nome e preço válidos");
        } else {
            services.save(item);
        }
        return "redirect:/admin";
    }

    @PostMapping("/servicos/{id}/excluir")
    String delete(@PathVariable Long id, RedirectAttributes ra) {
        try {
            services.deleteById(id);
            services.flush();
        } catch (DataIntegrityViolationException e) {
            ra.addFlashAttribute("error", "Este serviço já possui agendamentos e não pode ser excluído");
        }
        return "redirect:/admin";
    }
}
