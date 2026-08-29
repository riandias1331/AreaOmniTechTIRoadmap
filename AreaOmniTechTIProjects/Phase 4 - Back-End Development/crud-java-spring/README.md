# CRUD Java + Spring Boot + PostgreSQL (Neon) + MongoDB (Atlas) + JWT

Projeto de exemplo/estudo: uma API REST completa em **Java 17 + Spring Boot 3**,
com autenticação via **JWT**, usuários guardados no **PostgreSQL (Neon)** e um
CRUD de produtos guardado no **MongoDB (Atlas)**, tudo rodando em **Docker**.

O objetivo é servir como material de estudo: o código está fartamente
comentado (em português) explicando o "porquê" de cada peça, não só o "como".

---

## 📂 Estrutura do projeto

```
crud-java-spring/
├── Dockerfile                 # build multi-stage da aplicação
├── docker-compose.yml         # sobe a aplicação (conecta em Neon/Atlas via .env)
├── .env.example                # modelo de variáveis de ambiente
├── pom.xml                     # dependências Maven
└── src/main/java/com/example/crud/
    ├── CrudApplication.java    # classe principal (main)
    ├── config/
    │   └── SecurityConfig.java # regras de segurança (rotas públicas x protegidas)
    ├── security/
    │   ├── JwtService.java             # gera/valida tokens JWT
    │   ├── JwtAuthFilter.java          # filtro que lê o token em cada requisição
    │   └── UserDetailsServiceImpl.java # busca usuário no Postgres
    ├── model/
    │   ├── User.java     # entidade JPA (Postgres/Neon)
    │   └── Product.java  # documento MongoDB (Atlas)
    ├── repository/
    │   ├── UserRepository.java
    │   └── ProductRepository.java
    ├── dto/
    │   ├── AuthDtos.java
    │   └── ProductDtos.java
    ├── service/
    │   ├── AuthService.java
    │   └── ProductService.java
    ├── controller/
    │   ├── AuthController.java
    │   └── ProductController.java
    └── exception/
        ├── GlobalExceptionHandler.java
        ├── ResourceNotFoundException.java
        └── BusinessException.java
```

**Por que dois bancos de dados?** É proposital, para servir de exemplo de uso
combinado: o **Postgres (Neon)** guarda usuários (dados relacionais, com
constraints fortes como e-mail único), e o **MongoDB (Atlas)** guarda os
produtos do CRUD (dados mais flexíveis, em formato de documento).

---

## 🚀 Tecnologias usadas

| Tecnologia            | Para quê                                             |
|------------------------|-------------------------------------------------------|
| Java 17 + Spring Boot 3| Base da aplicação                                     |
| Spring Web             | Criação da API REST                                   |
| Spring Data JPA        | Acesso ao PostgreSQL (usuários)                       |
| Spring Data MongoDB    | Acesso ao MongoDB (produtos)                          |
| Spring Security + JWT  | Autenticação e autorização                            |
| Neon                   | PostgreSQL serverless na nuvem                        |
| MongoDB Atlas          | MongoDB gerenciado na nuvem                           |
| Docker / Docker Compose| Empacotar e rodar a aplicação                         |
| Lombok                 | Reduz código repetitivo (getters/setters)             |
| Bean Validation        | Validação dos dados de entrada (@NotBlank, @Email...) |
| springdoc-openapi      | Documentação automática (Swagger UI)                  |

---

## ✅ Pré-requisitos

