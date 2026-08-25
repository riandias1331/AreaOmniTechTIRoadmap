# 4º Semestre – Superfaculdade AreaTIOmnitech - NoSQL e Bancos de Dados Não Relacionais (Foco em MongoDB)

Bancos de dados não relacionais (NoSQL) oferecem flexibilidade para dados não estruturados ou semiestruturados, utilizando estruturas como documentos, chave-valor, colunas ou grafos. Esta seção foca no **MongoDB**, um SGBD orientado a documentos, com comparações a **Redis** e **DynamoDB**, destacando operações fundamentais e avançadas, como agregações, índices e transações, para aplicações escaláveis e modernas.

---

## História e Modelos

NoSQL surgiu na década de 2000 para atender à demanda por escalabilidade e flexibilidade em big data, impulsionado por sistemas como **Google BigTable** e **Amazon Dynamo**. O termo "NoSQL" (Not Only SQL) reflete a capacidade de suportar queries flexíveis além do SQL tradicional.

### Modelos de Dados

- **Documentos (MongoDB)**: Dados em JSON/BSON
- **Chave-Valor (Redis)**: Estrutura simples para caching
- **Colunas (Cassandra)**: Otimizado para grandes volumes analíticos
- **Grafos (Neo4j)**: Ideal para redes e relacionamentos

### Contexto 2025

NoSQL é essencial para:
- Aplicações web escaláveis (ex.: MERN stack)
- IoT e processamento de dados em tempo real
- Análise de logs distribuída
- Caching em microserviços

---

## 1. Fundamentos de Bancos NoSQL

### Definição

Bancos de dados sem esquemas rígidos, projetados para **escalabilidade horizontal** (sharding), **alta disponibilidade** e manipulação de dados não estruturados.

### Conceitos-Chave

- **Documento**: Unidade de dados em formato JSON/BSON (ex.: `{ nome: "Ana", idade: 25 }`)
- **Coleção**: Grupo de documentos, análogo a tabelas, mas sem esquema fixo
- **Índice**: Estrutura para otimizar buscas (ex.: índices únicos, compostos, textuais)
- **Réplica e Sharding**: Réplicas para redundância; sharding para distribuir dados
- **CAP Theorem**: Prioriza Consistência/Disponibilidade (MongoDB: CP, Redis: AP)
- **Schema-on-Read**: Flexibilidade para interpretar dados na leitura, ao contrário de SQL (schema-on-write)

### Aplicações Principais

- E-commerce
- Redes sociais
- Análise real-time
- Caching de sessões
- IoT e dispositivos conectados

---

## 2. Operações Essenciais e Avançadas (Foco em MongoDB)

### insertOne / insertMany
**Adiciona um ou múltiplos documentos a uma coleção.**
- `insertOne({ nome: "Ana", idade: 25 })` - adiciona um documento
- `insertMany([{ nome: "João" }, { nome: "Maria" }])` - adiciona vários documentos

### find / findOne
**Busca documentos com filtros. Suporta operadores como `$gt`, `$in`, `$regex`.**
- `find({ idade: { $gt: 20 } })` - retorna documentos com idade > 20
- `findOne({ nome: "Ana" })` - retorna o primeiro documento correspondente

### updateOne / updateMany
**Modifica documentos. Usa operadores como `$set`, `$inc`, `$push`.**
- `updateOne({ nome: "Ana" }, { $set: { idade: 26 } })` - atualiza um documento
- `updateMany({ idade: { $lt: 30 } }, { $inc: { idade: 1 } })` - incrementa idade de vários

### deleteOne / deleteMany
**Remove documentos.**
- `deleteOne({ nome: "Ana" })` - remove um documento
- `deleteMany({ idade: { $gte: 50 } })` - remove múltiplos documentos

### aggregate
**Executa pipelines de agregação para transformações complexas.**

Estágios principais: `$match`, `$group`, `$project`, `$sort`, `$unwind`, `$lookup`

Exemplo: Contar documentos por cidade
```javascript
aggregate([{ $match: { cidade: "SP" } }, { $group: { _id: "$cidade", total: { $sum: 1 } } }])
```

### createIndex
**Cria índices para otimizar consultas. Suporta índices únicos, compostos, textuais e geoespaciais.**
- `createIndex({ nome: 1, idade: -1 })` - índice composto (ascendente em nome, descendente em idade)

### findAndModify
**Busca e modifica atomicamente, retornando o documento antes ou após a alteração.**
- `findAndModify({ query: { nome: "Ana" }, update: { $set: { status: "ativo" } }, new: true })` - retorna documento atualizado

### watch / changeStreams
**Monitora alterações em tempo real (inserções, atualizações, exclusões).**
- `watch([{ $match: { operationType: "insert" } }])` - notifica novas inserções

