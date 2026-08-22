# 🔌 API - Interface de Programação de Aplicação

## Índice
1. [Introdução](#introdução)
2. [O que é uma API?](#o-que-é-uma-api)
3. [Tipos de API](#tipos-de-api)
4. [Arquitetura REST](#arquitetura-rest)
5. [Métodos HTTP](#métodos-http)
6. [Componentes Principais](#componentes-principais)
7. [Autenticação e Segurança](#autenticação-e-segurança)
8. [Rate Limiting](#rate-limiting)
9. [Versionamento](#versionamento)
10. [Boas Práticas](#boas-práticas)
11. [Exemplos Práticos](#exemplos-práticos)

---

## Introdução

Uma API (Application Programming Interface) é um conjunto de regras e protocolos que permitem a comunicação entre diferentes software. É fundamental no desenvolvimento moderno, permitindo que aplicações conversem entre si de forma eficiente e padronizada.

---

## O que é uma API?

### Definição
Uma **API** é um contrato entre dois ou mais serviços de software que define como eles devem se comunicar. Ela especifica:
- **Endpoints** (pontos de acesso)
- **Métodos** (ações que podem ser realizadas)
- **Parâmetros** (dados necessários)
- **Resposta** (formato e conteúdo retornado)

### Analogia
Pense em uma API como um garçom de um restaurante:
- O cliente (aplicação) faz um pedido especificado no menu (API)
- O garçom leva a requisição à cozinha (servidor)
- A cozinha prepara o pedido e o garçom traz a resposta (dados solicitados)

---

## Tipos de API

### 1. **REST API** (Representational State Transfer)
- Usa operações HTTP padrão
- Baseada em recursos (nouns)
- Stateless (sem estado)
- Mais popular na web
- Simples e escalável

### 2. **GraphQL**
- Query language para APIs
- Cliente solicita exatamente os dados que precisa
- Reduz over-fetching e under-fetching
- Mais complexo que REST

### 3. **SOAP** (Simple Object Access Protocol)
- Usa XML para comunicação
- Mais pesado e complexo
- Enterprise-focused
- Menos usado em aplicações modernas

### 4. **gRPC**
- Alta performance
- Usa Protocol Buffers
- Ideal para microsserviços
- Comunicação bidirecional

### 5. **WebSocket**
- Conexão persistente (bidirecional)
- Real-time communication
- Ideal para chat, notificações, jogos

---

## Arquitetura REST

REST é baseado em 6 princípios fundamentais:

| Princípio | Descrição |
|-----------|-----------|
| **Client-Server** | Separação clara entre cliente e servidor |
| **Stateless** | Cada requisição contém todas as informações necessárias |
| **Uniform Interface** | Interface uniforme e consistente |
| **Cacheable** | Respostas podem ser cacheadas |
| **Layered System** | Sistema pode ter múltiplas camadas |
| **Code on Demand** | Servidor pode estender funcionalidades do cliente (opcional) |

---

## Métodos HTTP

Rest utiliza métodos HTTP padrão para operações CRUD:

### **GET** - Recuperar dados
```
GET /api/usuarios/123
```
- Recupera um recurso específico
- Seguro (não modifica dados)
- Idempotente (múltiplas chamadas = mesmo resultado)

### **POST** - Criar novo recurso
```
POST /api/usuarios
Body: { "nome": "João", "email": "joao@email.com" }
```
- Cria um novo recurso
- Não é idempotente
- Retorna o recurso criado (201 Created)

### **PUT** - Atualizar recurso completo
```
PUT /api/usuarios/123
Body: { "nome": "João Silva", "email": "joao.silva@email.com" }
```
- Substitui o recurso completo
- Idempotente
- Requer todos os campos

### **PATCH** - Atualizar parcial
```
PATCH /api/usuarios/123
Body: { "nome": "João Silva" }
```
- Atualiza apenas alguns campos
- Idempotente
- Mais eficiente que PUT para atualizações parciais

### **DELETE** - Remover recurso
```
DELETE /api/usuarios/123
```
- Remove um recurso
- Idempotente
- Retorna 204 No Content

### **HEAD** - Como GET sem body
- Mesmo que GET mas sem resposta
- Verifica se recurso existe

### **OPTIONS** - Descrever opções
- Descobre métodos disponíveis
- Preflighting para CORS

---

## Componentes Principais

### 1. **Endpoint**
```
[MÉTODO] [DOMÍNIO]/[VERSÃO]/[RECURSO]/[ID]

GET https://api.exemplo.com/v1/usuarios/123
```

### 2. **Request (Requisição)**
```json
{
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer token123"
  },
  "body": {
    "nome": "João",
    "email": "joao@email.com"
  },
  "query_params": {
    "page": 1,
    "limit": 10
  }
}
```

### 3. **Response (Resposta)**
```json
{
  "status": 200,
  "headers": {
    "Content-Type": "application/json"
  },
  "body": {
    "id": 123,
    "nome": "João",
    "email": "joao@email.com",
    "criado_em": "2026-03-21T10:30:00Z"
  }
}
```

### 4. **Status Codes (Códigos de Status)**

| Código | Significado | Exemplo |
|--------|-------------|---------|
| **2xx** | Sucesso | 200 OK, 201 Created, 204 No Content |
| **3xx** | Redirecionamento | 301 Moved Permanently, 304 Not Modified |
| **4xx** | Erro do Cliente | 400 Bad Request, 401 Unauthorized, 404 Not Found |
| **5xx** | Erro do Servidor | 500 Internal Server Error, 503 Service Unavailable |

---

## Autenticação e Segurança

### 1. **Token Bearer (JWT)**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```
- JSON Web Token
- Verificação stateless
- Ideal para SPAs e mobile apps

### 2. **API Key**
```
Authorization: ApiKey 123abc456def
X-API-Key: 123abc456def
```
- Chave simples
- Menos segura que JWT
- Ideal para desenvolvimento

### 3. **OAuth 2.0**
- Delegação de autenticação
- Padrão de indústria
- Ideal para autorização de terceiros

### 4. **Boas Práticas de Segurança**
- ✅ Use HTTPS sempre
- ✅ Valide e sanitize todas as inputs
- ✅ Implemente CORS adequadamente
- ✅ Use rate limiting
- ✅ Implemente logging e monitoring
- ✅ Mantenha dependências atualizadas
- ✅ Aplique princípio do menor privilégio

---

## Rate Limiting

### O que é?
Limita o número de requisições que um cliente pode fazer em um período de tempo.

### Headers HTTP Padrão
```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1640995200
```

### Estratégias Comuns
- **Fixed Window**: Limite por intervalo fixo (ex: 100 req/hora)
- **Sliding Window**: Limite em janela móvel
- **Token Bucket**: Permite bursts dentro de limite
- **Leaky Bucket**: Processamento consistente com fila

### Implementação
```javascript
// Exemplo com Express.js
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // máximo 100 requisições por IP
  message: 'Muitas requisições deste IP'
});

app.use('/api/', limiter);
```

---

## Versionamento

### 1. **URL Path**
```
GET /api/v1/usuarios
GET /api/v2/usuarios
```
- Mais explícito
- Fácil de testar múltiplas versões
- Aumenta complexidade de routing

### 2. **Header**
```
GET /api/usuarios
X-API-Version: 2
```
- Cleaner URLs
- Mais difícil de debugar

### 3. **Query Parameter**
```
GET /api/usuarios?version=2
```
- Simples
- Menos comum

### Estratégia Recomendada
```
GET /api/v1/usuarios      # Versão 1
GET /api/v2/usuarios      # Versão 2
```

---

## Boas Práticas

### ✅ Design
- Use nomes no plural para recursos: `/usuarios` em vez de `/usuario`
- Use substantivos, não verbos: `/usuarios` em vez de `/obter-usuarios`
- Use estrutura hierárquica para recursos relacionados:
  ```
  GET /api/usuarios/123/posts
  GET /api/usuarios/123/posts/456/comentarios
  ```
- Mantenha consistência na nomenclatura

### ✅ Documentação
- Use Swagger/OpenAPI para documentar
- Forneça exemplos práticos
- Documente campos obrigatórios e opcionais
- Mantenha documentação atualizada

### ✅ Resposta
- Use formato JSON consistente
- Inclua metadados (status, timestamp)
- Forneça mensagens de erro descritivas
- Use paginação para listas grandes

```json
{
  "status": 200,
  "message": "Sucesso",
  "data": {
    "items": [...],
    "total": 100,
    "page": 1,
    "limit": 10
  },
  "timestamp": "2026-03-21T10:30:00Z"
}
```

### ✅ Tratamento de Erros
```json
{
  "status": 400,
  "error": "BAD_REQUEST",
  "message": "Email é obrigatório",
  "details": {
    "field": "email",
    "code": "MISSING_FIELD"
  }
}
```

### ✅ Performance
- Use caching adequado (ETag, Cache-Control)
- Implemente compressão (gzip)
- Implemente paginação e filtros
- Use índices no banco de dados
- Considere usar CDN

### ✅ Escalabilidade
- Design stateless
- Use load balancing
- Implemente circuit breaker
- Use fila de mensagens para operações assíncronas

---

## Exemplos Práticos

### Criar Usuário
```bash
curl -X POST https://api.exemplo.com/v1/usuarios \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer token123" \
  -d '{
    "nome": "João Silva",
    "email": "joao@email.com",
    "idade": 28
  }'
```

**Resposta (201 Created)**
```json
{
  "id": 123,
  "nome": "João Silva",
  "email": "joao@email.com",
  "idade": 28,
  "criado_em": "2026-03-21T10:30:00Z"
}
```

### Listar Usuários com Paginação
```bash
curl "https://api.exemplo.com/v1/usuarios?page=1&limit=10&sort=criado_em:desc" \
  -H "Authorization: Bearer token123"
```

**Resposta (200 OK)**
```json
{
  "data": [
    {
      "id": 123,
      "nome": "João Silva",
      "email": "joao@email.com"
    },
    {
      "id": 124,
      "nome": "Maria Santos",
      "email": "maria@email.com"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 250,
    "pages": 25
  }
}
```

### Atualizar Usuário
```bash
curl -X PATCH https://api.exemplo.com/v1/usuarios/123 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer token123" \
  -d '{
    "nome": "João Silva Jr."
  }'
```

### Deletar Usuário
```bash
curl -X DELETE https://api.exemplo.com/v1/usuarios/123 \
  -H "Authorization: Bearer token123"
```

**Resposta (204 No Content)**

---

## Ferramentas Populares

| Ferramenta | Uso | Link |
|-----------|-----|------|
| **Postman** | Testar APIs | postman.com |
| **Insomnia** | Cliente REST | insomnia.rest |
| **Swagger UI** | Documentação interativa | swagger.io |
| **Thunder Client** | Cliente REST no VSCode | thunderclient.io |
| **cURL** | Linha de comando | curl.se |

---

## Conclusão

Uma API bem projetada é essencial para construir sistemas escaláveis, seguros e fáceis de manter. Seguir os princípios REST, implementar autenticação adequada, documentar bem e seguir as boas práticas garantirá uma API de qualidade.

**Resumo dos pontos-chave:**
- 🎯 Design claro com recursos bem definidos
- 🔐 Segurança em primeiro lugar
- 📊 Documentação completa
- ⚡ Performance otimizada
- 📈 Escalabilidade considerada
- 🛡️ Tratamento de erros robusto

---

**Última atualização:** Março 2026
