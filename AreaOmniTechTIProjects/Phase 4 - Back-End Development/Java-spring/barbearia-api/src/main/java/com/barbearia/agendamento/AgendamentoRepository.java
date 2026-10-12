package com.barbearia.agendamento;

import java.time.LocalDateTime;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface AgendamentoRepository
        extends JpaRepository<Agendamento, Long>, JpaSpecificationExecutor<Agendamento> {

    /** Carrega cliente, barbeiro e serviço no mesmo SELECT (evita o problema N+1 na listagem). */
    @Override
    @EntityGraph(attributePaths = {"cliente", "barbeiro", "servico"})
    Page<Agendamento> findAll(Specification<Agendamento> spec, Pageable pageable);

    /** Dois intervalos se sobrepõem quando: inicioA < fimB e fimA > inicioB. */
    @Query("""
            select count(a) > 0 from Agendamento a
            where a.barbeiro.id = :barbeiroId
              and a.status <> com.barbearia.agendamento.StatusAgendamento.CANCELADO
              and a.inicio < :fim and a.fim > :inicio
            """)
    boolean existeConflitoDoBarbeiro(@Param("barbeiroId") Long barbeiroId,
                                     @Param("inicio") LocalDateTime inicio,
                                     @Param("fim") LocalDateTime fim);

    @Query("""
            select count(a) > 0 from Agendamento a
            where a.cliente.id = :clienteId
              and a.status <> com.barbearia.agendamento.StatusAgendamento.CANCELADO
              and a.inicio < :fim and a.fim > :inicio
            """)
    boolean existeConflitoDoCliente(@Param("clienteId") Long clienteId,
                                    @Param("inicio") LocalDateTime inicio,
                                    @Param("fim") LocalDateTime fim);

    @Query("""
            select a from Agendamento a
            where a.barbeiro.id = :barbeiroId
              and a.status <> com.barbearia.agendamento.StatusAgendamento.CANCELADO
              and a.inicio >= :de and a.inicio < :ate
            """)
    List<Agendamento> ativosDoBarbeiroNoPeriodo(@Param("barbeiroId") Long barbeiroId,
                                                @Param("de") LocalDateTime de,
                                                @Param("ate") LocalDateTime ate);
}
