package com.example.todo.security;

import static org.junit.jupiter.api.Assertions.*;

import org.junit.jupiter.api.Test;

class JwtServiceTest {

    private static final String SECRET = "test-secret-key-with-at-least-32-characters!!";

    @Test
    void generateAndExtract_shouldReturnSameUsername() {
        JwtService jwt = new JwtService(SECRET, 60_000);

        String token = jwt.generateToken("rian");

        assertTrue(jwt.isValid(token));
        assertEquals("rian", jwt.extractUsername(token));
    }

    @Test
    void isValid_shouldBeFalse_forExpiredToken() {
        JwtService jwt = new JwtService(SECRET, -1_000);

        assertFalse(jwt.isValid(jwt.generateToken("rian")));
    }

    @Test
    void isValid_shouldBeFalse_forTamperedOrGarbageToken() {
        JwtService jwt = new JwtService(SECRET, 60_000);

        assertFalse(jwt.isValid(jwt.generateToken("rian") + "x"));
        assertFalse(jwt.isValid("lixo"));
    }

    @Test
    void constructor_shouldRejectShortSecret() {
        assertThrows(RuntimeException.class, () -> new JwtService("curta", 60_000));
    }
}
