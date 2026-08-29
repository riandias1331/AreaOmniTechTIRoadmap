package com.example.crud.exception;

/**
 * Exceção lançada quando uma regra de negócio é violada
 * (ex: tentar registrar um e-mail que já existe).
 * É capturada pelo GlobalExceptionHandler e transformada em uma resposta HTTP 400.
 */
public class BusinessException extends RuntimeException {
    public BusinessException(String mensagem) {
        super(mensagem);
    }
}
