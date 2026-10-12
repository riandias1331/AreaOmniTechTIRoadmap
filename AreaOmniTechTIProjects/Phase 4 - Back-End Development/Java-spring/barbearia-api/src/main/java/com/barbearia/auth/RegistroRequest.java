package com.barbearia.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record RegistroRequest(
        @NotBlank @Size(max = 120) String nome,
        @NotBlank @Email @Size(max = 160) String email,
        // BCrypt considera no máximo 72 bytes
        @NotBlank @Size(min = 8, max = 72) String senha,
        @Pattern(regexp = "^\\+?[0-9() \\-]{8,20}$", message = "telefone inválido") String telefone) {
}
