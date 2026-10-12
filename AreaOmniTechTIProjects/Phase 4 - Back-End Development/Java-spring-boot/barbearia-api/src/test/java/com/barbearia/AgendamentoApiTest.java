package com.barbearia;

import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.not;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.barbearia.servico.Servico;
import com.barbearia.servico.ServicoRepository;
import com.barbearia.usuario.Papel;
import com.barbearia.usuario.Usuario;
import com.barbearia.usuario.UsuarioRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.jayway.jsonpath.JsonPath;
import java.math.BigDecimal;
import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.TemporalAdjusters;
import java.util.Map;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

/** Testes de integração da API: sobem o contexto Spring completo com H2 e passam pelo filtro JWT. */
@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@Transactional // cada teste faz rollback no final
class AgendamentoApiTest {

    private static final String SENHA = "Senha@1234";

    @Autowired MockMvc mvc;
    @Autowired ObjectMapper mapper;
    @Autowired UsuarioRepository usuarios;
    @Autowired ServicoRepository servicos;
    @Autowired PasswordEncoder encoder;

    private Usuario barbeiro;
    private Servico corte;   // 30 min
    private Servico combo;   // 60 min
    private LocalDate segunda;

    @BeforeEach
    void preparar() {
        usuarios.save(novo("Admin", "admin@teste.com", Papel.ADMIN));
        usuarios.save(novo("Ana", "ana@teste.com", Papel.CLIENTE));
        usuarios.save(novo("Bruno", "bruno@teste.com", Papel.CLIENTE));
        barbeiro = usuarios.save(novo("João Barbeiro", "joao@teste.com", Papel.BARBEIRO));
        corte = servicos.save(new Servico("Corte teste", null, 30, new BigDecimal("40.00")));
        combo = servicos.save(new Servico("Combo teste", null, 60, new BigDecimal("65.00")));
        segunda = LocalDate.now().with(TemporalAdjusters.next(DayOfWeek.MONDAY));
    }

    @Test
    @DisplayName("cliente agenda um horário livre e recebe 201 com fim calculado pela duração")
    void clienteAgendaComSucesso() throws Exception {
        String token = login("ana@teste.com");

        mvc.perform(post("/api/agendamentos").header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(agendar(corte, segunda.atTime(10, 0))))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.status").value("AGENDADO"))
                .andExpect(jsonPath("$.clienteNome").value("Ana"))
                .andExpect(jsonPath("$.fim").value(segunda.atTime(10, 30).toString()));
    }

    @Test
    @DisplayName("horário sobreposto no mesmo barbeiro retorna 409")
    void conflitoParcialRetorna409() throws Exception {
        String ana = login("ana@teste.com");
        String bruno = login("bruno@teste.com");

        // Ana: combo das 10:00 às 11:00
        mvc.perform(post("/api/agendamentos").header("Authorization", "Bearer " + ana)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(agendar(combo, segunda.atTime(10, 0))))
                .andExpect(status().isCreated());

        // Bruno tenta 10:30 com o mesmo barbeiro: sobrepõe
        mvc.perform(post("/api/agendamentos").header("Authorization", "Bearer " + bruno)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(agendar(corte, segunda.atTime(10, 30))))
                .andExpect(status().isConflict());

        // 11:00 está livre (o intervalo é fechado no início e aberto no fim)
        mvc.perform(post("/api/agendamentos").header("Authorization", "Bearer " + bruno)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(agendar(corte, segunda.atTime(11, 0))))
                .andExpect(status().isCreated());
    }

    @Test
    @DisplayName("domingo (barbearia fechada) retorna 422")
    void domingoRetorna422() throws Exception {
        String token = login("ana@teste.com");
        LocalDate domingo = LocalDate.now().with(TemporalAdjusters.next(DayOfWeek.SUNDAY));

        mvc.perform(post("/api/agendamentos").header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(agendar(corte, domingo.atTime(10, 0))))
                .andExpect(status().isUnprocessableEntity());
    }

