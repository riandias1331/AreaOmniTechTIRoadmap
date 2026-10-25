package com.example.todo.controller;

import com.example.todo.dto.TodoRequest;
import com.example.todo.model.Todo;
import com.example.todo.service.TodoService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/todos")
public class TodoController {

    private final TodoService service;

    public TodoController(TodoService service) {
        this.service = service;
    }

    @GetMapping
    public List<Todo> list(Authentication auth, @RequestParam(required = false) Boolean completed) {
        return service.list(auth.getName(), completed);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Todo create(Authentication auth, @Valid @RequestBody TodoRequest req) {
        return service.create(auth.getName(), req);
    }

    @GetMapping("/{id}")
    public Todo get(Authentication auth, @PathVariable String id) {
        return service.get(auth.getName(), id);
    }

    @PutMapping("/{id}")
    public Todo update(Authentication auth, @PathVariable String id, @Valid @RequestBody TodoRequest req) {
        return service.update(auth.getName(), id, req);
    }

    @PatchMapping("/{id}/toggle")
    public Todo toggle(Authentication auth, @PathVariable String id) {
        return service.toggle(auth.getName(), id);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(Authentication auth, @PathVariable String id) {
        service.delete(auth.getName(), id);
    }
}