### bulkWrite
**Executa múltiplas operações em uma única chamada, otimizando performance.**

### replaceOne
**Substitui completamente um documento por outro.**
- `replaceOne({ nome: "Ana" }, { nome: "Ana Silva", idade: 26, cidade: "SP" })`

### distinct
**Retorna valores únicos de um campo.**
- `distinct("cidade")` - retorna cidades únicas na coleção

### countDocuments / estimatedDocumentCount
**Conta documentos com ou sem filtros.**
- `countDocuments({ idade: { $gt: 20 } })` - conta documentos com idade > 20

### Transações
**Garantem consistência em operações multi-documento.**
- Exemplo: Transferências bancárias com `startSession()` e `commitTransaction()`

### Aplicações Práticas

- **Agregações**: Relatórios analíticos (ex.: média de vendas por região)
- **Change Streams**: Notificações em tempo real (ex.: atualizações em dashboards)
- **Índices**: Buscas rápidas em apps de busca
- **Sharding**: Escalabilidade em e-commerce com milhões de usuários
=======
# 4º Semestre – Superfaculdade AreaTIOmnitech  
## 🗄️ NoSQL e Bancos de Dados Não Relacionais

> **Foco em MongoDB** com comparações a Redis e DynamoDB  
> Estruturas de dados flexíveis para aplicações escaláveis e modernas

Bancos de dados não relacionais (NoSQL) oferecem flexibilidade para dados não estruturados ou semiestruturados, utilizando estruturas como documentos, chave-valor, colunas ou grafos.

---

## 📚 História e Modelos NoSQL

**Origem:** NoSQL surgiu na década de 2000 para atender à demanda por escalabilidade e flexibilidade em big data, impulsionado por sistemas como **Google BigTable** e **Amazon Dynamo**.

O termo **"NoSQL"** (Not Only SQL) reflete a capacidade de suportar queries flexíveis além do SQL tradicional.

### Tipos de Modelos

| Modelo | Banco | Uso | Características |
|--------|-------|-----|-----------------|
| **Documentos** | MongoDB | Dados complexos | JSON/BSON |
| **Chave-Valor** | Redis | Caching rápido | Estrutura simples |
| **Colunas** | Cassandra | Big Data | Volumes analíticos |
| **Grafos** | Neo4j | Redes | Relacionamentos |
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04

### 🎯 Contexto 2025
NoSQL é **essencial** para:
- ✅ Aplicações web escaláveis (MERN stack)
- ✅ Sistemas IoT
- ✅ Análise de logs em tempo real
- ✅ Caching em microserviços

---

<<<<<<< HEAD
## 3. SGBDs: MongoDB, Redis, DynamoDB

### MongoDB

- **Características**: Open-source, orientado a documentos, suporta agregações, sharding e transações
- **Ideal para**: Apps web (MERN stack), MVPs e SaaS
- **Exemplo**: Change streams para notificações em tempo real

### Redis

- **Características**: In-memory, chave-valor, ultrarrápido para caching, filas e pub/sub
- **Ideal para**: Caching, sessões, leaderboards
- **Exemplo**: `zrange` para leaderboards, `lpush/rpop` para filas de tarefas

### DynamoDB

- **Características**: Serverless, chave-valor/tabelas, escalabilidade automática e global tables
- **Ideal para**: Aplicações serverless na AWS
- **Exemplo**: `batchGetItem` para buscas em massa, PartiQL para queries SQL-like

### Comparação

| SGBD | Força | Caso de Uso |
|------|-------|------------|
| **MongoDB** | Flexibilidade com dados complexos (JSON-like) | Apps web, MVPs |
| **Redis** | Alta performance para caching e filas | Sessões, leaderboards, filas |
| **DynamoDB** | Escalabilidade gerenciada na AWS | Apps serverless, IoT |
=======
## 1️⃣ Fundamentos de Bancos NoSQL

### 📖 Definição
Bancos de dados **sem esquemas rígidos**, projetados para:
- 🔄 **Escalabilidade horizontal** (sharding)
- 📈 **Alta disponibilidade** (réplicas)
- 📊 **Dados não estruturados** (flexibilidade)

### 🔑 Conceitos-Chave

| Conceito | Descrição | Exemplo |
|----------|-----------|---------|
| **Documento** | Unidade de dados JSON/BSON | `{ nome: "Ana", idade: 25 }` |
| **Coleção** | Grupo de documentos sem esquema | Similar a tabelas, mas flexível |
| **Índice** | Otimização de buscas | Índices únicos, compostos, textuais |
| **Sharding** | Distribuição de dados | Divide por chaves em servidores |
| **Réplica** | Redundância e backup | Cópias sincronizadas |
| **CAP Theorem** | Trade-offs | MongoDB: CP, Redis: AP |
| **Schema-on-Read** | Flexibilidade na leitura | Interpretação dinâmica dos dados |

