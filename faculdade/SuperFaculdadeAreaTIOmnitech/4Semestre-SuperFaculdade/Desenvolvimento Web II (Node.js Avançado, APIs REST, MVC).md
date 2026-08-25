# 4º Semestre – Superfaculdade AreaTIOmnitech - Desenvolvimento Web II (Node.js Avançado, APIs REST, MVC)
Desenvolvimento Web II aprofunda conceitos de construção de aplicações web escaláveis, com foco em Node.js avançado, APIs REST e o padrão MVC. Esta seção explora assincronismo, escalabilidade, gerenciamento de estado, princípios RESTful e a separação de responsabilidades no MVC, preparando para arquiteturas modernas como microserviços e aplicações full-stack.
=======
# 4º Semestre – Superfaculdade AreaTIOmnitech  
## 🌐 Desenvolvimento Web II: Node.js Avançado, APIs REST e MVC
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04

> **Arquiteturas Escaláveis e Modernas**  
> APIs RESTful com padrão MVC e JavaScript Assíncrono

## 1. Fundamentos de Desenvolvimento Web Avançado

### Definição

Construção de aplicações web com foco em performance, escalabilidade e modularidade, usando tecnologias modernas como Node.js para back-end assíncrono.

### Conceitos-Chave  

Assincronismo: Gerencia operações não bloqueantes (ex.: async/await, Promises) para lidar com I/O intensivo (ex.: chamadas a banco de dados).  
Escalabilidade Vertical/Horizontal: Vertical adiciona recursos a um servidor; horizontal distribui carga entre múltiplos servidores (ex.: clusters Node.js, balanceadores de carga).  
Gerenciamento de Estado: Controle de sessões (ex.: cookies, JWT) e estados em aplicações distribuídas (ex.: Redis para cache de sessões).  
Middleware: Funções que processam requisições antes dos controladores (ex.: autenticação, logging).  
- REST Principles: Stateless, recursos como URIs, métodos HTTP padronizados.
- MVC: Separação de Model (dados/lógica), View (interface), Controller (fluxo/entrada).

### Aplicações

APIs para apps mobile, SPAs (React, Vue), microserviços, sistemas real-time (ex.: chat com WebSockets).

## 2. APIs REST

### Definição

Modelo de arquitetura para comunicação entre sistemas, baseado em recursos (URIs), métodos HTTP e statelessness.

### Princípios REST  

- **Stateless**: Cada requisição contém todas as informações necessárias, sem dependência de estado no servidor.
- **Recursos como URIs**: Ex.: `/api/usuarios/123` representa um usuário específico.
- **Métodos HTTP**:
  - **GET**: Recupera dados (ex.: lista de usuários).
  - **POST**: Cria recursos (ex.: novo usuário).
  - **PUT/PATCH**: Atualiza recursos (ex.: modifica dados de um usuário).
  - **DELETE**: Remove recursos.

- **Status Codes**:
  - **200 OK**: Sucesso.
  - **201 Created**: Recurso criado.
  - **400 Bad Request**: Erro na requisição.
  - **401 Unauthorized**: Autenticação falhou.
  - **404 Not Found**: Recurso não encontrado.
  - **500 Internal Server Error**: Erro no servidor.

- **Autenticação**: Tokens (JWT), OAuth 2.0, API keys.

### Exemplo de Endpoints  

- **GET** `/api/usuarios`: Lista todos os usuários.
- **POST** `/api/usuarios`: Cria um novo usuário.
- **PUT** `/api/usuarios/123`: Atualiza o usuário com ID 123.
- **DELETE** `/api/usuarios/123`: Remove o usuário com ID 123.

### Aplicações

Integração com front-ends (React, Angular), comunicação entre microserviços, APIs públicas.

## 3. MVC (Model-View-Controller)

### Definição

Padrão de arquitetura que separa responsabilidades:

- **Model**: Gerencia dados e lógica de negócios (ex.: interação com banco de dados).
- **View**: Apresenta dados ao usuário (ex.: HTML, JSON em APIs).
- **Controller**: Processa entradas do usuário e coordena Model e View.

