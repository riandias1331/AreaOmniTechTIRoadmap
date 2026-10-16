# API Barbearia

API REST para gestão de uma barbearia: cadastro de barbeiros e serviços, **agenda com validação de conflitos de horário**, autenticação JWT e controle de acesso por papel (admin, barbeiro, cliente).

**Stack:** Java 21 · Spring Boot 3.4 · Spring Security (JWT) · Spring Data JPA/Hibernate · PostgreSQL · Flyway · OpenAPI/Swagger · JUnit 5 + MockMvc · Docker Compose · GitHub Actions

## Como rodar

Este diretório é o backend do projeto full stack. O `docker-compose.yml` e o `.env.example` ficam na **raiz do repositório** (veja o README de lá para subir tudo junto).

### Só o backend, localmente (Maven + Postgres no Docker)

```bash
# na raiz do repositório
cp .env.example .env   # preencha POSTGRES_PASSWORD, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
docker compose up -d db

# em backend/
export DB_PASSWORD=<mesmo valor de POSTGRES_PASSWORD>
export JWT_SECRET=<mínimo 32 caracteres>
export ADMIN_EMAIL=admin@exemplo.com ADMIN_PASSWORD=<mínimo 8 caracteres>
mvn spring-boot:run
```

- Swagger UI: http://localhost:8080/swagger-ui.html
- Health check: http://localhost:8080/actuator/health

### Testes

```bash
mvn verify
```

Os testes de integração usam H2 em memória (modo PostgreSQL) e as mesmas migrations Flyway da produção.

## Papéis e permissões

| Papel | Como é criado | Pode |
|---|---|---|
| `CLIENTE` | Auto-cadastro em `/api/auth/registro` | Agendar para si, ver e cancelar os próprios agendamentos |
| `BARBEIRO` | Criado por um admin | Ver a própria agenda, confirmar/concluir atendimentos |
| `ADMIN` | Variáveis `ADMIN_EMAIL`/`ADMIN_PASSWORD` na primeira execução | Tudo: barbeiros, serviços, agendar em nome de clientes, ver toda a agenda |

## Endpoints

| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| POST | `/api/auth/registro` | público | Cadastra um cliente |
| POST | `/api/auth/login` | público | Retorna o token JWT |
| GET | `/api/usuarios/me` | autenticado | Dados do usuário logado |
| GET | `/api/barbeiros` | autenticado | Lista barbeiros ativos |
| POST | `/api/barbeiros` | ADMIN | Cria barbeiro |
| DELETE | `/api/barbeiros/{id}` | ADMIN | Desativa barbeiro (lógico) |
| GET | `/api/servicos` | autenticado | Lista serviços ativos |
| POST / PUT / DELETE | `/api/servicos[/{id}]` | ADMIN | Gerencia serviços |
| GET | `/api/agendamentos/disponibilidade?barbeiroId=&servicoId=&data=` | autenticado | Horários livres em um dia |
| POST | `/api/agendamentos` | CLIENTE, ADMIN | Cria agendamento |
| GET | `/api/agendamentos?barbeiroId=&clienteId=&status=&de=&ate=&page=&size=` | autenticado | Lista paginada (filtrada pelo papel) |
| GET | `/api/agendamentos/{id}` | dono ou ADMIN | Detalhe |
| PATCH | `/api/agendamentos/{id}/cancelar` | dono ou ADMIN | Cancela |
| PATCH | `/api/agendamentos/{id}/status` | ADMIN, BARBEIRO | `CONFIRMADO` ou `CONCLUIDO` |

Erros seguem o padrão RFC 7807 (`ProblemDetail`): `400` validação, `401` sem credenciais, `403` sem permissão, `404` não encontrado, `409` conflito de horário/e-mail, `422` regra de negócio violada.

## Exemplo de uso

