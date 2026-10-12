package com.todoapimongo.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

/**
 * Em vez de @ManyToOne com @JoinColumn (Postgres), aqui guardamos
 * simplesmente o "userId" como um campo String comum. É a aplicação
 * (no Service) quem garante que cada usuário só vê suas próprias
 * tasks -- o banco não impõe isso como faria uma FK relacional.
 *
 * Isso é o trade-off central do NoSQL: ganha-se flexibilidade e
 * performance de leitura, perde-se a garantia de integridade que o
 * banco relacional dá de graça.
 */
@Document(collection = "tasks")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Task {

    @Id
    private String id;

    private String title;

    private String description;

    private boolean completed;

    private LocalDateTime createdAt = LocalDateTime.now();

    @Indexed // índice simples (não único) -- acelera buscas por userId
    private String userId;
}
