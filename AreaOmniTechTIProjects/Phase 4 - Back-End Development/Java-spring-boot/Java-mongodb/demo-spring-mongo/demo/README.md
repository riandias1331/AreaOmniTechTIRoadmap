# Demo — Spring Boot + MongoDB + Docker

API REST simples de "tasks" (`/api/tasks`) usando Spring Boot 3, Spring Data MongoDB e Docker.

## Estrutura

```
demo/
├── src/main/java/com/example/demo/
│   ├── DemoApplication.java
│   ├── model/Task.java
│   ├── repository/TaskRepository.java
│   └── controller/TaskController.java
├── src/main/resources/application.yml
├── Dockerfile
├── docker-compose.yml
├── .env.example
└── pom.xml
```

## 1. Configurar a variável de ambiente

Copie `.env.example` para `.env`:

```bash
cp .env.example .env
```

Edite o `.env` e coloque a sua senha real do MongoDB Atlas no lugar de `SUA_SENHA_AQUI`:

```
MONGODB_URI=mongodb+srv://pereiradiasrian:SUA_SENHA_REAL@cluster0.lncgv.mongodb.net/demo?appName=Cluster0
```

⚠️ O `.env` já está no `.gitignore` — nunca vai parar no Git.

Se o usuário do banco tiver caracteres especiais na senha (@, #, %, etc.), eles precisam ser
"URL-encoded" (ex: `@` vira `%40`), senão a connection string quebra.

## 2. Rodar com Docker (usando MongoDB Atlas)

Com o `.env` configurado, basta subir só o serviço da aplicação:

```bash
docker compose up --build
```

A API sobe em `http://localhost:8080`.

## 3. Alternativa: rodar com MongoDB local (sem Atlas)

Se quiser testar com um MongoDB rodando localmente em container, em vez do Atlas:

1. No `.env`, use a URI local:
   ```
   MONGODB_URI=mongodb://mongo:27017/demo
   ```
2. Suba os dois serviços com o profile `local`:
   ```bash
   docker compose --profile local up --build
   ```

## 4. Testar a API

```bash
# Criar uma task
curl -X POST http://localhost:8080/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Estudar Spring Boot", "description": "Terminar o projeto demo"}'

# Listar todas
curl http://localhost:8080/api/tasks

# Buscar por id
curl http://localhost:8080/api/tasks/<id>

# Atualizar
curl -X PUT http://localhost:8080/api/tasks/<id> \
  -H "Content-Type: application/json" \
  -d '{"title": "Estudar Spring Boot", "description": "Concluído", "done": true}'

# Deletar
curl -X DELETE http://localhost:8080/api/tasks/<id>
```

## 5. Rodar sem Docker (opcional, para desenvolvimento local)

Precisa ter Java 17 e Maven instalados:

```bash
export MONGODB_URI="mongodb+srv://pereiradiasrian:SUA_SENHA@cluster0.lncgv.mongodb.net/demo?appName=Cluster0"
./mvnw spring-boot:run
```

## Troubleshooting

- **`MongoTimeoutException` / não conecta no Atlas**: verifique se o IP da sua máquina (ou `0.0.0.0/0`
  para testes) está liberado em *Network Access* no MongoDB Atlas.
- **Erro de autenticação**: confira usuário/senha em *Database Access* no Atlas e se a senha está
  URL-encoded na URI.
- **Porta 8080 ocupada**: mude o mapeamento em `docker-compose.yml`, ex: `"8081:8080"`.