```bash
# 1. Login como admin
TOKEN_ADMIN=$(curl -s localhost:8080/api/auth/login -H 'Content-Type: application/json' \
  -d '{"email":"admin@exemplo.com","senha":"SUA_SENHA"}' | jq -r .token)

# 2. Cria um barbeiro
curl -s localhost:8080/api/barbeiros -H "Authorization: Bearer $TOKEN_ADMIN" -H 'Content-Type: application/json' \
  -d '{"nome":"João Silva","email":"joao@barbearia.com","senha":"SenhaForte123"}'

# 3. Cliente se cadastra e faz login
curl -s localhost:8080/api/auth/registro -H 'Content-Type: application/json' \
  -d '{"nome":"Ana","email":"ana@email.com","senha":"SenhaForte123"}'
TOKEN=$(curl -s localhost:8080/api/auth/login -H 'Content-Type: application/json' \
  -d '{"email":"ana@email.com","senha":"SenhaForte123"}' | jq -r .token)

# 4. Consulta horários livres e agenda (serviço 1 = Corte, vem das migrations)
curl -s "localhost:8080/api/agendamentos/disponibilidade?barbeiroId=2&servicoId=1&data=2027-01-04" \
  -H "Authorization: Bearer $TOKEN"
curl -s localhost:8080/api/agendamentos -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -d '{"barbeiroId":2,"servicoId":1,"inicio":"2027-01-04T10:00:00"}'
```

## Regras de negócio da agenda

- O horário final é calculado pela duração do serviço.
- O horário deve estar no futuro, em múltiplos de 30 minutos, dentro do expediente (09:00–19:00, fechado aos domingos) e com até 60 dias de antecedência. Tudo configurável em `application.yml` (`barbearia.*`).
- Não pode haver sobreposição para o mesmo **barbeiro** nem para o mesmo **cliente**. Dois intervalos se sobrepõem quando `inicioA < fimB && fimA > inicioB`; agendamentos cancelados não ocupam a agenda.
- Cliente só cancela com pelo menos 2 horas de antecedência.
- Máquina de estados: `AGENDADO → CONFIRMADO → CONCLUIDO`, e `AGENDADO/CONFIRMADO → CANCELADO`.
- O preço é copiado para o agendamento no momento da criação (reajustes futuros não alteram o histórico).

## Arquitetura

Organização por funcionalidade (cada pacote contém entidade, repositório, serviço, controller e DTOs):

```
com.barbearia
├── agendamento/   regras de agenda, conflitos, disponibilidade
├── auth/          registro e login
├── servico/       catálogo de serviços
├── usuario/       usuários, barbeiros, papéis
├── security/      JWT (geração/validação) e filtro de autenticação
├── exception/     exceções de domínio + handler global (ProblemDetail)
└── config/        segurança, CORS, relógio, propriedades, OpenAPI, admin inicial
```

Fluxo: `Controller (HTTP, validação, autorização) → Service (regras de negócio, transação) → Repository (JPA)`. Entidades nunca saem pela API: sempre DTOs (`record`).

## Decisões técnicas

- **Schema com Flyway** e `ddl-auto: validate`: o banco evolui por migrations versionadas, não pelo Hibernate.
- **Concorrência:** ao criar um agendamento, a linha do barbeiro é bloqueada (`SELECT ... FOR UPDATE`) para que duas requisições simultâneas não passem juntas pela checagem de conflito.
- **N+1 evitado** na listagem com `@EntityGraph` (cliente, barbeiro e serviço no mesmo SELECT).
- **Segurança:** senhas com BCrypt; JWT stateless assinado com HMAC (segredo vindo de variável de ambiente, a aplicação não sobe sem ele); mensagem de login genérica (não revela se o e-mail existe); 404 em vez de 403 ao acessar agendamento de outra pessoa; autorização por papel com `@PreAuthorize`; nenhum segredo no repositório.
- **Desativação lógica** de barbeiros e serviços para preservar o histórico.
- **Relógio injetável** (`Clock`) no fuso America/Sao_Paulo, para regras de horário previsíveis e testáveis.

## Limitações e próximos passos

- Constraint de exclusão no PostgreSQL (`EXCLUDE USING gist` com `tsrange`) como segunda barreira contra sobreposição no nível do banco.
- Rate limiting e bloqueio por tentativas no login.
- Refresh token e logout/revogação.
- Horários de trabalho e folgas por barbeiro (hoje o expediente é global).
- Notificações (e-mail/WhatsApp) de confirmação e lembrete.
- Testes unitários de serviço com Mockito, Testcontainers com PostgreSQL real e cobertura de código.
- Deploy público (Render, Railway, Fly.io ou AWS) e métricas com Prometheus/Grafana.
