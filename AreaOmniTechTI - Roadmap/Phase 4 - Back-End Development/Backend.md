# 🖥️ BACKEND — Guia de Tecnologias

> Objetivo: entender as principais tecnologias de Backend, suas diferenças, quando usar cada uma e qual estudar primeiro.

---

# 1. O que é Backend?

O **Backend** é a parte da aplicação responsável por:

* Regras de negócio
* APIs
* Autenticação e autorização
* Banco de dados
* Processamento de informações
* Integrações com outros sistemas
* Pagamentos
* Upload de arquivos
* Filas e processamento assíncrono
* Segurança
* Logs
* Cache
* Comunicação com serviços externos

Exemplo:

```text
Frontend
   ↓
HTTP Request
   ↓
Backend / API
   ↓
Regra de negócio
   ↓
Banco de dados
   ↓
Resposta JSON
   ↓
Frontend
```

---

# 2. Linguagem ≠ Framework ≠ Runtime

Uma das coisas mais importantes para entender Backend:

| Tecnologia   | Tipo                        |
| ------------ | --------------------------- |
| Java         | Linguagem                   |
| C#           | Linguagem                   |
| Python       | Linguagem                   |
| JavaScript   | Linguagem                   |
| TypeScript   | Superset de JavaScript      |
| Node.js      | Runtime                     |
| Spring       | Framework/ecossistema Java  |
| Spring Boot  | Framework baseado no Spring |
| .NET         | Plataforma/ecossistema      |
| ASP.NET Core | Framework web do .NET       |
| Django       | Framework Python            |

---

# 3. Node.js

## O que é?

**Node.js** é um runtime que permite executar JavaScript fora do navegador.

Normalmente:

```text
JavaScript
    ↓
Browser
```

Com Node.js:

```text
JavaScript
    ↓
Node.js
    ↓
Servidor
```

É muito utilizado para:

* APIs REST
* Backend Web
* Microsserviços
* Aplicações em tempo real
* WebSockets
* APIs para aplicações mobile
* Ferramentas CLI
* Sistemas com muitas operações de I/O

### Exemplo

```javascript
const http = require("http");

const server = http.createServer((req, res) => {
    res.end("Olá Backend!");
});

server.listen(3000);
```

Na prática, normalmente você usará um framework:

```text
Node.js
   ↓
Express / Fastify / NestJS
   ↓
API
```

---

# 4. TypeScript

## O que é?

**TypeScript não é um runtime.**

É uma linguagem baseada em JavaScript que adiciona recursos como:

* Tipagem estática
* Interfaces
* Generics
* Types
* Melhor suporte a IDE
* Recursos para projetos grandes

Exemplo:

```typescript
function soma(a: number, b: number): number {
    return a + b;
}
```

JavaScript:

```javascript
function soma(a, b) {
    return a + b;
}
```

TypeScript:

```text
TypeScript
    ↓
Compilação
    ↓
JavaScript
    ↓
Node.js
    ↓
Servidor
```

### Stack comum

```text
TypeScript
+
Node.js
+
NestJS
+
PostgreSQL
+
Docker
```

---

# 5. Node.js vs TypeScript

Não são concorrentes.

Eles normalmente trabalham juntos.

```text
TypeScript = linguagem
Node.js = runtime
```

Uma stack pode ser:

```text
TypeScript
     ↓
Node.js
     ↓
NestJS
     ↓
PostgreSQL
```

---

# 6. .NET / C#

## C#

**C#** é a linguagem.

É utilizada no ecossistema Microsoft/.NET.

Exemplo:

```csharp
public class User
{
    public string Name { get; set; }
}
```

---

# 7. .NET

**.NET** é uma plataforma/ecossistema para desenvolver aplicações.

Pode ser utilizada para:

* APIs
* Backend
* Web
* Desktop
* Cloud
* Serviços
* Microsserviços
* Games com Unity

Para Backend Web, normalmente encontramos:

```text
C#
   ↓
.NET
   ↓
ASP.NET Core
   ↓
API
```

Exemplo de arquitetura:

```text
C#
+
.NET
+
ASP.NET Core
+
Entity Framework Core
+
PostgreSQL / SQL Server
+
Docker
```

---

# 8. Django

## O que é?

**Django** é um framework Web para Python.

Stack:

```text
Python
   ↓
Django
   ↓
Backend
   ↓
Database
```

É conhecido por oferecer bastante coisa pronta.

Possui recursos para:

* ORM
* Autenticação
* Admin
* URLs
* Segurança
* Templates
* Banco de dados
* APIs através do Django REST Framework

### Stack comum

```text
Python
+
Django
+
Django REST Framework
+
PostgreSQL
+
Docker
```

---

# 9. Spring

## O que é Spring?

**Spring** é um grande ecossistema/framework para Java.

Ele fornece recursos como:

* Dependency Injection
* Inversion of Control
* Segurança
* Acesso a banco
* Web
* Configuração
* Transações
* Integrações
* Microsserviços

Exemplo:

