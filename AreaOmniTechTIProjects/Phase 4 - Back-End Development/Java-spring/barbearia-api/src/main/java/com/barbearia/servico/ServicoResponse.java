package com.barbearia.servico;

import java.math.BigDecimal;

public record ServicoResponse(Long id, String nome, String descricao, int duracaoMinutos, BigDecimal preco) {

    public static ServicoResponse from(Servico s) {
        return new ServicoResponse(s.getId(), s.getNome(), s.getDescricao(), s.getDuracaoMinutos(), s.getPreco());
    }
}
