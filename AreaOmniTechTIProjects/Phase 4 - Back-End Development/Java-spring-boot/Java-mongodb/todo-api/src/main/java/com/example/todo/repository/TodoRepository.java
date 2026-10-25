package com.example.todo.repository;

import com.example.todo.model.Todo;
import java.util.List;
import java.util.Optional;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface TodoRepository extends MongoRepository<Todo, String> {
    List<Todo> findByOwnerOrderByCreatedAtDesc(String owner);
    List<Todo> findByOwnerAndCompletedOrderByCreatedAtDesc(String owner, boolean completed);
    Optional<Todo> findByIdAndOwner(String id, String owner);
}
