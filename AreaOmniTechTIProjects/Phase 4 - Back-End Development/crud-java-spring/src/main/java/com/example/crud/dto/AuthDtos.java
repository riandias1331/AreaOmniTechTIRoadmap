package com.example.crud.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * Agrupamos aqui os DTOs (Data Transfer Objects) relacionados à autenticação.
 * DTOs existem para não expormos diretamente nossas entidades (User, Product)
 * na API — evitamos vazar campos sensíveis (como a senha) e desacoplamos o
 * "contrato" da API do modelo interno do banco.
 *
 * Usamos "record" (recurso do Java 16+) porque são DTOs imutáveis e sem
 * necessidade de lógica extra — o record já gera construtor, getters, equals,
 * hashCode e toString automaticamente.
 */
public class AuthDtos {

    /** Dados enviados para criar uma nova conta. */
    public record RegisterRequest(
            @NotBlank(message = "O nome é obrigatório")
            String nome,

            @NotBlank(message = "O e-mail é obrigatório")
            @Email(message = "E-mail inválido")
            String email,

            @NotBlank(message = "A senha é obrigatória")
            @Size(min = 6, message = "A senha deve ter no mínimo 6 caracteres")
            String senha
    ) {}

    /** Dados enviados para fazer login. */
    public record LoginRequest(
            @NotBlank(message = "O e-mail é obrigatório")
            @Email(message = "E-mail inválido")
            String email,

            @NotBlank(message = "A senha é obrigatória")
            String senha
    ) {}

    /** Resposta devolvida após login/registro bem-sucedido, contendo o token JWT. */
    public record AuthResponse(
            String token,
            String tipo, // sempre "Bearer"
            String nome,
            String email
    ) {
        public AuthResponse(String token, String nome, String email) {
            this(token, "Bearer", nome, email);
        }
    }
}