### 🎯 Aplicações Principais
- 💼 E-commerce
- 👥 Redes sociais
- 📊 Análise real-time
- 🔐 Caching de sessões
- 🌐 IoT

---

## 2️⃣ Operações Essenciais e Avançadas
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04

### ➕ Inserção

<<<<<<< HEAD
---

## 4. Comparação: SQL vs NoSQL

### SQL (ex.: PostgreSQL)

- **Modelo**: Relacional com tabelas, colunas e linhas
- **Esquema**: Rígido, ideal para dados estruturados
- **Relacionamentos**: Usa joins para relacionar tabelas
- **Exemplo**:
```sql
SELECT c.nome, p.produto 
FROM clientes c 
JOIN pedidos p ON c.id = p.id_cliente
```

### NoSQL (ex.: MongoDB)

- **Modelo**: Flexível - documentos, chave-valor, colunas, grafos
- **Escalabilidade**: Horizontal via sharding
- **Relacionamentos**: Usa agregações (`$lookup`) em vez de joins
- **Exemplo**:
```javascript
aggregate([{ 
  $lookup: { 
    from: "pedidos", 
    localField: "_id", 
    foreignField: "userId", 
    as: "pedidos" 
  } 
}])
```
=======
**`insertOne()`** - Adiciona um documento  
```javascript
insertOne({ nome: "Ana", idade: 25 })
```

**`insertMany()`** - Adiciona múltiplos documentos  
```javascript
insertMany([{ nome: "João" }, { nome: "Maria" }])
```

---

### 🔍 Busca
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04

**`find()`** - Busca com filtros  
```javascript
find({ idade: { $gt: 20 } })  // idade > 20
find({ nome: "Ana" }).sort({ nome: 1 })  // Ordenar por nome
```

<<<<<<< HEAD
---

## 5. Exemplos Práticos

### Inserir e Buscar

**Inserir múltiplos documentos:**
```javascript
insertMany([
  { id: 1, nome: "João", idade: 25, cidade: "SP" }, 
  { id: 2, nome: "Maria", idade: 30, cidade: "RJ" }
])
```

**Buscar com filtro e ordenação:**
```javascript
find({ idade: { $gte: 25 } }).sort({ nome: 1 })
```

### Agregação com Lookup (Join-like)

**Relacionar coleções e contar pedidos por cidade:**
```javascript
aggregate([
  { $match: { cidade: "SP" } },
  { $lookup: { from: "pedidos", localField: "_id", foreignField: "userId", as: "pedidos" } },
  { $unwind: "$pedidos" },
  { $group: { _id: "$cidade", totalPedidos: { $sum: 1 } } },
  { $sort: { totalPedidos: -1 } }
])
```

### Índices e Change Streams

**Criar índice:**
```javascript
createIndex({ cidade: 1 })
```

**Monitorar alterações:**
```javascript
watch([{ $match: { operationType: "update" } }])
```

### Transações

**Transferência bancária atômica:**
=======
**`findOne()`** - Retorna primeiro resultado  
```javascript
findOne({ nome: "Ana" })
```

---

### ✏️ Atualização

**`updateOne()`** - Atualiza um documento  
```javascript
updateOne({ nome: "Ana" }, { $set: { idade: 26 } })
```

**`updateMany()`** - Atualiza múltiplos  
```javascript
updateMany({ idade: { $lt: 30 } }, { $inc: { idade: 1 } })  // Incrementa todos
```

**Operadores comuns:** `$set`, `$inc`, `$push`, `$pull`

---

### ❌ Exclusão

**`deleteOne()`** - Remove um documento  
```javascript
deleteOne({ nome: "Ana" })
```

**`deleteMany()`** - Remove múltiplos  
```javascript
deleteMany({ idade: { $gte: 50 } })
```

---

### 📊 Agregações (Pipeline)

Transformações complexas com estágios encadeados:

```javascript
aggregate([
  { $match: { cidade: "SP" } },           // Filtrar
  { $group: { _id: "$cidade", total: { $sum: 1 } } },  // Agrupar e somar
  { $sort: { total: -1 } }                // Ordenar
])
```

**Estágios principais:** `$match` | `$group` | `$project` | `$sort` | `$unwind` | `$lookup`

---

### 🔑 Índices

**Criar índice simples:**
```javascript
createIndex({ nome: 1 })  // Ascendente
```

**Criar índice composto:**
```javascript
createIndex({ nome: 1, idade: -1 })  // Nome ↑, idade ↓
```

