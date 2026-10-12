package com.barbearia.usuario;

public record UsuarioResponse(Long id, String nome, String email, String telefone, Papel papel) {

    public static UsuarioResponse from(Usuario u) {
        return new UsuarioResponse(u.getId(), u.getNome(), u.getEmail(), u.getTelefone(), u.getPapel());
    }
}
