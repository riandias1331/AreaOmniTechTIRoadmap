package com.todoapimongo.repository;

import com.todoapimongo.model.Task;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;
import java.util.Optional;

public interface TaskRepository extends MongoRepository<Task, String> {

    List<Task> findByUserId(String userId);

    Optional<Task> findByIdAndUserId(String id, String userId);
}