### Benefícios  

- **Manutenção**: Código modular facilita alterações.
- **Escalabilidade**: Separação permite equipes trabalharem em camadas distintas.
- **Testabilidade**: Controladores e modelos podem ser testados isoladamente.

### Exemplo

- **Model**: Função que consulta usuários no MongoDB.
- **Controller**: Recebe requisição HTTP, chama o Model e retorna resposta JSON.
- **View**: JSON retornado pela API ou interface no front-end.


## 4. Node.js Avançado

### Definição

Ambiente de execução JavaScript server-side, baseado em eventos e I/O assíncrono, ideal para APIs e sistemas real-time.

### Conceitos-Chave  

- **Event Loop**: Gerencia operações assíncronas (ex.: callbacks, Promises, async/await).
- **Modules**: CommonJS (require) ou ES Modules (import).
- **Express.js**: Framework para criar APIs REST rapidamente.
- **Middleware**: Funções como `express.json()`, autenticação, logging.
- **Clustering**: Usa múltiplos processos para escalabilidade (ex.: módulo cluster).
- **WebSockets**: Comunicação bidirecional com socket.io para apps real-time.

### Aplicações

APIs REST, servidores de chat, streaming, integração com MongoDB/Redis.

## 5. Exemplos Práticos

### Configuração de API REST com Node.js e Express

**Instalar dependências:**

=======
Desenvolvimento Web II aprofunda conceitos de construção de aplicações web escaláveis, com foco em Node.js avançado, APIs REST e o padrão MVC. Esta seção explora assincronismo, escalabilidade, gerenciamento de estado, princípios RESTful e a separação de responsabilidades no MVC.

---

## 📚 História e Contexto

O desenvolvimento web evoluiu na década de 2010 com:
- 🚀 Crescimento de aplicações **single-page (SPAs)**
- 🔄 Arquiteturas **distribuídas** e **microserviços**
- ⚡ **Node.js (2009)** revolucionou o back-end com JavaScript assíncrono
- 📡 **APIs REST** se tornaram padrão para comunicação entre sistemas
- 🏗️ **Padrão MVC** organiza código para manutenção e escalabilidade

### 🎯 Contexto 2025
Essas tecnologias são fundamentais para:
- ✅ Microserviços
- ✅ Aplicações serverless
- ✅ Stacks como MERN (MongoDB, Express, React, Node.js)
- ✅ Arquiteturas cloud-native

---

## 1️⃣ Fundamentos de Desenvolvimento Web Avançado

### 📖 Definição
Construção de aplicações web com foco em:
- 🚀 **Performance**
- 📈 **Escalabilidade**
- 🧩 **Modularidade**

Usando tecnologias modernas como Node.js para back-end assíncrono.

### 🔑 Conceitos-Chave

| Conceito | Descrição | Exemplo |
|----------|-----------|---------|
| **Assincronismo** | Operações não bloqueantes | `async/await`, `Promises` |
| **Escalabilidade Vertical** | Adiciona recursos ao servidor | ⬆️ CPU, RAM |
| **Escalabilidade Horizontal** | Distribui carga entre servidores | 🔄 Clusters, load balancer |
| **Gerenciamento de Estado** | Controle de sessões | 🔐 JWT, cookies, Redis |
| **Middleware** | Processa requisições | 🔗 Autenticação, logging |
| **REST Principles** | Stateless, recursos, HTTP | 📡 URIs, métodos GET/POST |
| **MVC** | Separação de responsabilidades | 🏗️ Model, View, Controller |

### 🎯 Aplicações Principais
- 📱 APIs para apps mobile
- ⚛️ SPAs (React, Vue, Angular)
- 🏢 Microserviços
- 💬 Sistemas real-time (chat, notificações)

---

## 2️⃣ APIs REST

### 📖 Definição
Modelo de arquitetura para comunicação entre sistemas:
- 🌐 Baseado em **recursos** (URIs)
- 📡 **Métodos HTTP** padronizados
- 🔗 **Stateless** (sem dependência de estado)

