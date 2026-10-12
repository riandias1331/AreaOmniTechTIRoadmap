package com.example.crud.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * DTOs relacionados ao CRUD de produtos (MongoDB).
 */
public class ProductDtos {

    /** Payload para criar/atualizar um produto (o que o cliente ENVIA). */
    public record ProductRequest(
            @NotBlank(message = "O nome do produto é obrigatório")
            String nome,

            String descricao,

            @NotNull(message = "O preço é obrigatório")
            @DecimalMin(value = "0.0", inclusive = true, message = "O preço não pode ser negativo")
            BigDecimal preco,

            @NotNull(message = "A quantidade em estoque é obrigatória")
            @Min(value = 0, message = "A quantidade não pode ser negativa")
            Integer quantidadeEmEstoque
    ) {}

    /** Representação do produto retornada pela API (o que o cliente RECEBE). */
    public record ProductResponse(
            String id,
            String nome,
            String descricao,
            BigDecimal preco,
            Integer quantidadeEmEstoque,
            String criadoPor,
            LocalDateTime criadoEm,
            LocalDateTime atualizadoEm
    ) {}
}
