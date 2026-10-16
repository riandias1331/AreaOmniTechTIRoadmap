package com.barbearia.web;

import com.barbearia.model.AppUser;
import com.barbearia.repo.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
@RequiredArgsConstructor
public class AuthController {
    private final UserRepository users;
    private final PasswordEncoder encoder;

    @GetMapping("/login")
    String login() { return "login"; }

    @GetMapping("/register")
    String registerForm() { return "register"; }

    @PostMapping("/register")
    String register(@RequestParam String name, @RequestParam String email,
                    @RequestParam String password, Model model) {
        String mail = email.trim().toLowerCase();
        if (name.isBlank() || password.length() < 6) {
            model.addAttribute("error", "Informe o nome e uma senha com no mínimo 6 caracteres");
            return "register";
        }
        if (users.existsByEmail(mail)) {
            model.addAttribute("error", "E-mail já cadastrado");
            return "register";
        }
        AppUser u = new AppUser();
        u.setName(name.trim());
        u.setEmail(mail);
        u.setPassword(encoder.encode(password));
        users.save(u);
        return "redirect:/login?registered";
    }
}