**Tipos:** Únicos | Compostos | Textuais | Geoespaciais | TTL

---

### 🔗 Busca e Modificação Atômica

```javascript
findAndModify({ 
  query: { nome: "Ana" }, 
  update: { $set: { status: "ativo" } }, 
  new: true  // Retorna documento atualizado
})
```

---

### 👁️ Monitoramento em Tempo Real

**Change Streams** - Monitora alterações em tempo real:
```javascript
watch([{ $match: { operationType: "insert" } }])  // Notifica novas inserções
```

---

### 📦 Operações em Lote

**bulkWrite()** - Múltiplas operações em uma chamada:
```javascript
bulkWrite([
  { insertOne: { document: { nome: "Novo" } } },
  { updateMany: { filter: { idade: 25 }, update: { $set: { tag: "jovem" } } } }
])
```

---

### 🔄 Substituição Completa

```javascript
replaceOne({ nome: "Ana" }, { nome: "Ana Silva", idade: 26, cidade: "SP" })
```

---

### 🏷️ Valores Únicos

```javascript
distinct("cidade")  // Retorna cidades únicas
```

---

### 📈 Contagem

```javascript
countDocuments({ idade: { $gt: 20 } })        // Com filtro
estimatedDocumentCount()                       // Sem filtro (mais rápido)
```

---

### 🔐 Transações (Multi-Documento)

Para operações atômicas distribuídas:
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
```javascript
const session = client.startSession();
session.withTransaction(async () => {
  await contas.updateOne({ conta: "A" }, { $inc: { saldo: -100 } }, { session });
  await contas.updateOne({ conta: "B" }, { $inc: { saldo: 100 } }, { session });
});
```
<<<<<<< HEAD
=======

---

### 💡 Aplicações Práticas

| Caso de Uso | Operação | Benefício |
|-------------|----------|-----------|
| **Relatórios** | Agregações | Processamento no banco |
| **Dashboards** | Change Streams | Atualizações em tempo real |
| **Busca** | Índices | Velocidade de consulta |
| **E-commerce** | Sharding | Escalabilidade |


---

## 3️⃣ SGBDs: MongoDB vs Redis vs DynamoDB

### 🍃 MongoDB

**Características:**
- ✅ Open-source
- ✅ Orientado a **documentos** (JSON/BSON)
- ✅ Suporta agregações, sharding e transações
- ✅ Esquema flexível

**Ideal para:**
- 💼 Aplicações web (MERN stack)
- 🚀 MVPs e SaaS
- 📊 Dados complexos e aninhados

**Exemplo:**
```javascript
// Change streams para notificações em tempo real
watch([{ $match: { operationType: "insert" } }])
```

---

### 🔴 Redis

**Características:**
- ✨ **In-memory** (ultrarrápido)
- 🔑 Chave-Valor
- 🎯 Caching, filas e pub/sub
- 📈 Estruturas de dados avançadas

**Ideal para:**
- ⚡ Caching de alta performance
- 🏆 Leaderboards e rankings
- 📋 Filas de tarefas

**Exemplo:**
```javascript
zrange(key, 0, -1)           // Retorna range ordenado
lpush(queue, item)           // Adiciona à fila
rpop(queue)                  // Remove da fila
```

---

### ☁️ DynamoDB

**Características:**
- 🏢 **Serverless** (AWS)
- 🔑 Chave-Valor / Tabelas
- 📈 Escalabilidade automática
- 🌍 Global tables (multi-região)

**Ideal para:**
- 🚀 Aplicações em escala global
- 📊 Processamento de eventos
- 🔒 Infraestrutura gerenciada

**Exemplo:**
```javascript
batchGetItem({...})          // Buscas em massa
PartiQL `SELECT * FROM table WHERE id = ?`  // Queries SQL-like
```

---

### 📊 Comparação Rápida

| Aspecto | MongoDB | Redis | DynamoDB |
|---------|---------|-------|----------|
| **Tipo** | Documentos | Chave-Valor | Chave-Valor/Tabelas |
| **Persistência** | ✅ Sim | ❌ Não (cache) | ✅ Sim |
| **Velocidade** | Rápida | ⚡ Ultrarrápida | Rápida |
| **Complexidade** | ✅ Dados complexos | Simples | Simples |
| **Escalabilidade** | Horizontal (sharding) | Vertical | Automática (AWS) |
| **Melhor para** | Web apps, SaaS | Cache, filas | Cloud-native |


---

## 4️⃣ Comparação: SQL vs NoSQL

### 🗄️ SQL (PostgreSQL, MySQL)

**Modelo:** Relacional com tabelas, colunas e linhas

**Características:**
- ✅ Esquema rígido e validado
- ✅ Ideal para dados estruturados
- ✅ ACID garantido
- ✅ Joins nativos

