package com.barbearia.exception;

/** Requisição válida, mas viola uma regra de negócio (ex.: fora do expediente). HTTP 422. */
public class RegraNegocioException extends RuntimeException {
    public RegraNegocioException(String mensagem) {
        super(mensagem);
    }
}