### 🔑 Princípios REST

#### Stateless
Cada requisição contém todas as informações necessárias, sem dependência de estado no servidor.
```javascript
// Cada requisição é independente
GET /api/usuarios/123 
// Servidor não precisa "lembrar" do cliente
```

#### Recursos como URIs
Identificam dados de forma única e intuitiva:
```javascript
GET    /api/usuarios      // Listar todos
GET    /api/usuarios/123  // Obter um específico
POST   /api/usuarios      // Criar novo
PUT    /api/usuarios/123  // Atualizar
DELETE /api/usuarios/123  // Deletar
```

### 📋 Métodos HTTP

| Método | Uso | Exemplo |
|--------|-----|---------|
| **GET** | Recupera dados | `GET /api/usuarios` |
| **POST** | Cria recursos | `POST /api/usuarios` |
| **PUT** | Atualiza completo | `PUT /api/usuarios/123` |
| **PATCH** | Atualiza parcial | `PATCH /api/usuarios/123` |
| **DELETE** | Remove recursos | `DELETE /api/usuarios/123` |

### 🎯 Status Codes

| Código | Significado | Caso de Uso |
|--------|-------------|-----------|
| **200** | OK | ✅ Sucesso na requisição |
| **201** | Created | ✅ Recurso criado |
| **204** | No Content | ✅ Deletado com sucesso |
| **400** | Bad Request | ❌ Erro na requisição |
| **401** | Unauthorized | 🔐 Autenticação falhou |
| **404** | Not Found | 🔍 Recurso não encontrado |
| **500** | Server Error | ⚠️ Erro no servidor |

### 🔐 Autenticação
- 🔑 **Tokens (JWT)** - Mais moderno
- 🌐 **OAuth 2.0** - Para integração social
- 🔓 **API Keys** - Simples para APIs públicas

### 📝 Exemplos de Endpoints

```javascript
GET    /api/usuarios           // Listar todos
POST   /api/usuarios           // Criar novo
PUT    /api/usuarios/123       // Atualizar ID 123
DELETE /api/usuarios/123       // Remover ID 123
GET    /api/usuarios/123/posts // Posts do usuário 123
```

### 🎯 Aplicações
- 🔌 Integração com front-ends (React, Angular)
- 🔄 Comunicação entre microserviços
- 📱 APIs públicas para desenvolvedores

---

## 3️⃣ MVC (Model-View-Controller)

### 📖 Definição
Padrão arquitetural que **separa responsabilidades**:

```
┌─────────────┐
│   MODEL     │  Gerencia dados e lógica
│ (Banco)     │
└─────────────┘
       ▲
       │
       │
┌─────────────┐      ┌──────────────┐
│ CONTROLLER  │──────▶   VIEW       │
│ (Lógica)    │      │  (Interface) │
└─────────────┘      └──────────────┘
```

| Camada | Responsabilidade | Exemplo |
|--------|-----------------|---------|
| **Model** | Dados + Lógica de negócios | Consulta MongoDB, validações |
| **View** | Apresenta dados | JSON em APIs, HTML |
| **Controller** | Processa entrada do usuário | Recebe HTTP, coordena Model/View |

### ✨ Benefícios

| Benefício | Impacto |
|-----------|---------|
| 📝 **Manutenção** | Código modular facilita alterações |
| 📈 **Escalabilidade** | Equipes trabalham em camadas distintas |
| ✅ **Testabilidade** | Controllers e Models testáveis isoladamente |
| 🔄 **Reutilização** | Lógica compartilhada entre views |

### 🔄 Exemplo de Fluxo MVC

```
1. Client faz requisição
   ↓
2. Router chama Controller
   ↓
3. Controller consulta Model (banco)
   ↓
4. Model retorna dados
   ↓
5. Controller prepara resposta
   ↓
6. View retorna JSON/HTML
   ↓
7. Client recebe resposta
```


---

## 4️⃣ Node.js Avançado

