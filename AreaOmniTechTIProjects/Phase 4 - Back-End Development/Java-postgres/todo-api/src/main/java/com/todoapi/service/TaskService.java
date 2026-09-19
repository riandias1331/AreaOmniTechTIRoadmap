package com.todoapi.service;

import com.todoapi.dto.TaskRequest;
import com.todoapi.dto.TaskResponse;
import com.todoapi.exception.BusinessException;
import com.todoapi.model.Task;
import com.todoapi.model.User;
import com.todoapi.repository.TaskRepository;
import com.todoapi.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TaskService {

    private final TaskRepository taskRepository;
    private final UserRepository userRepository;

    // CREATE
    public TaskResponse createTask(TaskRequest request, String username) {
        User user = getUserOrThrow(username);

        Task task = new Task();
        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setCompleted(request.isCompleted());
        task.setUser(user);

        Task saved = taskRepository.save(task);
        return TaskResponse.fromEntity(saved);
    }

    // READ (todas as tasks do usuário logado)
    public List<TaskResponse> getAllTasks(String username) {
        User user = getUserOrThrow(username);
        return taskRepository.findByUserId(user.getId())
                .stream()
                .map(TaskResponse::fromEntity)
                .toList();
    }

    // READ (uma task específica)
    public TaskResponse getTaskById(Long id, String username) {
        Task task = findUserTaskOrThrow(id, username);
        return TaskResponse.fromEntity(task);
    }

    // UPDATE
    public TaskResponse updateTask(Long id, TaskRequest request, String username) {
        Task task = findUserTaskOrThrow(id, username);

        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setCompleted(request.isCompleted());

        Task updated = taskRepository.save(task);
        return TaskResponse.fromEntity(updated);
    }

    // DELETE
    public void deleteTask(Long id, String username) {
        Task task = findUserTaskOrThrow(id, username);
        taskRepository.delete(task);
    }

    // --- helpers privados ---

    private User getUserOrThrow(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new BusinessException("Usuário não encontrado"));
    }

    private Task findUserTaskOrThrow(Long id, String username) {
        User user = getUserOrThrow(username);
        return taskRepository.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new BusinessException("Tarefa não encontrada"));
    }
}