```text
Java
 ↓
Spring
 ↓
Aplicação
```

Porém, existe uma diferença importante.

---

# 10. Spring vs Spring Boot

## Spring

É o ecossistema/framework principal.

Ele possui diversos módulos:

```text
Spring
├── Spring Core
├── Spring MVC
├── Spring Data
├── Spring Security
├── Spring Cloud
└── outros
```

---

# 11. Spring Boot

**Spring Boot é construído sobre o ecossistema Spring e facilita muito a criação e configuração de aplicações Spring.**

Ele fornece recursos como:

* Auto-configuration
* Starters
* Servidor embutido
* Configuração simplificada
* Production-ready features
* Actuator

Em vez de configurar tudo manualmente:

```text
Spring tradicional
     ↓
Muita configuração
     ↓
Aplicação
```

Com Spring Boot:

```text
Spring Boot
     ↓
Configuração automática
     ↓
Aplicação
```

---

# 12. Afinal: Spring ou Spring Boot?

## Para aprender Backend Java:

# 👉 APRENDA SPRING BOOT.

Mas não ignore Spring.

A ideia correta é:

```text
Java
 ↓
Fundamentos de Backend
 ↓
Spring
 ↓
Spring Boot
 ↓
Spring MVC
 ↓
Spring Data JPA
 ↓
Spring Security
```

Na prática, você vai trabalhar principalmente com **Spring Boot**.

### Ordem recomendada

```text
1. Java
2. HTTP
3. REST
4. SQL
5. Spring
6. Spring Boot
7. Spring MVC
8. Spring Data JPA
9. Spring Security
10. Testes
11. Docker
12. Cloud
13. Microsserviços
```

---

# 13. Comparação geral

| Tecnologia   | Linguagem             | Tipo                  | Principal uso    |
| ------------ | --------------------- | --------------------- | ---------------- |
| Node.js      | JavaScript/TypeScript | Runtime               | Backend          |
| TypeScript   | TypeScript            | Linguagem             | Backend/Frontend |
| .NET         | C#                    | Plataforma            | Backend/Web      |
| ASP.NET Core | C#                    | Framework             | APIs/Web         |
| Django       | Python                | Framework             | Web/Backend      |
| Spring       | Java                  | Framework/ecossistema | Backend          |
| Spring Boot  | Java                  | Framework             | Backend/APIs     |

---

# 14. Comparação de stacks

## Java

```text
Java
 ↓
Spring Boot
 ↓
Spring MVC
 ↓
Spring Data JPA
 ↓
PostgreSQL
 ↓
Docker
```

---

## Node.js

```text
TypeScript
 ↓
Node.js
 ↓
NestJS
 ↓
Prisma / TypeORM
 ↓
PostgreSQL
 ↓
Docker
```

---

## .NET

```text
C#
 ↓
.NET
 ↓
ASP.NET Core
 ↓
Entity Framework Core
 ↓
PostgreSQL / SQL Server
 ↓
Docker
```

---

## Python

```text
Python
 ↓
Django
 ↓
Django REST Framework
 ↓
PostgreSQL
 ↓
Docker
```

---

# 15. REST API

Independentemente da tecnologia escolhida, você precisa entender:

```text
GET
POST
PUT
PATCH
DELETE
```

Exemplo:

```http
GET /users
```

```http
GET /users/10
```

```http
POST /users
```

```http
PUT /users/10
```

```http
DELETE /users/10
```

---

# 16. JSON

Backend moderno trabalha muito com JSON.

Exemplo:

```json
{
    "id": 1,
    "name": "Rian",
    "email": "rian@email.com"
}
```

---

# 17. Banco de dados

Backend não é apenas framework.

Você precisa aprender:

## SQL

```sql
SELECT
INSERT
UPDATE
DELETE
JOIN
GROUP BY
ORDER BY
INDEX
```

## PostgreSQL

Aprenda:

* Tabelas
* Primary Key
* Foreign Key
* Constraints
* Índices
* Transactions
* Views
* Functions
* Performance
* Normalização

---

# 18. ORM

ORM permite trabalhar com banco através de objetos/classes.

### Java

```text
Spring Data JPA
Hibernate
```

### .NET

```text
Entity Framework Core
```

### Python

```text
Django ORM
```

### Node.js

```text
Prisma
TypeORM
Sequelize
```

---

# 19. Autenticação

Todo desenvolvedor Backend deve entender:

```text
Login
 ↓
Senha
 ↓
Hash
 ↓
Authentication
 ↓
JWT / Session
 ↓
Authorization
```

Conceitos:

* Hash
* Salt
* JWT
* Cookies
* Sessions
* OAuth 2.0
* OpenID Connect
* Roles
* Permissions
* RBAC

---

# 20. Segurança Backend

Aprender:

* OWASP Top 10
* SQL Injection
* XSS
* CSRF
* CORS
* Authentication
* Authorization
* Rate limiting
* Password hashing
* Secrets
* HTTPS
* Input validation
* Dependency vulnera
