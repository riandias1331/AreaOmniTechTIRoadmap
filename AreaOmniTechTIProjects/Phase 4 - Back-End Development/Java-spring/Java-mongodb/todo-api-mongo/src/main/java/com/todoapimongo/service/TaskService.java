package com.todoapimongo.service;

import com.todoapimongo.dto.TaskRequest;
import com.todoapimongo.dto.TaskResponse;
import com.todoapimongo.exception.BusinessException;
import com.todoapimongo.model.Task;
import com.todoapimongo.model.User;
import com.todoapimongo.repository.TaskRepository;
import com.todoapimongo.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TaskService {

    private final TaskRepository taskRepository;
    private final UserRepository userRepository;

    public TaskResponse createTask(TaskRequest request, String username) {
        User user = getUserOrThrow(username);

        Task task = new Task();
        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setCompleted(request.isCompleted());
        task.setUserId(user.getId()); // aqui é só uma String, não um objeto relacionado

        Task saved = taskRepository.save(task);
        return TaskResponse.fromEntity(saved);
    }

    public List<TaskResponse> getAllTasks(String username) {
        User user = getUserOrThrow(username);
        return taskRepository.findByUserId(user.getId())
                .stream()
                .map(TaskResponse::fromEntity)
                .toList();
    }

    public TaskResponse getTaskById(String id, String username) {
        Task task = findUserTaskOrThrow(id, username);
        return TaskResponse.fromEntity(task);
    }

    public TaskResponse updateTask(String id, TaskRequest request, String username) {
        Task task = findUserTaskOrThrow(id, username);

        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setCompleted(request.isCompleted());

        Task updated = taskRepository.save(task);
        return TaskResponse.fromEntity(updated);
    }

    public void deleteTask(String id, String username) {
        Task task = findUserTaskOrThrow(id, username);
        taskRepository.delete(task);
    }

    private User getUserOrThrow(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new BusinessException("Usuário não encontrado"));
    }

    private Task findUserTaskOrThrow(String id, String username) {
        User user = getUserOrThrow(username);
        return taskRepository.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new BusinessException("Tarefa não encontrada"));
    }
}