### 📖 Definição
Ambiente de execução **JavaScript server-side**:
- 🔄 Baseado em **eventos** e **I/O assíncrono**
- ⚡ Ideal para APIs e sistemas real-time
- 🚀 Escalabilidade com clustering

### 🔑 Conceitos-Chave

| Conceito | O que é | Exemplo |
|----------|---------|---------|
| **Event Loop** | Gerencia operações assíncronas | Processa callbacks, Promises |
| **Modules** | Sistema de importação | `require()` (CommonJS) ou `import` (ES6) |
| **Express.js** | Framework web rápido | Cria APIs REST em minutos |
| **Middleware** | Funções processadoras | `express.json()`, autenticação |
| **Clustering** | Múltiplos processos | Escalabilidade horizontal |
| **WebSockets** | Comunicação bidirecional | `socket.io` para real-time |

### 🔄 Event Loop (Assincronismo)

```javascript
// O Event Loop permite isso:
console.log('1. Inicio');
await database.query();  // Aguarda sem bloquear
console.log('2. Enquanto aguarda, atende outros clientes!');
console.log('3. Resultado chegou!');
```

**Vantagem:** Um servidor Node.js pode atender **milhares** de requisições simultâneas!

### 🎯 Aplicações
- 📡 APIs REST (Express.js)
- 💬 Servidores de chat (WebSockets)
- 📊 Streaming de dados
- 🔗 Integração com MongoDB/Redis

---

## 5️⃣ Exemplos Práticos

### 🚀 Passo 1: Configuração Inicial

**Instalar dependências:**
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
```bash
mkdir api-rest
cd api-rest
npm init -y
npm install express mongoose dotenv
```

### Estrutura MVC Simples

**Model (models/Usuario.js):**

```javascript  
=======
---

### 🏗️ Passo 2: Estrutura MVC Simples

#### **Model** (models/Usuario.js)
```javascript
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
const mongoose = require('mongoose');

const usuarioSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  idade: Number
});

module.exports = mongoose.model('Usuario', usuarioSchema);
```

**Controller (controllers/usuarioController.js):**

```javascript  
=======
#### **Controller** (controllers/usuarioController.js)
```javascript
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
const Usuario = require('../models/Usuario');

// GET - Listar todos
exports.getUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuario.find();
    res.status(200).json(usuarios);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar usuários' });
  }
};

// POST - Criar novo
exports.createUsuario = async (req, res) => {
  try {
    const usuario = new Usuario(req.body);
    await usuario.save();
    res.status(201).json(usuario);
  } catch (error) {
    res.status(400).json({ error: 'Erro ao criar usuário' });
  }
};

// PUT - Atualizar
exports.updateUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true }
    );
    if (!usuario) return res.status(404).json({ error: 'Usuário não encontrado' });
    res.status(200).json(usuario);
  } catch (error) {
    res.status(400).json({ error: 'Erro ao atualizar usuário' });
  }
};

// DELETE - Remover
exports.deleteUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findByIdAndDelete(req.params.id);
    if (!usuario) return res.status(404).json({ error: 'Usuário não encontrado' });
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: 'Erro ao deletar usuário' });
  }
};
```

**Rotas (routes/usuarioRoutes.js):**

```javascript  
=======
#### **Rotas** (routes/usuarioRoutes.js)
```javascript
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuarioController');

router.get('/', usuarioController.getUsuarios);
router.post('/', usuarioController.createUsuario);
router.put('/:id', usuarioController.updateUsuario);
router.delete('/:id', usuarioController.deleteUsuario);

module.exports = router;
```

**Servidor (server.js):**

```javascript  
=======
#### **Servidor** (server.js)
```javascript
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const usuarioRoutes = require('./routes/usuarioRoutes');

dotenv.config();
const app = express();
app.use(express.json());

// Conectar ao MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log('✅ Conectado ao MongoDB'))
  .catch(err => console.error('❌ Erro ao conectar:', err));

// Rotas
app.use('/api/usuarios', usuarioRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
```

