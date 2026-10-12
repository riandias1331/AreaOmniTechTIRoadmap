package com.barbearia.exception;

/** Conflito com o estado atual (ex.: horário já ocupado, e-mail já cadastrado). HTTP 409. */
public class ConflitoException extends RuntimeException {
    public ConflitoException(String mensagem) {
        super(mensagem);
    }
}
