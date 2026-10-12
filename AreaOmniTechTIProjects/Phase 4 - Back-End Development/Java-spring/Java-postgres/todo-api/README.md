# Todo API — projeto de aprendizado Spring Boot

API REST de tarefas com autenticação JWT, Spring Boot 3 + PostgreSQL + Docker.

## Stack
- Java 21
- Spring Boot 3.3 (Web, Data JPA, Security, Validation)
- PostgreSQL 16
- JWT (jjwt)
- Docker / Docker Compose
- Lombok

## Como rodar (na sua máquina)

### 0. Configure o .env
```bash
cp .env.example .env
```
O `.env` controla qual banco a aplicação usa, através da variável
`SPRING_PROFILES_ACTIVE`:
- `SPRING_PROFILES_ACTIVE=local` → Postgres rodando no seu Docker
- `SPRING_PROFILES_ACTIVE=neon` → Postgres remoto na Neon (nuvem)

Você troca só essa linha no `.env` e reinicia a aplicação — não precisa
mudar nenhum código.

### 1a. Opção LOCAL: suba o banco com Docker
```bash
docker compose up -d
```
Isso inicia o PostgreSQL na porta 5432, já com o banco `todo_db` criado.
Verifique se subiu certo:
```bash
docker compose ps
docker compose logs postgres
```

### 1b. Opção NEON: crie um banco gratuito na nuvem
1. Crie uma conta em https://neon.tech (tem tier gratuito)
2. Crie um projeto/banco
3. No painel, vá em "Connection Details" e copie host, usuário, senha e
   nome do banco
4. Preencha as variáveis `NEON_*` no seu `.env`
5. Troque `SPRING_PROFILES_ACTIVE=neon` no `.env`

Com Neon, você **não precisa rodar Docker** — o banco já está na nuvem.
Útil para testar de qualquer máquina sem precisar instalar nada local.

### 2. Rode a aplicação Spring Boot
```bash
mvn spring-boot:run
```
A API sobe em `http://localhost:8080`, usando o banco definido no `.env`.

No log de início, o Spring mostra qual profile está ativo:
```
The following 1 profile is active: "local"
```
(ou `"neon"`, dependendo do que você configurou)

Na primeira execução, o Hibernate cria automaticamente as tabelas
`users` e `tasks` no banco (por causa de `ddl-auto: update` no
`application.yml`).

### 3. Teste a API
Abra o arquivo `requests.http` no VS Code (instale a extensão
**REST Client**) e clique em "Send Request" em cada bloco, na ordem:
1. Registrar usuário
2. Login (copie o token da resposta)
3. Cole o token na variável `@token` no topo do arquivo
4. Teste criar/listar/editar/deletar tarefas

Ou via curl:
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"joao","email":"joao@email.com","password":"senha123"}'
```

## Estrutura do projeto

```
src/main/java/com/todoapi/
├── TodoApiApplication.java   # entry point
├── config/                   # SecurityConfig (regras de acesso)
├── controller/                # rotas HTTP (AuthController, TaskController)
├── service/                   # lógica de negócio
├── repository/                # acesso ao banco (JPA)
├── model/                     # entidades (User, Task)
├── dto/                       # objetos de entrada/saída da API
├── security/                  # JwtUtil, JwtFilter
└── exception/                 # tratamento global de erros
```

## Fluxo de uma requisição autenticada

```
Cliente -> JwtFilter (valida token) -> Controller -> Service -> Repository -> Banco
```

## Rodando tudo em Docker (API + banco)

1. No `docker-compose.yml`, descomente o serviço `api`.
2. Rode:
```bash
docker compose up -d --build
```

## Parar tudo
```bash
docker compose down          # mantém os dados do banco
docker compose down -v       # remove também o volume (apaga os dados)
```

## Próximos passos sugeridos
- Trocar `ddl-auto: update` por Flyway (migrations versionadas)
- Adicionar testes (JUnit + Mockito + Testcontainers)
- Adicionar paginação em `GET /api/tasks`
- Adicionar refresh token
- Adicionar um módulo MongoDB para "logs de atividade" (aprender os dois bancos no mesmo projeto)