### Autenticação com JWT

**Instalar:** `npm install jsonwebtoken`

**Middleware de autenticação:**

```javascript  const jwt = require('jsonwebtoken');
=======
app.listen(PORT, () => console.log(`🚀 Servidor rodando na porta ${PORT}`));
```

---

### 🔐 Autenticação com JWT

**Instalar:**
```bash
npm install jsonwebtoken
```

**Middleware de Autenticação:**
```javascript
const jwt = require('jsonwebtoken');
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04

const authMiddleware = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ error: 'Token não fornecido' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Token inválido' });
  }
};
```

**Proteger rota:**

```javascript
router.get('/protegida', authMiddleware, (req, res) => res.json({ msg: 'Rota protegida' }));
```

### Escalabilidade com Clustering

**Usar módulo cluster:**

```javascript  const cluster = require('cluster');
=======
module.exports = authMiddleware;
```

**Proteger Rota:**
```javascript
const authMiddleware = require('../middleware/authMiddleware');

router.get('/protegida', authMiddleware, (req, res) => {
  res.json({ msg: 'Rota protegida', usuario: req.user });
});
```

---

### 🔄 Escalabilidade com Clustering

Usar múltiplos processos para aproveitar CPUs:

```javascript
const cluster = require('cluster');
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
const os = require('os');
const express = require('express');

if (cluster.isMaster) {
  const numCPUs = os.cpus().length;
  
  console.log(`🚀 Master ${process.pid} iniciando ${numCPUs} workers`);
  
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();  // Cria um worker por CPU
  }
} else {
  const app = express();
  
  app.get('/', (req, res) => {
    res.send(`API rodando no worker ${process.pid}`);
  });
  
  app.listen(3000, () => {
    console.log(`Worker ${process.pid} escutando na porta 3000`);
  });
}
```

## 6. Mini Exercícios Práticos

1. Crie uma API REST com Express.js que gerencie uma coleção produtos (campos: id, nome, preco, categoria). Implemente endpoints GET `/produtos`, POST `/produtos`, PUT `/produtos/:id`, DELETE `/produtos/:id`.
2. Adicione um middleware de autenticação JWT a um endpoint protegido (ex.: GET `/produtos/protegido`).
3. Implemente uma rota que use `aggregate` do MongoDB para calcular a média de preços por categoria.
4. Configure um cluster Node.js para rodar a API em múltiplos processos.
5. Crie uma rota que retorne status 404 se o produto não for encontrado.
=======
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04


## 7. Mini Exercícios Teóricos

1. Explique a diferença entre escalabilidade vertical e horizontal, com exemplos.
2. Por que APIs REST são stateless? Cite uma vantagem disso.
3. Como o padrão MVC melhora a manutenção de uma aplicação? Dê um exemplo.
4. Qual a função de um middleware em Express.js? Dê um exemplo prático.
5. Como o event loop do Node.js lida com operações assíncronas? Explique com um cenário.
6. Por que status codes como 201 e 204 são importantes em APIs REST?


## 8. Respostas dos Exercícios Práticos

### 1. API REST para Produtos
=======
---

## 6️⃣ Mini Exercícios Práticos

> 💪 Realize essas tarefas para consolidar seu conhecimento

1. **API REST para Produtos**  
   Crie uma API com endpoints `GET`, `POST`, `PUT`, `DELETE` para gerenciar produtos com campos: `id`, `nome`, `preco`, `categoria`

2. **Autenticação JWT**  
   Adicione middleware JWT a um endpoint protegido (ex.: `GET /produtos/protegido`)

3. **Agregação MongoDB**  
   Implemente uma rota que calcule a **média de preços por categoria** usando `aggregate`

4. **Clustering Node.js**  
   Configure um cluster para rodar a API em **múltiplos processos** (um por CPU)

5. **Status 404**  
   Crie uma rota que retorne status `404` se o produto não for encontrado
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04

**Model (models/Produto.js):**