    @Test
    @DisplayName("fora do expediente e horário fora da grade de 30 min retornam 422")
    void foraDoExpedienteRetorna422() throws Exception {
        String token = login("ana@teste.com");

        for (LocalDateTime inicio : new LocalDateTime[] {
                segunda.atTime(8, 30),   // antes da abertura
                segunda.atTime(19, 0),   // termina depois do fechamento
                segunda.atTime(10, 10)}) { // fora da grade
            mvc.perform(post("/api/agendamentos").header("Authorization", "Bearer " + token)
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(agendar(corte, inicio)))
                    .andExpect(status().isUnprocessableEntity());
        }
    }

    @Test
    @DisplayName("horário agendado some da lista de disponibilidade")
    void disponibilidadeNaoListaHorarioOcupado() throws Exception {
        String token = login("ana@teste.com");
        mvc.perform(post("/api/agendamentos").header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(agendar(corte, segunda.atTime(10, 0))))
                .andExpect(status().isCreated());

        mvc.perform(get("/api/agendamentos/disponibilidade")
                        .header("Authorization", "Bearer " + token)
                        .param("barbeiroId", barbeiro.getId().toString())
                        .param("servicoId", corte.getId().toString())
                        .param("data", segunda.toString()))
                .andExpect(status().isOk())
                .andExpect(content().string(not(containsString("\"10:00"))))
                .andExpect(content().string(containsString("\"10:30")))
                .andExpect(content().string(containsString("\"09:00")));
    }

    @Test
    @DisplayName("sem token retorna 401; cliente tentando criar serviço retorna 403")
    void seguranca() throws Exception {
        mvc.perform(get("/api/servicos")).andExpect(status().isUnauthorized());

        String token = login("ana@teste.com");
        mvc.perform(post("/api/servicos").header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(Map.of(
                                "nome", "Hacker", "duracaoMinutos", 30, "preco", 10))))
                .andExpect(status().isForbidden());
    }

    @Test
    @DisplayName("admin cria serviço com sucesso e validação rejeita dados inválidos")
    void adminCriaServicoEValidacao() throws Exception {
        String admin = login("admin@teste.com");

        mvc.perform(post("/api/servicos").header("Authorization", "Bearer " + admin)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(Map.of(
                                "nome", "Sobrancelha", "duracaoMinutos", 15, "preco", 15.50))))
                .andExpect(status().isCreated());

        mvc.perform(post("/api/servicos").header("Authorization", "Bearer " + admin)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(Map.of(
                                "nome", "", "duracaoMinutos", 1, "preco", 0))))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.erros.nome").exists())
                .andExpect(jsonPath("$.erros.duracaoMinutos").exists());
    }

    @Test
    @DisplayName("cliente cancela com antecedência e não consegue cancelar duas vezes")
    void cancelamento() throws Exception {
        String token = login("ana@teste.com");
        String corpo = mvc.perform(post("/api/agendamentos").header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(agendar(corte, segunda.atTime(15, 0))))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getContentAsString();
        Integer id = JsonPath.read(corpo, "$.id");

        mvc.perform(patch("/api/agendamentos/" + id + "/cancelar").header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("CANCELADO"));

        mvc.perform(patch("/api/agendamentos/" + id + "/cancelar").header("Authorization", "Bearer " + token))
                .andExpect(status().isUnprocessableEntity());
    }

    @Test
    @DisplayName("cliente não enxerga agendamento de outro cliente (404)")
    void isolamentoEntreClientes() throws Exception {
        String ana = login("ana@teste.com");
        String bruno = login("bruno@teste.com");
        String corpo = mvc.perform(post("/api/agendamentos").header("Authorization", "Bearer " + ana)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(agendar(corte, segunda.atTime(16, 0))))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getContentAsString();
        Integer id = JsonPath.read(corpo, "$.id");

        mvc.perform(get("/api/agendamentos/" + id).header("Authorization", "Bearer " + bruno))
                .andExpect(status().isNotFound());
    }

    // ---------- helpers ----------

    private Usuario novo(String nome, String email, Papel papel) {
        return new Usuario(nome, email, encoder.encode(SENHA), null, papel);
    }

    private String login(String email) throws Exception {
        String corpo = mvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(Map.of("email", email, "senha", SENHA))))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString();
        return JsonPath.read(corpo, "$.token");
    }

    private String agendar(Servico servico, LocalDateTime inicio) throws Exception {
        return mapper.writeValueAsString(Map.of(
                "barbeiroId", barbeiro.getId(),
                "servicoId", servico.getId(),
                "inicio", inicio.toString()));
    }
}
