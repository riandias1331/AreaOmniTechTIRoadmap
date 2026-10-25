package com.example.todo.service;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

import com.example.todo.dto.TodoRequest;
import com.example.todo.model.Todo;
import com.example.todo.repository.TodoRepository;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.web.server.ResponseStatusException;

@ExtendWith(MockitoExtension.class)
class TodoServiceTest {

    @Mock TodoRepository repository;
    @InjectMocks TodoService service;

    private Todo existing(boolean completed) {
        Todo t = new Todo();
        t.setId("1");
        t.setOwner("rian");
        t.setTitle("Estudar");
        t.setCompleted(completed);
        return t;
    }

    @Test
    void create_shouldSetOwnerAndDefaultCompletedFalse() {
        when(repository.save(any(Todo.class))).thenAnswer(inv -> inv.getArgument(0));

        Todo result = service.create("rian", new TodoRequest("Estudar Spring", "JWT", null));

        assertEquals("rian", result.getOwner());
        assertEquals("Estudar Spring", result.getTitle());
        assertFalse(result.isCompleted());
        assertNotNull(result.getCreatedAt());
    }

    @Test
    void get_shouldThrow404_whenNotFound() {
        when(repository.findByIdAndOwner("x", "rian")).thenReturn(Optional.empty());

        ResponseStatusException ex =
                assertThrows(ResponseStatusException.class, () -> service.get("rian", "x"));

        assertEquals(404, ex.getStatusCode().value());
    }

    @Test
    void update_shouldChangeFields() {
        when(repository.findByIdAndOwner("1", "rian")).thenReturn(Optional.of(existing(false)));
        when(repository.save(any(Todo.class))).thenAnswer(inv -> inv.getArgument(0));

        Todo result = service.update("rian", "1", new TodoRequest("Novo título", "desc", true));

        assertEquals("Novo título", result.getTitle());
        assertTrue(result.isCompleted());
        assertNotNull(result.getUpdatedAt());
    }

    @Test
    void toggle_shouldInvertCompleted() {
        when(repository.findByIdAndOwner("1", "rian")).thenReturn(Optional.of(existing(false)));
        when(repository.save(any(Todo.class))).thenAnswer(inv -> inv.getArgument(0));

        assertTrue(service.toggle("rian", "1").isCompleted());
    }

    @Test
    void delete_shouldRemoveTodo() {
        Todo todo = existing(false);
        when(repository.findByIdAndOwner("1", "rian")).thenReturn(Optional.of(todo));

        service.delete("rian", "1");

        verify(repository).delete(todo);
    }

    @Test
    void list_shouldFilterByCompleted_whenParamProvided() {
        when(repository.findByOwnerAndCompletedOrderByCreatedAtDesc("rian", true))
                .thenReturn(List.of(existing(true)));

        List<Todo> result = service.list("rian", true);

        assertEquals(1, result.size());
        verify(repository, never()).findByOwnerOrderByCreatedAtDesc(anyString());
    }
}