```javascript  
=======
---

## 7️⃣ Mini Exercícios Teóricos

> 🧠 Responda com base no conteúdo aprendido

1. **Escalabilidade Vertical vs Horizontal**  
   Explique a diferença com exemplos práticos

2. **Por que REST é Stateless?**  
   Cite uma vantagem disso para escalabilidade

3. **MVC e Manutenção**  
   Como o padrão MVC melhora a manutenção? Dê um exemplo

4. **Middleware em Express.js**  
   Qual a função? Dê um exemplo prático

5. **Event Loop do Node.js**  
   Como lida com operações assíncronas? Explique com um cenário

6. **Status Codes em REST**  
   Por que 201 e 204 são importantes?


---

## 8️⃣ Respostas dos Exercícios Práticos

### ✅ 1. API REST para Produtos

**Model (models/Produto.js):**
```javascript
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
const mongoose = require('mongoose');

const produtoSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  nome: { type: String, required: true },
  preco: { type: Number, required: true },
  categoria: String
});

module.exports = mongoose.model('Produto', produtoSchema);
```

**Controller (controllers/produtoController.js):**

```javascript  
=======
```javascript
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
const Produto = require('../models/Produto');

exports.getProdutos = async (req, res) => {
  try {
    const produtos = await Produto.find();
    res.status(200).json(produtos);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar produtos' });
  }
};

exports.createProduto = async (req, res) => {
  try {
    const produto = new Produto(req.body);
    await produto.save();
    res.status(201).json(produto);
  } catch (error) {
    res.status(400).json({ error: 'Erro ao criar produto' });
  }
};

exports.updateProduto = async (req, res) => {
  try {
    const produto = await Produto.findOneAndUpdate(
      { id: req.params.id }, 
      req.body, 
      { new: true }
    );
    if (!produto) return res.status(404).json({ error: 'Produto não encontrado' });
    res.status(200).json(produto);
  } catch (error) {
    res.status(400).json({ error: 'Erro ao atualizar produto' });
  }
};

exports.deleteProduto = async (req, res) => {
  try {
    const produto = await Produto.findOneAndDelete({ id: req.params.id });
    if (!produto) return res.status(404).json({ error: 'Produto não encontrado' });
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: 'Erro ao deletar produto' });
  }
};
```

**Rotas (routes/produtoRoutes.js):**

```javascript  
=======
```javascript
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
const express = require('express');
const router = express.Router();
const produtoController = require('../controllers/produtoController');

router.get('/', produtoController.getProdutos);
router.post('/', produtoController.createProduto);
router.put('/:id', produtoController.updateProduto);
router.delete('/:id', produtoController.deleteProduto);

module.exports = router;
```

### 2. Middleware JWT

**Proteger endpoint:**

```javascript
router.get('/protegido', authMiddleware, (req, res) => res.json({ msg: 'Acesso autorizado' }));
```
=======
---

### ✅ 2. Proteger com JWT

```javascript
router.get('/protegido', authMiddleware, (req, res) => {
  res.json({ msg: 'Acesso autorizado', usuario: req.user });
});
```

---
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04

### ✅ 3. Agregação - Média por Categoria

```javascript
router.get('/media-por-categoria', async (req, res) => {
  try {
    const resultado = await Produto.aggregate([
      { $group: { _id: "$categoria", mediaPreco: { $avg: "$preco" } } }
    ]);
    res.status(200).json(resultado);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao calcular média' });
  }
});
```

---

### ✅ 4. Clustering

```javascript
const cluster = require('cluster');
const os = require('os');

