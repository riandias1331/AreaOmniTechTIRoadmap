package com.todoapi.repository;

import com.todoapi.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

/**
 * JpaRepository<User, Long> já te dá de graça: save(), findById(),
 * findAll(), deleteById(), etc. Você não escreve SQL nenhum pra isso.
 *
 * Os métodos abaixo são "query methods": o Spring lê o NOME do método
 * e gera o SQL automaticamente. "findByUsername" -> SELECT * FROM users
 * WHERE username = ?
 */
public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByUsername(String username);

    boolean existsByUsername(String username);

    boolean existsByEmail(String email);
}