**Exemplo:**
```sql
SELECT c.nome, p.produto 
FROM clientes c 
JOIN pedidos p ON c.id = p.id_cliente
```

---

### 🌿 NoSQL (MongoDB)

**Modelo:** Flexível com documentos, chave-valor, colunas ou grafos

**Características:**
- ✨ Sem esquema fixo
- ✨ Escalabilidade horizontal
- ✨ Dados não estruturados
- ✨ Agregações em vez de joins

**Exemplo:**
```javascript
aggregate([
  { $lookup: { 
      from: "pedidos", 
      localField: "_id", 
      foreignField: "userId", 
      as: "pedidos" 
    } 
  }
])
```

---

### 📋 Quando Usar Cada Um?

| Situação | SQL | NoSQL |
|----------|-----|-------|
| Dados estruturados e relacionados | ✅ | ❌ |
| Dados não estruturados | ❌ | ✅ |
| Escala pequena/média | ✅ | ✅ |
| Escala gigante (milhões) | ❌ | ✅ |
| Relatórios complexos | ✅ | ✅ |
| Prototipagem rápida | ❌ | ✅ |
| Consistência crítica | ✅ | ❌ |


---

## 5️⃣ Exemplos Práticos

### 📝 Inserir e Buscar

**Inserir múltiplos documentos:**
```javascript
insertMany([
  { id: 1, nome: "João", idade: 25, cidade: "SP" }, 
  { id: 2, nome: "Maria", idade: 30, cidade: "RJ" }
])
```

**Buscar com filtro e ordenação:**
```javascript
find({ idade: { $gte: 25 } })
  .sort({ nome: 1 })  // Ordenar alfabeticamente
```

---

### 🔗 Agregação com Lookup (Join-like)

Relacionar coleções e contar pedidos por cidade:

```javascript
aggregate([
  { $match: { cidade: "SP" } },
  { $lookup: { 
      from: "pedidos", 
      localField: "_id", 
      foreignField: "userId", 
      as: "pedidos" 
    } 
  },
  { $unwind: "$pedidos" },
  { $group: { _id: "$cidade", totalPedidos: { $sum: 1 } } },
  { $sort: { totalPedidos: -1 } }
])
```

---

### 📊 Índices e Change Streams

**Criar índice para buscas rápidas:**
```javascript
createIndex({ cidade: 1 })
```

**Monitorar alterações em tempo real:**
```javascript
watch([{ $match: { operationType: "update" } }])
```

---

### 💳 Transações (Transferência Bancária)

Operação atômica e segura:

```javascript
const session = client.startSession();

session.withTransaction(async () => {
  await contas.updateOne(
    { conta: "A" }, 
    { $inc: { saldo: -100 } }, 
    { session }
  );
  await contas.updateOne(
    { conta: "B" }, 
    { $inc: { saldo: 100 } }, 
    { session }
  );
});
```

> ✅ **Garante:** Se uma falha ocorrer, ambas operações são revertidas
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04




---

<<<<<<< HEAD
## 6. Exercícios Práticos

1. Crie uma coleção **produtos** e insira múltiplos documentos com campos id, nome, preco, categoria usando `insertMany`

2. Busque documentos em **produtos** com preco maior que 100 usando `find`, ordenando por nome com `sort`

3. Atualize múltiplos documentos com preco menor que 50, adicionando um campo `desconto: true` com `updateMany`

4. Execute uma agregação para calcular a **média de preco por categoria**, usando `$match`, `$group` e `$avg`

5. Crie um índice composto em nome (ascendente) e preco (descendente) com `createIndex`

6. Configure um `changeStream` para monitorar inserções em **produtos**
=======
## 6️⃣ Mini Exercícios Práticos

> 💪 Realize essas tarefas para consolidar seu conhecimento

1. **Coleção de Produtos**  
   Crie uma coleção `produtos` e insira múltiplos documentos com campos: `id`, `nome`, `preco`, `categoria`

2. **Buscar com Filtro**  
   Busque documentos em `produtos` com `preco > 100` e ordene por `nome`

3. **Atualizar em Lote**  
   Atualize múltiplos documentos com `preco < 50`, adicionando `desconto: true`

4. **Agregação**  
   Execute uma agregação para calcular a **média de preço por categoria** usando `$match`, `$group` e `$avg`

5. **Índice Composto**  
   Crie um índice composto em `nome` (ascendente) e `preco` (descendente)

6. **Change Stream**  
   Configure um `changeStream` para monitorar **novas inserções** em produtos
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04


---

<<<<<<< HEAD
## 7. Exercícios Teóricos

1. Explique a diferença entre `insertOne` e `insertMany`, com um exemplo de uso