- Java 17+ e Maven (se for rodar sem Docker)
- Docker e Docker Compose (recomendado)
- Uma conta gratuita na **[Neon](https://neon.tech)** (Postgres)
- Uma conta gratuita no **[MongoDB Atlas](https://www.mongodb.com/atlas)**

---

## 1️⃣ Configurando a Neon (PostgreSQL)

1. Crie uma conta em https://neon.tech e crie um novo **Project**.
2. No painel do projeto, crie um banco chamado `crud_db` (ou use o padrão).
3. Vá em **Connection Details** e copie a **connection string** no formato
   JDBC (algo como `postgresql://usuario:senha@ep-xxxx.neon.tech/crud_db?sslmode=require`).
4. Separe host, usuário e senha — você vai usá-los no `.env`:
   ```
   DB_URL=jdbc:postgresql://ep-xxxx.neon.tech/crud_db?sslmode=require
   DB_USER=seu_usuario
   DB_PASSWORD=sua_senha
   ```

> A aplicação cria a tabela `users` automaticamente na primeira execução
> (graças a `spring.jpa.hibernate.ddl-auto=update`).

---

## 2️⃣ Configurando o MongoDB Atlas

1. Crie uma conta em https://www.mongodb.com/atlas e crie um **Cluster** gratuito (M0).
2. Em **Database Access**, crie um usuário com senha.
3. Em **Network Access**, libere seu IP (ou `0.0.0.0/0` para testes — não recomendado em produção).
4. Em **Database > Connect > Drivers**, copie a connection string, algo como:
   ```
   MONGODB_URI=mongodb+srv://usuario:senha@cluster0.xxxxx.mongodb.net/crud_db?retryWrites=true&w=majority
   ```

> A coleção `products` é criada automaticamente ao salvar o primeiro produto.

---

## 3️⃣ Configurando as variáveis de ambiente

Copie o arquivo de exemplo e preencha com seus dados:

```bash
cp .env.example .env
```

Edite o `.env` com os valores da Neon, do Atlas e um `JWT_SECRET` forte
(pode gerar um com `openssl rand -base64 32`).

---

## 🐳 Rodando com Docker (recomendado)

```bash
docker compose up --build
```

A aplicação sobe em `http://localhost:8080`.

Para rodar em segundo plano:
```bash
docker compose up --build -d
```

Para ver os logs:
```bash
docker compose logs -f app
```

Para parar:
```bash
docker compose down
```

## 💻 Rodando localmente sem Docker

```bash
# exporte as variáveis do .env no seu terminal, ou use um plugin da sua IDE
mvn spring-boot:run
```

---

## 📖 Documentação interativa (Swagger)

Com a aplicação rodando, acesse:

```
http://localhost:8080/swagger-ui.html
```

Lá dá pra testar todos os endpoints direto pelo navegador.

---

## 🔑 Como funciona a autenticação (JWT)

1. Você se registra em `POST /api/auth/registrar` ou faz login em
   `POST /api/auth/login`.
2. A API devolve um **token JWT**.
3. Em toda requisição aos endpoints protegidos (`/api/produtos/**`), envie o
   token no cabeçalho:
   ```
   Authorization: Bearer SEU_TOKEN_AQUI
   ```
4. O `JwtAuthFilter` valida o token em cada requisição; se for válido, libera
   o acesso. Se não vier token ou ele for inválido/expirado, a API retorna
   `401 Unauthorized`.

---

## 📌 Endpoints disponíveis

### Autenticação (públicos)

| Método | Rota                   | Descrição                        |
|--------|-------------------------|------------------------------------|
| POST   | `/api/auth/registrar`   | Cria uma conta e já retorna o token|
| POST   | `/api/auth/login`       | Autentica e retorna o token        |

**Exemplo — registrar:**
```bash
curl -X POST http://localhost:8080/api/auth/registrar \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Maria Silva",
    "email": "maria@exemplo.com",
    "senha": "senha123"
  }'
```

**Exemplo — login:**
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "maria@exemplo.com",
    "senha": "senha123"
  }'
```

Resposta (ambos os casos):
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "tipo": "Bearer",
  "nome": "Maria Silva",
  "email": "maria@exemplo.com"
}
```

### Produtos (protegidos — precisa do token)

| Método | Rota                  | Descrição                     |
|--------|------------------------|---------------------------------|
| POST   | `/api/produtos`        | Cria um produto                |
| GET    | `/api/produtos`        | Lista produtos (paginado)      |
| GET    | `/api/produtos/{id}`   | Busca um produto pelo id       |
| PUT    | `/api/produtos/{id}`   | Atualiza um produto            |
| DELETE | `/api/produtos/{id}`   | Remove um produto              |

**Exemplo — criar produto:**
```bash
curl -X POST http://localhost:8080/api/produtos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN_AQUI" \
  -d '{
    "nome": "Teclado Mecânico",
    "descricao": "Switch azul, RGB",
    "preco": 350.00,
    "quantidadeEmEstoque": 15
  }'
```

**Exemplo — listar produtos (paginado):**
```bash
curl "http://localhost:8080/api/produtos?page=0&size=10&sort=nome,asc" \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"
```

---

## 🧪 Testes

Há um teste de exemplo (`ProductServiceTest`) usando Mockito, que testa a
lógica do `ProductService` sem precisar de um MongoDB real rodando:

```bash
mvn test
```

---

## 🤔 "Esqueci algo?" — sugestões de evolução

O pedido original já cobre bem o essencial (CRUD + Spring + Docker + Postgres
+ Mongo + JWT). Este projeto já inclui alguns extras importantes que costumam
faltar em CRUDs básicos:

- ✅ Tratamento global de exceções (`GlobalExceptionHandler`)
- ✅ Validação de dados de entrada (Bean Validation)
- ✅ Documentação automática (Swagger/OpenAPI)
- ✅ Paginação na listagem de produtos
- ✅ Senhas com hash (BCrypt), nunca em texto puro
- ✅ Health check para o Docker (`/actuator/health`)
- ✅ Usuário não-root dentro do container Docker

Coisas que você pode querer adicionar depois, conforme o projeto crescer:

1. **Refresh token** — hoje o token expira e o usuário precisa logar de novo;
   um refresh token permite renovar sem pedir senha novamente.
2. **Autorização por papéis (roles)** — já existe o campo `Role` (USER/ADMIN)
   no `User`, mas nenhum endpoint ainda restringe por papel
   (dá pra usar `@PreAuthorize("hasRole('ADMIN')")`).
3. **Migrações de banco (Flyway/Liquibase)** — em vez de `ddl-auto: update`,
   controlar o schema do Postgres por versionamento é mais seguro em produção.
4. **Testes de integração** — usando Testcontainers para subir um Postgres/Mongo
   reais em containers durante os testes.
5. **CI/CD** — um pipeline (GitHub Actions, por exemplo) rodando testes e
   build da imagem Docker automaticamente a cada push.
6. **Rate limiting** — para proteger os endpoints de login/registro contra
   força bruta.
7. **HTTPS** — em produção, a aplicação deve ficar atrás de um proxy
   (Nginx, Traefik, ou o próprio provedor de hospedagem) com certificado TLS.
8. **Logs estruturados e monitoramento** — integração com alguma ferramenta
   de observabilidade (ex: Grafana, Datadog, ELK).

Nenhum desses é obrigatório para o projeto funcionar — são passos naturais
caso ele evolua para algo usado em produção de verdade.
