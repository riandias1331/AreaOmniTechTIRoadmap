package com.todoapi.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

/**
 * @Entity diz ao Spring/JPA: "essa classe é uma tabela no banco".
 * @Table define o nome real da tabela (sem isso, usaria "user" -> palavra
 * reservada no Postgres, então damos um nome explícito).
 */
@Entity
@Table(name = "users")
@Data               // Lombok: gera getters, setters, toString, equals/hashCode
@NoArgsConstructor   // Lombok: gera construtor vazio (JPA exige um)
@AllArgsConstructor  // Lombok: gera construtor com todos os campos
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // banco gera o ID (auto-increment)
    private Long id;

    @Column(nullable = false, unique = true)
    private String username;

    @Column(nullable = false)
    private String password; // armazenada como HASH, nunca em texto puro

    @Column(nullable = false, unique = true)
    private String email;

    // Um usuário tem várias tarefas. "mappedBy" indica que a Task é
    // quem guarda a chave estrangeira (dono do relacionamento).
    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Task> tasks = new ArrayList<>();
}