2. Por que agregações são importantes em NoSQL? Cite uma vantagem sobre SQL tradicional

3. Compare MongoDB e Redis em termos de casos de uso

4. Como `changeStreams` melhoram aplicações real-time? Dê um exemplo prático

5. Por que índices são cruciais para escalabilidade? Explique com um cenário

6. Como transações em MongoDB diferem de transações em SQL?
=======
## 7️⃣ Mini Exercícios Teóricos

> 🧠 Responda com base no conteúdo aprendido

1. **Diferença Fundamental**  
   Explique a diferença entre `insertOne` e `insertMany` com um exemplo de uso

2. **Por que Agregações?**  
   Por que agregações são importantes em NoSQL? Cite uma vantagem sobre SQL tradicional

3. **MongoDB vs Redis**  
   Compare MongoDB e Redis em termos de casos de uso e características

4. **Change Streams**  
   Como `changeStreams` melhoram aplicações real-time? Dê um exemplo prático

5. **Importância de Índices**  
   Por que índices são cruciais para escalabilidade? Explique com um cenário

6. **Transações**  
   Como transações em MongoDB diferem de transações em SQL?
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04


---

<<<<<<< HEAD
## 8. Respostas dos Exercícios Práticos

### 1. Inserir Múltiplos

=======
## 8️⃣ Respostas dos Exercícios Práticos

### ✅ 1. Inserir Múltiplos
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
```javascript
insertMany([
  { id: 1, nome: "Notebook", preco: 1500, categoria: "eletronicos" },
  { id: 2, nome: "Mouse", preco: 50, categoria: "eletronicos" },
  { id: 3, nome: "Cadeira", preco: 200, categoria: "moveis" }
])
```

<<<<<<< HEAD
### 2. Buscar e Ordenar

=======
---

### ✅ 2. Buscar e Ordenar
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
```javascript
find({ preco: { $gt: 100 } }).sort({ nome: 1 })
```

