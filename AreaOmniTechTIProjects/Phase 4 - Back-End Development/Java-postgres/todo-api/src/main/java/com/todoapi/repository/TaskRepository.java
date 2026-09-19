package com.todoapi.repository;

import com.todoapi.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TaskRepository extends JpaRepository<Task, Long> {

    // Busca todas as tasks de um usuário específico (filtra por user_id)
    List<Task> findByUserId(Long userId);

    // Busca uma task específica garantindo que pertence ao usuário
    // (segurança: usuário A nunca acessa task do usuário B)
    Optional<Task> findByIdAndUserId(Long id, Long userId);
}
