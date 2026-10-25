package com.example.todo.service;

import com.example.todo.dto.TodoRequest;
import com.example.todo.model.Todo;
import com.example.todo.repository.TodoRepository;
import java.time.Instant;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class TodoService {

    private final TodoRepository repository;

    public TodoService(TodoRepository repository) {
        this.repository = repository;
    }

    public List<Todo> list(String owner, Boolean completed) {
        return completed == null
                ? repository.findByOwnerOrderByCreatedAtDesc(owner)
                : repository.findByOwnerAndCompletedOrderByCreatedAtDesc(owner, completed);
    }

    public Todo create(String owner, TodoRequest req) {
        Todo todo = new Todo();
        todo.setOwner(owner);
        todo.setTitle(req.title());
        todo.setDescription(req.description());
        todo.setCompleted(Boolean.TRUE.equals(req.completed()));
        Instant now = Instant.now();
        todo.setCreatedAt(now);
        todo.setUpdatedAt(now);
        return repository.save(todo);
    }

    public Todo get(String owner, String id) {
        return repository.findByIdAndOwner(id, owner)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Tarefa não encontrada"));
    }

    public Todo update(String owner, String id, TodoRequest req) {
        Todo todo = get(owner, id);
        todo.setTitle(req.title());
        todo.setDescription(req.description());
        if (req.completed() != null) {
            todo.setCompleted(req.completed());
        }
        todo.setUpdatedAt(Instant.now());
        return repository.save(todo);
    }

    public Todo toggle(String owner, String id) {
        Todo todo = get(owner, id);
        todo.setCompleted(!todo.isCompleted());
        todo.setUpdatedAt(Instant.now());
        return repository.save(todo);
    }

    public void delete(String owner, String id) {
        repository.delete(get(owner, id));
    }
}
