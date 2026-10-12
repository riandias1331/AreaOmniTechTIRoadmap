package com.example.crud.repository;

import com.example.crud.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

/**
 * Repository do Spring Data JPA para a entidade User.
 *
 * Ao estender JpaRepository, já ganhamos "de graça" métodos como:
 * save(), findById(), findAll(), deleteById(), etc.
 *
 * O Spring Data também permite criar consultas apenas pelo NOME do método,
 * sem escrever SQL — é o que fazemos abaixo com findByEmail().
 */
public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);
}