<<<<<<< HEAD
**Saída:**
```json
=======
**Resultado:**
```javascript
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
[
  { id: 1, nome: "Notebook", preco: 1500, categoria: "eletronicos" }, 
  { id: 3, nome: "Cadeira", preco: 200, categoria: "moveis" }
]
```

<<<<<<< HEAD
### 3. Atualizar Múltiplos

=======
---

### ✅ 3. Atualizar Múltiplos
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
```javascript
updateMany({ preco: { $lt: 50 } }, { $set: { desconto: true } })
```

<<<<<<< HEAD
### 4. Agregação

=======
---

### ✅ 4. Agregação
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
```javascript
aggregate([
  { $match: { categoria: "eletronicos" } },
  { $group: { _id: "$categoria", mediaPreco: { $avg: "$preco" } } }
])
```

<<<<<<< HEAD
**Saída:**
```json
[{ _id: "eletronicos", mediaPreco: 775 }]
```

### 5. Criar Índice

=======
**Resultado:**
```javascript
[{ _id: "eletronicos", mediaPreco: 775 }]
```

---

### ✅ 5. Criar Índice
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
```javascript
createIndex({ nome: 1, preco: -1 })
```

<<<<<<< HEAD
### 6. Change Stream

=======
---

### ✅ 6. Change Stream
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
```javascript
watch([{ $match: { operationType: "insert" } }])
```


---

<<<<<<< HEAD
## 9. Respostas dos Exercícios Teóricos

### insertOne vs. insertMany

- **insertOne**: Adiciona um único documento, ideal para inserções pontuais
  - Exemplo: `insertOne({ nome: "Ana", idade: 25 })`

- **insertMany**: Insere múltiplos documentos de uma vez, mais eficiente para grandes volumes
  - Exemplo: `insertMany([{ nome: "João" }, { nome: "Maria" }])`

- **Diferença**: `insertMany` reduz chamadas ao banco, otimizando performance

### Importância das Agregações

Agregações permitem processar dados complexos (ex.: relatórios, análises) diretamente no banco, reduzindo lógica no código da aplicação.

**Vantagem sobre SQL**: Pipelines flexíveis com estágios como `$lookup` substituem joins complexos, lidando melhor com dados não estruturados.

### MongoDB vs. Redis

- **MongoDB**: Ideal para dados persistentes e complexos (ex.: e-commerce, logs)
- **Redis**: Otimizado para caching, sessões e filas (ex.: leaderboards, filas de mensagens)
- **Exemplo**: MongoDB armazena perfis de usuários; Redis cacheia sessões de login

### Change Streams em Aplicações Real-time

Change streams notificam alterações em coleções em tempo real, úteis para dashboards ou notificações.

**Exemplo**: Um app de chat usa `watch` para atualizar mensagens novas instantaneamente.

### Índices e Escalabilidade

Índices aceleram consultas ao reduzir varreduras completas, essencial para grandes coleções.

**Exemplo**: Em um app de busca, um índice em `nome` reduz o tempo de consulta de milhões de documentos.

### Transações MongoDB vs. SQL

- **MongoDB**: Suporta transações multi-documento desde v4.0, mas com overhead maior (arquitetura distribuída)
- **SQL**: Transações nativas e otimizadas para tabelas relacionais, mas menos flexíveis para dados não estruturados
- **Exemplo**: MongoDB usa `startSession()`; SQL usa `BEGIN/COMMIT`
=======
## 9️⃣ Respostas dos Exercícios Teóricos

### 1️⃣ insertOne vs insertMany

**insertOne:**
- Adiciona **um único** documento
- Ideal para inserções pontuais
- Exemplo: `insertOne({ nome: "Ana", idade: 25 })`

**insertMany:**
- Insere **múltiplos** documentos de uma vez
- Mais eficiente para grandes volumes
- Exemplo: `insertMany([{ nome: "João" }, { nome: "Maria" }])`

**Diferença:** `insertMany` reduz chamadas ao banco, otimizando performance em operações em lote.

---

### 2️⃣ Importância das Agregações

Agregações permitem **processar dados complexos** (relatórios, análises) diretamente no banco, reduzindo lógica no código da aplicação.

**Vantagem sobre SQL:**
- Pipelines flexíveis com estágios como `$lookup` substituem joins complexos
- Melhor tratamento de **dados não estruturados**
- Processamento mais eficiente

---

### 3️⃣ MongoDB vs Redis

| Aspecto | MongoDB | Redis |
|---------|---------|-------|
| **Persistência** | ✅ Persistente | ❌ In-memory |
| **Ideal para** | Dados complexos | Caching e filas |
| **E-commerce** | Perfis de usuários | Sessões de login |
| **Velocidade** | Rápida | ⚡ Ultrarrápida |

**Exemplo de uso combinado:**
- MongoDB armazena perfis de usuários
- Redis cacheia sessões de login

---

### 4️⃣ Change Streams em Aplicações Real-time

Change streams **notificam alterações em coleções em tempo real**, úteis para:
- 📊 Dashboards que atualizam instantaneamente
- 💬 Apps de chat com mensagens novas
- 🔔 Notificações em tempo real

**Exemplo prático:**
```javascript
// Um app de chat usa watch para atualizar mensagens novas instantaneamente
watch([{ $match: { operationType: "insert" } }])
```

---

### 5️⃣ Índices e Escalabilidade

Índices **aceleram consultas** ao reduzir varreduras completas, essencial para grandes coleções.

**Cenário:**
- Em um app de busca, um índice em `nome` reduz o tempo de consulta de **milhões de documentos**
- Sem índice: Varredura completa (lento) ❌
- Com índice: Busca direta (rápido) ✅

---

### 6️⃣ Transações MongoDB vs SQL

| Aspecto | MongoDB | SQL |
|---------|---------|-----|
| **Tipo** | Multi-documento | Tabelas relacionais |
| **ACID** | Sim (desde v4.0) | Nativo e otimizado |
| **Overhead** | Maior (distribuído) | Menor |
| **Sintaxe** | `startSession()` | `BEGIN/COMMIT` |

**Exemplo:**
```javascript
// MongoDB
const session = client.startSession();
session.withTransaction(async () => { ... });

-- SQL
BEGIN;
  UPDATE ...;
  UPDATE ...;
