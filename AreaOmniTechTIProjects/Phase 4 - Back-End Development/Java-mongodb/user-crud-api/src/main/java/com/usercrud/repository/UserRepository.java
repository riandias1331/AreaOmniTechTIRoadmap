package com.usercrud.repository;

import com.usercrud.model.User;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends MongoRepository<User, String> {

    // Buscar usuário por email
    Optional<User> findByEmail(String email);

    // Buscar todos os usuários ativos
    java.util.List<User> findByActiveTrue();

}
