package com.barbearia.config;

import com.barbearia.model.*;
import com.barbearia.repo.*;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.math.BigDecimal;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {
    private final UserRepository users;
    private final ServiceRepository services;
    private final PasswordEncoder encoder;
    @Value("${app.admin.email}") private String adminEmail;
    @Value("${app.admin.password}") private String adminPassword;

    @Override
    public void run(String... args) {
        String email = adminEmail.trim().toLowerCase();
        if (!users.existsByEmail(email)) {
            AppUser admin = new AppUser();
            admin.setName("Admin");
            admin.setEmail(email);
            admin.setPassword(encoder.encode(adminPassword));
            admin.setRole(AppUser.Role.ADMIN);
            users.save(admin);
        }
        if (services.count() == 0) {
            services.saveAll(List.of(
                    new ServiceItem(null, "Corte", new BigDecimal("40.00"), 30),
                    new ServiceItem(null, "Barba", new BigDecimal("30.00"), 30),
                    new ServiceItem(null, "Corte + Barba", new BigDecimal("65.00"), 60)));
        }
    }
}
