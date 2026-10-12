package com.example.crud.exception;

/**
 * Exceção lançada quando um recurso (produto, usuário, etc.) não é encontrado.
 * É capturada pelo GlobalExceptionHandler e transformada em uma resposta HTTP 404.
 */
public class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String mensagem) {
        super(mensagem);
    }
}
