package com.example.crud.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.List;

/**
 * Entidade "User" — representa a tabela "users" no PostgreSQL (hospedado na Neon).
 *
 * Usamos o banco relacional (Postgres) para dados de AUTENTICAÇÃO porque:
 * - Usuários/credenciais se beneficiam de constraints fortes (ex: email único);
 * - É um exemplo didático de como usar DOIS bancos diferentes no mesmo projeto:
 *      -> Postgres/Neon  => Usuários (dados relacionais, estruturados)
 *      -> MongoDB/Atlas  => Produtos (dados mais flexíveis, documento)
 *
 * A classe implementa UserDetails para se integrar nativamente com o Spring Security.
 */
@Entity
@Table(name = "users")
@Data // Lombok: gera getters, setters, toString, equals e hashCode automaticamente
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class User implements UserDetails {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String nome;

    @Column(nullable = false, unique = true, length = 150)
    private String email;

    // Guardamos apenas o HASH da senha (bcrypt), nunca a senha em texto puro
    @Column(nullable = false)
    private String senha;

    // Papel do usuário (usado para autorização baseada em papéis/roles)
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    @Builder.Default
    private Role role = Role.USER;

    public enum Role {
        USER,
        ADMIN
    }

    // ===== Métodos exigidos pela interface UserDetails (Spring Security) =====

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        // O Spring Security espera que os papéis venham prefixados com "ROLE_"
        return List.of(new SimpleGrantedAuthority("ROLE_" + role.name()));
    }

    @Override
    public String getPassword() {
        return senha;
    }

    @Override
    public String getUsername() {
        // Usamos o e-mail como "username" de login
        return email;
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return true;
    }
}
