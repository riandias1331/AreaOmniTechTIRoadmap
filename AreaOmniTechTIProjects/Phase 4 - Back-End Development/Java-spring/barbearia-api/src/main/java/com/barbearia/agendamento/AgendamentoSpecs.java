package com.barbearia.agendamento;

import java.time.LocalDateTime;
import org.springframework.data.jpa.domain.Specification;

/** Filtros opcionais da listagem; um filtro nulo é ignorado ao compor com Specification.allOf. */
final class AgendamentoSpecs {

    private AgendamentoSpecs() {
    }

    static Specification<Agendamento> doBarbeiro(Long barbeiroId) {
        return barbeiroId == null ? null
                : (root, query, cb) -> cb.equal(root.get("barbeiro").get("id"), barbeiroId);
    }

    static Specification<Agendamento> doCliente(Long clienteId) {
        return clienteId == null ? null
                : (root, query, cb) -> cb.equal(root.get("cliente").get("id"), clienteId);
    }

    static Specification<Agendamento> comStatus(StatusAgendamento status) {
        return status == null ? null
                : (root, query, cb) -> cb.equal(root.get("status"), status);
    }

    static Specification<Agendamento> comInicioEntre(LocalDateTime de, LocalDateTime ate) {
        return (root, query, cb) -> cb.and(
                cb.greaterThanOrEqualTo(root.<LocalDateTime>get("inicio"), de),
                cb.lessThan(root.<LocalDateTime>get("inicio"), ate));
    }
}
