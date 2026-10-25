package com.example.todo.service;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

import com.example.todo.dto.AuthRequest;
import com.example.todo.dto.AuthResponse;
import com.example.todo.model.User;
import com.example.todo.repository.UserRepository;
import com.example.todo.security.JwtService;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.server.ResponseStatusException;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock UserRepository users;
    @Mock PasswordEncoder encoder;
    @Mock JwtService jwt;
    @InjectMocks AuthService service;

    @Test
    void register_shouldThrow409_whenUserExists() {
        when(users.existsByUsername("rian")).thenReturn(true);

        ResponseStatusException ex = assertThrows(ResponseStatusException.class,
                () -> service.register(new AuthRequest("rian", "123456")));

        assertEquals(409, ex.getStatusCode().value());
        verify(users, never()).save(any());
    }

    @Test
    void register_shouldHashPasswordAndReturnToken() {
        when(users.existsByUsername("rian")).thenReturn(false);
        when(encoder.encode("123456")).thenReturn("HASH");
        when(jwt.generateToken("rian")).thenReturn("TOKEN");

        AuthResponse res = service.register(new AuthRequest("rian", "123456"));

        assertEquals("TOKEN", res.token());
        verify(users).save(argThat(u -> u.getPassword().equals("HASH")));
    }

    @Test
    void login_shouldThrow401_whenPasswordWrong() {
        when(users.findByUsername("rian")).thenReturn(Optional.of(new User("rian", "HASH")));
        when(encoder.matches("errada", "HASH")).thenReturn(false);

        ResponseStatusException ex = assertThrows(ResponseStatusException.class,
                () -> service.login(new AuthRequest("rian", "errada")));

        assertEquals(401, ex.getStatusCode().value());
    }

    @Test
    void login_shouldReturnToken_whenCredentialsOk() {
        when(users.findByUsername("rian")).thenReturn(Optional.of(new User("rian", "HASH")));
        when(encoder.matches("123456", "HASH")).thenReturn(true);
        when(jwt.generateToken("rian")).thenReturn("TOKEN");

        assertEquals("TOKEN", service.login(new AuthRequest("rian", "123456")).token());
    }
}