COMMIT;
```
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04




---

<<<<<<< HEAD
## 10. Desafios Práticos

### Desafio 1: Sistema de E-commerce

1. Crie uma coleção **clientes** e insira 5 documentos com nome, email, cidade
2. Use `aggregate` para contar clientes por cidade e calcular a média de pedidos (assuma uma coleção **pedidos** com userId)
3. Crie um índice em **email** para buscas rápidas
4. Configure um `changeStream` para monitorar novos clientes

### Desafio 2: Análise de Logs

1. Crie uma coleção **logs** com campos timestamp, evento, usuario
2. Use `aggregate` para listar os 5 eventos mais frequentes por usuário
3. Adicione um índice **TTL** em timestamp para expirar logs após 30 dias
=======
## 🔟 Desafios Práticos

### 🏪 Desafio 1: Sistema de E-commerce

**Objetivo:** Criar uma base de dados de clientes e pedidos

1. **Crie uma coleção `clientes`** com 5 documentos contendo: `nome`, `email`, `cidade`

2. **Execute uma agregação** para:
   - Contar clientes por cidade
   - Calcular a média de pedidos (assuma uma coleção `pedidos` com `userId`)

3. **Crie um índice** em `email` para buscas rápidas

4. **Configure um changeStream** para monitorar novos clientes

---

### 📊 Desafio 2: Análise de Logs

**Objetivo:** Processar e analisar logs de aplicação

1. **Crie uma coleção `logs`** com campos: `timestamp`, `evento`, `usuario`

2. **Use aggregate** para listar os **5 eventos mais frequentes por usuário**

3. **Adicione um índice TTL** em `timestamp` para expirar logs após **30 dias**

   ```javascript
   createIndex({ timestamp: 1 }, { expireAfterSeconds: 2592000 })  // 30 dias
   ```
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04


---

<<<<<<< HEAD
## 11. Recursos
=======
## 📖 Recursos Recomendados

| Recurso | Link | Tipo |
|---------|------|------|
| **MongoDB University** | [MongoDB Basics](https://university.mongodb.com) | Curso |
| **Redis** | [Try Redis](https://try.redis.io) | Prática interativa |
| **AWS DynamoDB** | [DynamoDB Guide](https://docs.aws.amazon.com/dynamodb) | Documentação |
| **Livro** | NoSQL Distilled | Referência |
| **Autor** | Pramod J. Sadalage, Martin Fowler | Especialistas |
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04

- [MongoDB University](https://university.mongodb.com/) - MongoDB Basics
- [Try Redis](https://try.redis.io/) - Sandbox online para Redis
- [AWS DynamoDB Guide](https://docs.aws.amazon.com/dynamodb/) - Documentação oficial
- **Livro**: NoSQL Distilled (Pramod J. Sadalage, Martin Fowler)

---

<<<<<<< HEAD
## 12. Dicas para o Sucesso

### Ambiente
- Configure [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free tier) para testes

### Cronograma
- Dedique 1-2 horas/dia para explorar agregações e índices

### Prática Extra
- Integre MongoDB com uma API REST (ex.: Node.js, Projeto 10)

### Contexto 2025
- Prepare-se para MERN stack, microserviços e real-time apps

### Entrega
**Crie um Gist no GitHub com:**
- Respostas dos exercícios
- Diagramas conceituais
- Link de confirmação
=======
## ✨ Dicas para o Sucesso

### ⚙️ Ambiente
```bash
# Configure MongoDB Atlas (free tier) para testes
# 1. Acesse: https://www.mongodb.com/cloud/atlas
# 2. Crie uma conta gratuita
# 3. Crie um cluster M0 (free)
# 4. Obtenha a connection string
```

### ⏱️ Cronograma Sugerido
- **1-2 horas/dia** para explorar agregações e índices
- **Semana 1:** Operações básicas (insert, find, update)
- **Semana 2:** Agregações e pipelines
- **Semana 3:** Índices e otimizações
- **Semana 4:** Transações e change streams

### 🚀 Prática Extra
Integre MongoDB com uma **API REST** usando Node.js:
```bash
# Crie um projeto integrando MongoDB + Express
# Implemente CRUD completo (Create, Read, Update, Delete)
# Deploy em uma plataforma como Heroku ou Render
```

### 📌 Contexto 2025
Prepare-se para:
- 🔴 **MERN Stack** (MongoDB, Express, React, Node)
- 🏗️ **Microserviços** com NoSQL
- ⚡ **Aplicações Real-time** com Change Streams
- ☁️ **Cloud-native** com serverless

---

## 📤 Entrega Final

### 📋 Crie um Gist no GitHub com:

1. ✅ Respostas dos exercícios práticos (com código)
2. ✅ Respostas dos exercícios teóricos
3. ✅ Diagramas conceituais (ASCII ou imagens)
4. ✅ Exemplos práticos adicionais

> **Responda com o link do seu Gist** 🔗

---

## 🎓 Resumo Final

| Tópico | O Que Aprendeu |
|--------|----------------|
| **NoSQL** | Modelos flexíveis e escaláveis |
| **MongoDB** | Documentos JSON, agregações, índices |
| **Redis** | Cache ultrarrápido e filas |
| **DynamoDB** | Serverless e escalabilidade automática |
| **Operações** | CRUD, agregações, transações |
| **Índices** | Otimização e performance |
| **Change Streams** | Monitoramento em tempo real |
| **Aplicações** | E-commerce, analytics, real-time |

---

## 🚀 Próximos Passos

1. ✅ Configure MongoDB Atlas
2. ✅ Resolva todos os exercícios
3. ✅ Implemente os desafios práticos
4. ✅ Integre com um projeto real
5. ✅ Explore MERN Stack
6. ✅ Compartilhe seu aprendizado (Gist, Blog, GitHub)

**Sucesso na sua jornada NoSQL! 🎉**
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
