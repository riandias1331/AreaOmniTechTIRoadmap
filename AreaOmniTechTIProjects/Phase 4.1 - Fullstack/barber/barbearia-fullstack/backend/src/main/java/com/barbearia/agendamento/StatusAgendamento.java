package com.barbearia.agendamento;

public enum StatusAgendamento {
    AGENDADO, CONFIRMADO, CONCLUIDO, CANCELADO;

    /** Agendamentos "ativos" ocupam a agenda do barbeiro. */
    public boolean ativo() {
        return this == AGENDADO || this == CONFIRMADO;
    }

    public boolean podeIrPara(StatusAgendamento novo) {
        return switch (this) {
            case AGENDADO -> novo == CONFIRMADO || novo == CANCELADO;
            case CONFIRMADO -> novo == CONCLUIDO || novo == CANCELADO;
            case CONCLUIDO, CANCELADO -> false;
        };
    }
}
