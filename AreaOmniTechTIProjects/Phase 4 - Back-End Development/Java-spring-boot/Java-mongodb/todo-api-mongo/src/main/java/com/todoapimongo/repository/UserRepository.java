package com.todoapimongo.repository;

import com.todoapimongo.model.User;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

/**
 * MongoRepository<User, String> -- mesmo padrão do JpaRepository, só
 * troca o tipo do ID (String em vez de Long). Os "query methods" por
 * nome de método funcionam EXATAMENTE igual ao JPA -- essa é uma das
 * vantagens do Spring Data: a API de repositório é quase idêntica
 * entre bancos diferentes.
 */
public interface UserRepository extends MongoRepository<User, String> {

    Optional<User> findByUsername(String username);

    boolean existsByUsername(String username);

    boolean existsByEmail(String email);
}
