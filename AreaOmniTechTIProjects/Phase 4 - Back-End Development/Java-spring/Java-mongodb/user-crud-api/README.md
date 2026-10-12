# User CRUD API - Java + Spring Boot + MongoDB

Projeto simples de CRUD de usuários com Java 21, Spring Boot 3.3.4 e MongoDB, seguindo a estrutura padrão de backend.

## 📋 Estrutura do Projeto

```
user-crud-api/
├── src/main/java/com/usercrud/
│   ├── controller/          # Endpoints HTTP
│   ├── service/             # Lógica de negócio
│   ├── repository/          # Acesso ao banco (MongoDB)
│   ├── model/               # Entidades/Documentos
│   ├── dto/                 # Data Transfer Objects
│   ├── exception/           # Exceções personalizadas
│   ├── config/              # Configurações (Security, etc)
│   └── UserCrudApplication.java  # Classe principal
├── src/main/resources/
│   └── application.yml      # Configurações da app
├── pom.xml                  # Dependências Maven
├── Dockerfile               # Para containerizar
├── docker-compose.yml       # MongoDB local + Mongo Express
├── .env                     # Variáveis de ambiente
└── requests.http            # Testes de endpoints
```

## 🚀 Como rodar

### Pré-requisitos
- Java 21
- Maven 3.9+
- Docker e Docker Compose (opcional, apenas para MongoDB local)

### 1. Usando MongoDB Atlas (Nuvem - recomendado)

```bash
# Clonar ou download do projeto
cd user-crud-api

# Editar .env com suas credenciais
nano .env
# Adicione:
# PORT=8080
# MONGO_URL=mongodb+srv://usuario:senha@cluster.mongodb.net/database
# JWT_SECRET=sua_chave_secreta

# Compilar
mvn clean install

# Rodar
mvn spring-boot:run
```

A API vai estar em `http://localhost:8080`

### 2. Usando MongoDB Local (Docker)

```bash
# Subir MongoDB e Mongo Express
docker compose up -d

# Rodar a aplicação (ela vai conectar no MongoDB local)
# Editar .env:
# MONGO_URL=mongodb://root:root@localhost:27017/user_crud

mvn spring-boot:run

# Mongo Express (visualizar dados): http://localhost:8081
```

### 3. Rodar tudo em Docker

```bash
# Editar docker-compose.yml e descomentar a seção "app"
docker compose up

# Acesar API: http://localhost:8080
```

## 📡 Endpoints

### Criar usuário
```http
POST /api/users
Content-Type: application/json

{
  "name": "João Silva",
  "email": "joao@example.com",
  "password": "senha123456"
}
```

### Listar todos
```http
GET /api/users
```

### Buscar por ID
```http
GET /api/users/{id}
```

### Buscar por email
```http
GET /api/users/email/joao@example.com
```

### Atualizar
```http
PUT /api/users/{id}
Content-Type: application/json

{
  "name": "João Atualizado",
  "email": "novo@example.com",
  "password": "novaSenha123",
  "active": true
}
```

### Deletar
```http
DELETE /api/users/{id}
```

## 🧪 Testes

Use a extensão **REST Client** no VS Code e abra `requests.http` para testar todos os endpoints com "Send Request".

Ou use **Postman** importando os mesmos requests.

## 🔐 Segurança

- ✅ Senhas são criptografadas com BCrypt
- ✅ Email é único no banco
- ✅ Validação de entrada (nome, email, password)
- ✅ Tratamento centralizado de exceções
- ⚠️ CORS desabilitado (habilitar em produção se necessário)
- ⚠️ JWT está configurado mas desabilitado (adicionar depois)

## 📦 Stack

- **Java 21**
- **Spring Boot 3.3.4**
- **Spring Data MongoDB**
- **Spring Security + BCrypt**
- **Lombok** (reduz boilerplate)
- **Maven** (gerenciador de dependências)
- **Docker & Docker Compose**

## 🚀 Deploy AWS EC2

### 1. Conectar na instância
```bash
ssh -i chave.pem ec2-user@seu-ip-publico
```

### 2. Instalar Docker
```bash
sudo yum update -y
sudo yum install docker -y
sudo systemctl start docker
sudo usermod -aG docker ec2-user
```

### 3. Clonar repositório
```bash
git clone seu-repositorio
cd user-crud-api
```

### 4. Build e Deploy
```bash
# Build da imagem
docker build -t user-crud-api:latest .

# Rodar container
docker run -d \
  -p 8080:8080 \
  -e MONGO_URL="mongodb+srv://usuario:senha@cluster.mongodb.net/database" \
  -e JWT_SECRET="sua_chave" \
  --name user-crud-api \
  user-crud-api:latest
```

### 5. Verificar se está rodando
```bash
docker ps
curl http://localhost:8080/api/users
```

## 📝 Explicação da Arquitetura

### Controller (`UserController.java`)
- Mapeia requisições HTTP
- Valida entrada com `@Valid`
- Retorna `ResponseEntity` com status HTTP correto

### Service (`UserService.java`)
- Contém toda a lógica de negócio
- Chama repository para persistência
- Encripta senhas com `PasswordEncoder`
- Valida regras (email duplicado, etc)

### Repository (`UserRepository.java`)
- Interface que estende `MongoRepository`
- Métodos prontos: `save()`, `findById()`, `delete()`
- Métodos customizados: `findByEmail()`, etc

### Model (`User.java`)
- Documento MongoDB (similar a Entidade JPA)
- Anotação `@Document(collection = "users")`
- `@Indexed(unique = true)` para email único

### DTO (Data Transfer Objects)
- `CreateUserRequest`: dados para criar (sem ID, sem timestamps)
- `UpdateUserRequest`: dados para atualizar (campos opcionais)
- `UserResponse`: retorno sem expor `password`

### Exception Handling (`GlobalExceptionHandler.java`)
- Trata todos os erros em um lugar
- Retorna JSON estruturado com status HTTP apropriado

## 🔄 Fluxo de uma Requisição

```
Cliente
   ↓ HTTP POST /api/users
Controller (valida com @Valid)
   ↓ chama userService.createUser()
Service (valida regras de negócio)
   ↓ chama userRepository.save()
Repository (persiste no MongoDB)
   ↓ retorna User salvo
Service (converte pra UserResponse)
   ↓ retorna DTO sem password
Controller (retorna 201 CREATED)
   ↓ HTTP 201 + JSON
Cliente
```

## 📚 Próximos passos

1. ✅ CRUD básico está completo
2. 🔲 Adicionar autenticação com JWT
3. 🔲 Adicionar testes unitários (JUnit + Mockito)
4. 🔲 Adicionar logs estruturados
5. 🔲 Documentação OpenAPI/Swagger
6. 🔲 Rate limiting
7. 🔲 Cache (Redis)

## 🐛 Troubleshooting

### "Connection refused" ao conectar MongoDB Atlas
- Verificar credenciais no `.env`
- Certificar que IP está whitelisted no Atlas (Settings → Network Access)
- Testar conexão: `mongosh "mongodb+srv://..."`

### "Port 8080 already in use"
```bash
# Encontrar processo usando porta 8080
lsof -i :8080

# Matar processo
kill -9 <PID>
```

### Maven build falha
```bash
# Limpar cache Maven
mvn clean
mvn install -U  # força atualizar dependências
```

## 📧 Contato / Dúvidas

Qualquer dúvida sobre a estrutura ou implementação, consulte os comentários no código!

---

**Bom desenvolvimento! 🚀**
