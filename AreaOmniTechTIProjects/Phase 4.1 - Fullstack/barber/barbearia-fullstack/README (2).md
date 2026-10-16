# Barbearia – Full Stack

Sistema de agendamento para barbearia. Clientes escolhem serviço, barbeiro e horário livre; barbeiros acompanham a própria agenda; o admin gerencia serviços, barbeiros e toda a agenda.

| Camada | Tecnologias |
|---|---|
| **Frontend** (`frontend/`) | React 18, Vite, React Router, fetch API, CSS puro |
| **Backend** (`backend/`) | Java 21, Spring Boot 3.4, Spring Security (JWT), JPA/Hibernate, Flyway, OpenAPI |
| **Banco** | PostgreSQL 16 |
| **Infra** | Docker Compose (db + api + nginx), GitHub Actions |

```
Navegador ──► nginx (porta 3000) ──► arquivos estáticos do React
                    │
                    └── /api/* ──► Spring Boot (8080) ──► PostgreSQL
```

O nginx serve o site e encaminha `/api` para o backend no mesmo domínio, então não há requisições cross-origin (nem CORS a configurar). Em desenvolvimento, o Vite faz o mesmo papel com o `proxy`.

## Rodando com Docker (tudo junto)

```bash
cp .env.example .env
# edite o .env: POSTGRES_PASSWORD, JWT_SECRET (openssl rand -base64 48), ADMIN_EMAIL e ADMIN_PASSWORD
docker compose up --build
```

- Site: http://localhost:3000
- Swagger (API): http://localhost:8080/swagger-ui.html

Entre com o `ADMIN_EMAIL`/`ADMIN_PASSWORD` que você definiu, cadastre um barbeiro na aba **Barbeiros** e depois crie uma conta de cliente em **Cadastre-se** para testar o fluxo de agendamento.

## Desenvolvimento (com recarga automática)

```bash
docker compose up -d db                 # só o banco

cd backend                              # terminal 1
export DB_PASSWORD=... JWT_SECRET=... ADMIN_EMAIL=... ADMIN_PASSWORD=...
mvn spring-boot:run

cd frontend                             # terminal 2
npm install
npm run dev                             # http://localhost:3000
```

## Telas

| Papel | Rotas | O que faz |
|---|---|---|
| Público | `/login`, `/registro` | Entrar e criar conta de cliente |
| Cliente | `/agendar`, `/meus-agendamentos` | Escolhe serviço → barbeiro → data → horário livre; consulta e cancela os próprios horários |
| Barbeiro | `/agenda` | Vê a própria agenda; confirma e conclui atendimentos |
| Admin | `/admin` | Agenda geral com filtros, CRUD de serviços, cadastro e desativação de barbeiros |

## Decisões de frontend

- **Camada de API única** (`src/api.js`): token, JSON e tratamento de erros em um lugar só; erros `ProblemDetail` do backend viram mensagens legíveis, e erros de validação por campo são exibidos juntos.
- **Rotas protegidas por papel** (`RequireRole`) e menu que muda conforme o papel. Isso é conveniência de UX: **a autorização real é do backend**, que valida o papel em toda requisição.
- **Token em `sessionStorage`**: some ao fechar a aba, o que reduz a exposição em comparação ao `localStorage`. O trade-off é pedir login de novo. Uma alternativa mais robusta é cookie `HttpOnly` + proteção CSRF.
- **Sessão expirada (401)** derruba o login automaticamente e volta para a tela de entrada.
- **Corrida de requisições** tratada nos horários (flag `cancelado` no `useEffect`) e recarga da lista após confirmar, caso outra pessoa tenha pego o horário (a API responde 409).
- **Um componente de lista** (`ListaAgendamentos`) reaproveitado por cliente, barbeiro e admin; só mudam colunas e ações.
- **Cabeçalhos de segurança** no nginx (CSP, `X-Frame-Options`, `nosniff`).
- Acessibilidade básica: campos com `label`, foco visível, `aria-pressed` nos botões de seleção, `role="alert"` nos erros.

## Próximos passos

- Testes do frontend (Vitest + React Testing Library) e E2E (Cypress ou Playwright) cobrindo o fluxo de agendamento.
- Migrar para TypeScript.
- Cookie `HttpOnly` para o token e refresh token.
- Deploy público (backend + banco gerenciado + site estático) e HTTPS.
- Backend: constraint de exclusão no PostgreSQL, horários por barbeiro, notificações. Detalhes em `backend/README.md`.