if (cluster.isMaster) {
  const numCPUs = os.cpus().length;
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }
} else {
  app.listen(PORT, () => console.log(`Worker ${process.pid} na porta ${PORT}`));
}
```

---

### ✅ 5. Status 404

Já implementado nos métodos `updateProduto` e `deleteProduto` do controller!


---

## 9️⃣ Respostas dos Exercícios Teóricos

### 1️⃣ Escalabilidade Vertical vs Horizontal

**Vertical (Scale Up):**
- Aumenta recursos em **um único servidor**
- Exemplo: Adicionar mais RAM/CPU
- ❌ Limite físico de hardware
- ❌ Downtime para upgrade

**Horizontal (Scale Out):**
- Adiciona **mais servidores** à infraestrutura
- Exemplo: Usar 5 servidores Node.js + load balancer
- ✅ Sem limite teórico
- ✅ Sem downtime

**Decisão:** Horizontal é mais escalável para **grandes sistemas** como e-commerce com milhões de usuários!

---

### 2️⃣ Por que REST é Stateless?

**Definição:** Cada requisição contém **todas** as informações necessárias, sem dependência de estado anterior.

**Vantagem:**
```
Servidor A         Servidor B         Servidor C
GET /usuarios/123  GET /usuarios/123  GET /usuarios/123

Todos retornam o mesmo resultado!
Não precisa "lembrar" qual servidor atendeu antes.
```

✅ **Facilita escalabilidade horizontal** - cliente pode ser redirecionado para qualquer servidor!

---

### 3️⃣ MVC e Manutenção

MVC **separa responsabilidades**, facilitando alterações:

**Exemplo:**
```
Alterar lógica de busca?
❌ Toca tudo (sem MVC)
✅ Só edita Model (com MVC)

Alterar formato de resposta?
❌ Altera tudo
✅ Só edita View (com MVC)

