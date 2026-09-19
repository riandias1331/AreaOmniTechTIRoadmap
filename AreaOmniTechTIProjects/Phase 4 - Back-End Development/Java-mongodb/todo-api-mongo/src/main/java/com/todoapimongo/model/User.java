package com.todoapimongo.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

/**
 * @Document é o equivalente Mongo do @Entity do JPA: diz que essa
 * classe é uma "collection" (o nome equivalente a "tabela" no Mongo).
 *
 * Diferenças importantes vs a versão Postgres:
 * - @Id aqui é do pacote org.springframework.data (não jakarta.persistence)
 * - O id é String (ObjectId do Mongo), não Long autoincremento
 * - Não existe @OneToMany/@ManyToOne -- Mongo não tem JOIN nativo.
 *   A relação User -> Tasks é resolvida na aplicação (cada Task guarda
 *   o userId como uma string simples), não por uma FK gerenciada pelo banco.
 */
@Document(collection = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {

    @Id
    private String id;

    @Indexed(unique = true) // cria um índice único na collection -- equivalente ao "unique = true" do JPA
    private String username;

    private String password;

    @Indexed(unique = true)
    private String email;
}