Corrigir bug na validação?
❌ Afeta tudo
✅ Apenas Controller/Model (com MVC)
```

**Resultado:** Código mais limpo, testável e reutilizável!

---

### 4️⃣ Middleware em Express.js

**Função:** Processa requisições **antes** das rotas.

**Exemplos:**
```javascript
app.use(express.json())              // Parse JSON
app.use(authMiddleware)              // Verifica token
app.use((req, res, next) => {        // Logging
  console.log(`${req.method} ${req.url}`);
  next();
})
```

**Fluxo:**
```
Requisição → [Middleware 1] → [Middleware 2] → [Rota] → Resposta
```

---

### 5️⃣ Event Loop e Assincronismo

**Problema sem assincronismo:**
```javascript
// ❌ Bloqueia tudo enquanto aguarda
resultado = database.query();  // Aguarda 1 segundo
console.log('Pronto');         // Só executa após 1 segundo
// Enquanto aguarda, não atende outros clientes!
```

**Com assincronismo:**
```javascript
// ✅ Não bloqueia
await database.query();        // Inicia consulta
// Enquanto aguarda, atende 1000 outros clientes!
console.log('Pronto');         // Executa quando resultado chega
```

**Event Loop faz isso:**
1. Delega I/O (banco, arquivo) a threads separadas
2. Continua processando outras requisições
3. Quando resultado chega, executa callback

**Vantagem:** Um servidor Node.js pode atender **milhares** de requisições simultâneas! 🚀

---

### 6️⃣ Status Codes em REST

| Código | Uso | Padrão |
|--------|-----|--------|
| **201** | Criou recurso | POST retorna 201, não 200 |
| **204** | Deletou sem retorno | DELETE retorna 204, vazio |

**Importância:**
- 📋 **Padronização** - Cliente sabe exatamente o que aconteceu
- 🔧 **Debugging** - Fácil identificar problemas
- 🔄 **Interoperabilidade** - Qualquer cliente entende a API




---

## 🔟 Desafios Práticos

### 🛒 Desafio 1: Sistema de E-commerce

**Objetivo:** Criar uma API completa de clientes e pedidos

1. **Endpoints para Clientes**
   - `GET /api/clientes` - Listar todos
   - `POST /api/clientes` - Criar novo
   - `PUT /api/clientes/:id` - Atualizar
   - `DELETE /api/clientes/:id` - Deletar

2. **Endpoints para Pedidos**
   - `GET /api/pedidos` - Listar todos
   - `POST /api/pedidos` - Criar novo (protegido com JWT)
   - `GET /api/pedidos/cliente/:clienteId` - Pedidos de um cliente

3. **Agregação**
   - Rota que calcula o **total de pedidos por cliente** usando `aggregate`

---

### ⚡ Desafio 2: Sistema Real-time com WebSockets

**Objetivo:** Notificações de novos pedidos em tempo real

1. **Integrar Socket.io**
   ```bash
   npm install socket.io
   ```

2. **Monitorar com Change Streams**
   - Usar MongoDB `changeStreams` para disparar eventos
   - Quando um novo pedido é criado, notificar clientes conectados

3. **Cliente Web**
   - Conectar via Socket.io
   - Receber notificações de novos pedidos em tempo real

---

### 🌐 Desafio 3: Deploy e Escalabilidade

1. **Configurar Clustering** para múltiplos processos
2. **Adicionar Load Balancer** (nginx)
3. **Monitorar Performance** com ferramentas


---

## 📖 Recursos Recomendados

| Recurso | Link | Tipo |
|---------|------|------|
| **MDN Web Docs** | [REST Principles](https://developer.mozilla.org/en-US/docs/Glossary/REST) | Conceitos |
| **Express.js** | [Official Guide](https://expressjs.com) | Documentação |
| **Node.js** | [Official Docs](https://nodejs.org/docs) | Referência |
| **Livro** | Clean Architecture | Padrões de design |
| **Autor** | Robert C. Martin | Especialista |
| **Vídeos** | freeCodeCamp Node.js | Tutorial |


---

## ✨ Dicas para o Sucesso

### ⚙️ Ambiente
```bash
# Setup inicial
Node.js 18+
npm ou yarn
MongoDB Atlas (free tier)
VS Code com REST Client extension
```

### ⏱️ Cronograma Sugerido
- **Semana 1:** Fundamentos REST e MVC
- **Semana 2:** APIs REST com Express
- **Semana 3:** Autenticação JWT e Middleware
- **Semana 4:** Clustering e otimizações

**Dedicação:** 1-2 horas/dia para praticar endpoints e autenticação

### 🚀 Prática Extra

**Integre com front-end React (Projeto 10):**
```bash
# Crie componentes que consomem a API
# GET /api/usuarios → Listar usuários
# POST /api/usuarios → Criar novo
# Adicione autenticação no front-end
```

### 📌 Contexto 2025

Prepare-se para:
- 🔴 **MERN Stack** completo
- 🏗️ **Microserviços** com Node.js
- ☁️ **Serverless** (AWS Lambda, Vercel)
- 📡 **Real-time** com WebSockets
- 🐳 **Docker** e container orquestração

---

## 🎓 Resumo Final

| Tópico | O Que Aprendeu |
|--------|----------------|
| **APIs REST** | Princípios RESTful, endpoints, status codes |
| **MVC** | Separação Model/View/Controller |
| **Node.js** | Event loop, assincronismo, clusters |
| **Express** | Criação de APIs rapidamente |
| **Autenticação** | JWT e middleware de proteção |
| **Escalabilidade** | Clustering e distribuição de carga |
| **Banco de Dados** | Integração com MongoDB |
| **Real-time** | WebSockets e change streams |

---

## 🚀 Próximos Passos

1. ✅ Configure um projeto Node.js completo
2. ✅ Implemente todos os endpoints CRUD
3. ✅ Adicione autenticação JWT
4. ✅ Crie aggregations no MongoDB
5. ✅ Configure clustering
6. ✅ Integre com React (front-end)
7. ✅ Deploy em produção (Heroku, Railway)
8. ✅ Compartilhe no GitHub

---

## 📤 Entrega Final

### 📋 Crie um Gist no GitHub com:

1. ✅ Respostas dos exercícios práticos (com código)
2. ✅ Respostas dos exercícios teóricos
3. ✅ **Diagramas UML do MVC** (classes, relacionamentos)
4. ✅ **Diagrama de arquitetura** (Cliente → API → Banco)
5. ✅ **Exemplos de requisições HTTP** (curl ou Postman)

> **Responda com o link do seu Gist** 🔗

---

**Sucesso na sua jornada Node.js! 🚀🎉**