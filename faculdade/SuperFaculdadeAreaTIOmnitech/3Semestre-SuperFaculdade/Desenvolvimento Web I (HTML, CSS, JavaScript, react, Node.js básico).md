# 3º Semestre – Superfaculdade AreaTI Omnitech - Desenvolvimento Web I: HTML, CSS, JavaScript, React, Node.js Básico

> **Objetivo:** Aprender a criar aplicações web modernas e interativas, compreendendo a integração entre frontend (HTML, CSS, JS, React) e backend (Node.js) com comunicação via APIs REST e GraphQL.

---

## Visão Geral do Curso

| Tecnologia | Função |
|------------|--------|
| **HTML** | Estrutura semântica do conteúdo |
| **CSS** | Estilização e responsividade |
| **JavaScript** | Interatividade e lógica no cliente |
| **React** | Componentes reutilizáveis e gerenciamento de estado |
| **Node.js** | Backend, APIs REST, e processamento servidor |
| **HTTP/APIs** | Comunicação cliente-servidor |

---

## 1. HTML (Estrutura)

### 📌 Definição

Linguagem de marcação para estruturar conteúdo de forma semântica na web.

### 🏷️ Tags Fundamentais

| Tag | Descrição |
|-----|-----------|
| `<html>` | Raiz do documento |
| `<head>` | Metadados (título, scripts, estilos) |
| `<body>` | Conteúdo visível da página |
| `<div>` | Contêiner genérico para agrupamento |
| `<p>` | Parágrafo de texto |
| `<h1>` - `<h6>` | Títulos e subtítulos |
| `<form>` | Formulário interativo |
| `<input>` | Campo de entrada de dados |
| `<button>` | Botão acionável |
| `<a>` | Link (âncora) |
| `<img>` | Imagem |
| `<ul>`, `<ol>`, `<li>` | Listas |

### 💻 Exemplo Prático

```html
<form>
  <label for="nome">Nome:</label>
  <input type="text" id="nome" placeholder="Digite seu nome" required>
  <button type="submit">Enviar</button>
</form>
```

### 🎯 Aplicações

- Páginas web estruturadas
- Formulários interativos
- Layouts responsivos
- Conteúdo acessível

---

## 2. CSS (Estilização)

### 📌 Definição

Linguagem para estilizar elementos HTML com cores, fontes, layouts e efeitos visuais.

### 🎨 Conceitos Principais

- **Seletores:** Tags (`p`), classes (`.classe`), IDs (`#id`)
- **Propriedades:** `color`, `background`, `margin`, `padding`, `flex`, `grid`
- **Responsividade:** Media queries para dispositivos diferentes

### 💻 Exemplo Prático

```css
.botao {
  background-color: #2563eb;
  color: white;
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: 0.3s ease;
}

.botao:hover {
  background-color: #1e40af;
  transform: scale(1.05);
}

@media (max-width: 600px) {
  .botao {
    padding: 10px 20px;
    font-size: 16px;
  }
}
```

### 🎯 Aplicações

- Design visual atraente
- Layouts responsivos (mobile/tablet/desktop)
- Animações e transições
- Acessibilidade visual

---

## 3. JavaScript (Interatividade)

### 📌 Definição

Linguagem para adicionar lógica, validações e interatividade ao cliente (navegador).

### 🔧 Fundamentos

| Conceito | Descrição | Exemplo |
|----------|-----------|---------|
| **Variáveis** | Armazenam dados | `let nome = "Ana";` |
| **Funções** | Executam lógica reutilizável | `function somar(a, b) { return a + b; }` |
| **Arrow Functions** | Sintaxe moderna | `const soma = (a, b) => a + b;` |
| **DOM** | Manipulação de elementos HTML | `document.getElementById("id")` |
| **Eventos** | Respostas a ações do usuário | `element.addEventListener("click", fn)` |
| **Condições** | Lógica if/else/switch | `if (idade >= 18) { ... }` |
| **Loops** | Iteração (for, while, forEach) | `array.forEach(item => {...})` |
| **Objetos/Arrays** | Estruturas de dados | `{ nome: "Ana" }` ou `[1, 2, 3]` |
| **Classes (OOP)** | Orientação a Objetos | `class Pessoa { ... }` |

### 💻 Exemplo Prático

```javascript
// Validar formulário com eventos
document.getElementById("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("nome").value;
  
  if (input.trim() === "") {
    alert("Por favor, preencha o nome!");
  } else {
    alert(`Bem-vindo, ${input}!`);
  }
});

// Exemplo com classe
class Pessoa {
  constructor(nome, idade) {
    this.nome = nome;
    this.idade = idade;
  }
  
  apresentar() {
    return `Meu nome é ${this.nome} e tenho ${this.idade} anos.`;
  }
}

const pessoa = new Pessoa("Ana", 25);
console.log(pessoa.apresentar());
```

### 🎯 Aplicações

- Validação de formulários
- Animações e transições
- Chamadas a APIs (fetch)
- Manipulação de DOM em tempo real
- Eventos do usuário (clique, submissão, etc)

---

## 4. React (Interfaces Dinâmicas)

### 📌 Definição

Biblioteca JavaScript para criar interfaces reativas com componentes reutilizáveis. Permite criar aplicações de página única (SPAs) dinâmicas e performáticas.

### 🔧 Fundamentos

| Conceito | Descrição |
|----------|-----------|
| **Componentes** | Funções que retornam JSX (estrutura similar a HTML) |
| **Props** | Passam dados entre componentes (como parâmetros) |
| **Estado (useState)** | Gerencia dados que mudam dinamicamente |
| **Eventos** | onClick, onChange, onSubmit, etc |
| **Renderização de Listas** | Usar `.map()` para renderizar arrays |
| **Hooks** | Funções para adicionar funcionalidades (useState, useEffect, etc) |

### 💻 Exemplo Prático

```javascript
import { useState } from 'react';

function Contador() {
  const [cont, setCont] = useState(0);
  const [nome, setNome] = useState("");
  
  return (
    <div className="p-4">
      <h1>Olá, {nome || "Visitante"}!</h1>
      
      <p className="text-lg">Contagem: {cont}</p>
      <button 
        onClick={() => setCont(cont + 1)}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Incrementar
      </button>
      
      <input 
        type="text" 
        placeholder="Digite seu nome"
        onChange={(e) => setNome(e.target.value)}
        className="border p-2 mt-4"
      />
    </div>
  );
}

export default Contador;
```

### 🎯 Aplicações

- Single Page Applications (SPAs)
- Interfaces interativas e reativas
- Dashboards em tempo real
- Aplicações web performáticas

---

## 5. Node.js (Backend Básico)

### 📌 Definição

Ambiente JavaScript para executar código no servidor, permitindo criar APIs, servidores web e automações.

### 🔧 Fundamentos

| Conceito | Descrição |
|----------|-----------|
| **Módulos** | `require()` ou `import` para importar bibliotecas |
| **Express** | Framework popular para criar APIs REST |
| **Rotas** | Endpoints como `/` ou `/users/:id` |
| **Middleware** | Função que processa requisições |
| **Parâmetros** | Path (`/users/:id`), Query (`?nome=Ana`), Body (JSON) |
| **Status HTTP** | 200 (OK), 201 (Criado), 404 (Não encontrado), 500 (Erro) |

### 💻 Exemplo Prático

```javascript
const express = require("express");
const app = express();

// Middleware para processar JSON
app.use(express.json());

// Rota GET com parâmetro de caminho
app.get("/users/:id", (req, res) => {
  const id = req.params.id;
  res.json({ 
    id, 
    mensagem: `Dados do usuário ${id}` 
  });
});

// Rota POST com body
app.post("/users", (req, res) => {
  const { nome, email } = req.body;
  
  if (!nome || !email) {
    return res.status(400).json({ erro: "Nome e email são obrigatórios" });
  }
  
  res.status(201).json({ 
    mensagem: `Usuário ${nome} criado com sucesso`,
    email 
  });
});

// Iniciar servidor
app.listen(3000, () => {
  console.log("🚀 Servidor rodando em http://localhost:3000");
});
```

### 🎯 Aplicações

- APIs REST para aplicações web
- Servidores web
- Processamento de dados
- Automação de tarefas
- WebSockets para comunicação em tempo real

---

## 6. HTTP e APIs

### 🔗 HTTP (HyperText Transfer Protocol)

Protocolo de comunicação entre cliente (navegador) e servidor.

| Método | Função | Status |
|--------|--------|--------|
| **GET** | Obter dados | 200 (OK), 404 (Não encontrado) |
| **POST** | Criar recurso | 201 (Criado), 400 (Erro de validação) |
| **PUT** | Atualizar recurso | 200 (OK), 404 (Não encontrado) |
| **DELETE** | Remover recurso | 204 (Sem conteúdo), 404 (Não encontrado) |
| **PATCH** | Atualização parcial | 200 (OK) |

### 🔄 API REST

Arquitetura para APIs baseada em recursos, usando URLs e métodos HTTP padronizados.

**Exemplo de endpoints:**
```
GET  /users          → Lista todos os usuários
GET  /users/:id      → Retorna usuário específico
POST /users          → Cria novo usuário
PUT  /users/:id      → Atualiza usuário
DELETE /users/:id    → Deleta usuário
```

### ⚡ GraphQL

Linguagem de consulta que permite solicitar exatamente os dados necessários, evitando over-fetching.

```graphql
query {
  user(id: 1) {
    nome
    email
    posts {
      titulo
      conteudo
    }
  }
}
```

### 📝 Parâmetros, IDs e Body

| Tipo | Uso | Exemplo |
|------|-----|---------|
| **Path Params** | Identificadores de recursos | `/users/:id` |
| **Query Params** | Filtros e paginação | `/users?page=1&limit=10` |
| **Body** | Dados para POST/PUT | `{ "nome": "Ana", "email": "ana@email.com" }` |

### 💻 Exemplo Completo

```javascript
const express = require("express");
const app = express();
app.use(express.json());

let usuarios = [
  { id: 1, nome: "Ana", email: "ana@email.com" },
  { id: 2, nome: "Bruno", email: "bruno@email.com" }
];

// GET - Listar todos ou filtrar
app.get("/users", (req, res) => {
  const { nome } = req.query;
  let resultado = usuarios;
  
  if (nome) {
    resultado = usuarios.filter(u => u.nome.includes(nome));
  }
  
  res.json(resultado);
});

// GET - Um usuário específico
app.get("/users/:id", (req, res) => {
  const usuario = usuarios.find(u => u.id == req.params.id);
  
  if (!usuario) {
    return res.status(404).json({ erro: "Usuário não encontrado" });
  }
  
  res.json(usuario);
});

// POST - Criar usuário
app.post("/users", (req, res) => {
  const { nome, email } = req.body;
  
  if (!nome || !email) {
    return res.status(400).json({ erro: "Nome e email obrigatórios" });
  }
  
  const novoUsuario = {
    id: usuarios.length + 1,
    nome,
    email
  };
  
  usuarios.push(novoUsuario);
  res.status(201).json(novoUsuario);
});

// PUT - Atualizar usuário
app.put("/users/:id", (req, res) => {
  const usuario = usuarios.find(u => u.id == req.params.id);
  
  if (!usuario) {
    return res.status(404).json({ erro: "Usuário não encontrado" });
  }
  
  usuario.nome = req.body.nome || usuario.nome;
  usuario.email = req.body.email || usuario.email;
  
  res.json(usuario);
});

// DELETE - Remover usuário
app.delete("/users/:id", (req, res) => {
  const index = usuarios.findIndex(u => u.id == req.params.id);
  
  if (index === -1) {
    return res.status(404).json({ erro: "Usuário não encontrado" });
  }
  
  const usuarioRemovido = usuarios.splice(index, 1);
  res.json({ mensagem: "Usuário removido", usuario: usuarioRemovido[0] });
});

app.listen(3000, () => console.log("🚀 API rodando em porta 3000"));
```

---

## 7. Roadmap de Aprendizado

### 📅 Cronograma Sugerido (10 Semanas)

#### **Semanas 1-2: HTML** 🏗️

- Aprender tags fundamentais (`<div>`, `<form>`, `<input>`, `<h1>-<h6>`)
- Entender semântica e estrutura HTML
- Criar página estruturada com formulário
- ✅ **Exercício:** Estruturar um portfólio pessoal com seções (sobre, projetos, contato)

#### **Semanas 3-4: CSS** 🎨

- Dominar seletores (tags, classes, IDs)
- Aprender propriedades principais (margin, padding, display, flex, grid)
- Implementar responsividade com media queries
- Usar Tailwind CSS ou CSS puro
- ✅ **Exercício:** Criar layout responsivo que funciona em mobile, tablet e desktop

#### **Semanas 5-6: JavaScript** ⚡

- Variáveis, funções, objetos e arrays
- Manipulação de DOM
- Eventos (click, submit, change)
- Validações de formulário
- ✅ **Exercício:** Adicionar interatividade a um formulário com validações em tempo real

#### **Semanas 7-8: React** ⚛️

- Componentes funcionais
- Hooks (useState, useEffect)
- Props e composição de componentes
- Renderização de listas com `.map()`
- ✅ **Exercício:** Criar aplicação de lista de tarefas com adicionar/remover/marcar como concluída

#### **Semanas 9-10: Node.js e APIs** 🚀

- Configurar servidor Express
- Criar endpoints REST (GET, POST, PUT, DELETE)
- Trabalhar com parâmetros, query e body
- Explorar GraphQL básico
- ✅ **Exercício:** Criar API completa com CRUD de produtos

---

## 8. Exemplos Práticos Integrados

### 1️⃣ HTML + CSS + JavaScript (Login com Validação)

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Login</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      margin: 0;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    
    .container {
      background: white;
      padding: 40px;
      border-radius: 8px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
      width: 100%;
      max-width: 400px;
    }
    
    h1 { text-align: center; color: #333; }
    
    .form-group {
      margin: 15px 0;
    }
    
    label {
      display: block;
      margin-bottom: 5px;
      font-weight: bold;
      color: #555;
    }
    
    input {
      width: 100%;
      padding: 10px;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 14px;
      box-sizing: border-box;
    }
    
    input:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 5px rgba(102, 126, 234, 0.5);
    }
    
    button {
      width: 100%;
      padding: 12px;
      background: #667eea;
      color: white;
      border: none;
      border-radius: 4px;
      font-size: 16px;
      font-weight: bold;
      cursor: pointer;
      transition: background 0.3s;
    }
    
    button:hover {
      background: #764ba2;
    }
    
    .error {
      color: #e74c3c;
      font-size: 12px;
      margin-top: 5px;
    }
    
    .success {
      color: #27ae60;
      font-size: 14px;
      text-align: center;
      margin-top: 10px;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>Login</h1>
    <form id="loginForm">
      <div class="form-group">
        <label for="email">Email:</label>
        <input type="email" id="email" placeholder="seu@email.com" required>
        <div class="error" id="emailError"></div>
      </div>
      
      <div class="form-group">
        <label for="senha">Senha:</label>
        <input type="password" id="senha" placeholder="Mínimo 8 caracteres" required>
        <div class="error" id="senhaError"></div>
      </div>
      
      <button type="submit">Entrar</button>
      <div class="success" id="successMsg"></div>
    </form>
  </div>

  <script>
    const form = document.getElementById("loginForm");
    
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const email = document.getElementById("email").value;
      const senha = document.getElementById("senha").value;
      const emailError = document.getElementById("emailError");
      const senhaError = document.getElementById("senhaError");
      const successMsg = document.getElementById("successMsg");
      
      // Limpar mensagens anteriores
      emailError.textContent = "";
      senhaError.textContent = "";
      successMsg.textContent = "";
      
      // Validações
      let valido = true;
      
      if (!email.includes("@")) {
        emailError.textContent = "Email inválido!";
        valido = false;
      }
      
      if (senha.length < 8) {
        senhaError.textContent = "Senha deve ter no mínimo 8 caracteres!";
        valido = false;
      }
      
      if (valido) {
        successMsg.textContent = `✅ Login bem-sucedido! Bem-vindo, ${email}!`;
        form.reset();
      }
    });
  </script>
</body>
</html>
```

### 2️⃣ React (Lista de Tarefas com Estado)

```javascript
import { useState } from 'react';

function ListaTarefas() {
  const [tarefas, setTarefas] = useState([]);
  const [input, setInput] = useState("");
  
  const adicionarTarefa = () => {
    if (input.trim() !== "") {
      setTarefas([...tarefas, { id: Date.now(), texto: input, concluida: false }]);
      setInput("");
    }
  };
  
  const removerTarefa = (id) => {
    setTarefas(tarefas.filter(tarefa => tarefa.id !== id));
  };
  
  const marcarConcluida = (id) => {
    setTarefas(tarefas.map(tarefa => 
      tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
    ));
  };
  
  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-4">Minhas Tarefas</h1>
      
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && adicionarTarefa()}
          placeholder="Adicionar nova tarefa..."
          className="flex-1 border p-2 rounded"
        />
        <button
          onClick={adicionarTarefa}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Adicionar
        </button>
      </div>
      
      <ul className="space-y-2">
        {tarefas.map(tarefa => (
          <li
            key={tarefa.id}
            className={`flex items-center justify-between p-3 border rounded ${
              tarefa.concluida ? "bg-green-100" : "bg-white"
            }`}
          >
            <span
              className={`flex-1 cursor-pointer ${
                tarefa.concluida ? "line-through text-gray-500" : ""
              }`}
              onClick={() => marcarConcluida(tarefa.id)}
            >
              {tarefa.texto}
            </span>
            <button
              onClick={() => removerTarefa(tarefa.id)}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            >
              Remover
            </button>
          </li>
        ))}
      </ul>
      
      <p className="mt-4 text-gray-600">
        Total: {tarefas.length} | Concluídas: {tarefas.filter(t => t.concluida).length}
      </p>
    </div>
  );
}

export default ListaTarefas;
```

### 3️⃣ Node.js com Express (API CRUD de Produtos)

```javascript
const express = require("express");
const app = express();
app.use(express.json());

// Dados simulados
let produtos = [
  { id: 1, nome: "Notebook", preco: 3000, estoque: 5 },
  { id: 2, nome: "Mouse", preco: 50, estoque: 20 },
  { id: 3, nome: "Teclado", preco: 150, estoque: 10 }
];

// ✅ GET - Listar todos os produtos
app.get("/produtos", (req, res) => {
  const { precoMin, precoMax } = req.query;
  
  let resultado = produtos;
  
  if (precoMin) resultado = resultado.filter(p => p.preco >= precoMin);
  if (precoMax) resultado = resultado.filter(p => p.preco <= precoMax);
  
  res.json(resultado);
});

// ✅ GET - Obter produto específico
app.get("/produtos/:id", (req, res) => {
  const produto = produtos.find(p => p.id == req.params.id);
  
  if (!produto) {
    return res.status(404).json({ erro: "Produto não encontrado" });
  }
  
  res.json(produto);
});

// ✅ POST - Criar novo produto
app.post("/produtos", (req, res) => {
  const { nome, preco, estoque } = req.body;
  
  if (!nome || !preco || estoque === undefined) {
    return res.status(400).json({ 
      erro: "Nome, preço e estoque são obrigatórios" 
    });
  }
  
  const novoProduto = {
    id: produtos.length > 0 ? Math.max(...produtos.map(p => p.id)) + 1 : 1,
    nome,
    preco,
    estoque
  };
  
  produtos.push(novoProduto);
  res.status(201).json({ mensagem: "Produto criado!", produto: novoProduto });
});

// ✅ PUT - Atualizar produto
app.put("/produtos/:id", (req, res) => {
  const produto = produtos.find(p => p.id == req.params.id);
  
  if (!produto) {
    return res.status(404).json({ erro: "Produto não encontrado" });
  }
  
  if (req.body.nome) produto.nome = req.body.nome;
  if (req.body.preco) produto.preco = req.body.preco;
  if (req.body.estoque !== undefined) produto.estoque = req.body.estoque;
  
  res.json({ mensagem: "Produto atualizado!", produto });
});

// ✅ DELETE - Remover produto
app.delete("/produtos/:id", (req, res) => {
  const index = produtos.findIndex(p => p.id == req.params.id);
  
  if (index === -1) {
    return res.status(404).json({ erro: "Produto não encontrado" });
  }
  
  const produtoRemovido = produtos.splice(index, 1);
  res.json({ mensagem: "Produto removido!", produto: produtoRemovido[0] });
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
  console.log(`📍 GET  /produtos`);
  console.log(`📍 GET  /produtos/:id`);
  console.log(`📍 POST /produtos`);
  console.log(`📍 PUT  /produtos/:id`);
  console.log(`📍 DELETE /produtos/:id`);
});
```

---

## 9. Mini Exercícios





Crie um formulário HTML com CSS (estilize com borda e hover) e JavaScript para validar senha (mínimo 8 caracteres).



Crie um componente React que exibe uma lista de tarefas com botão para marcar como concluída.



Configure um servidor Node.js com Express que retorna uma lista de usuários em /users e aceita POST com body { nome, email }.



Escreva uma query GraphQL para buscar um usuário por ID com campos nome e email.

Mini Exercícios Teóricos





Explique o papel de <form> e <input> em HTML e como JavaScript interage com eles.



Por que usar useState em React? Dê um exemplo.



Qual a diferença entre API REST e GraphQL em termos de consulta de dados?



Como parâmetros de URL e body são usados em APIs REST?
---

## 9. Mini Exercícios

### 🎯 Exercícios Práticos

#### **Nível 1: Básico**

1. **Validação de Formulário**
   - Crie um formulário HTML com campos de email e senha
   - Adicione estilos CSS (cores, padding, hover)
   - Use JavaScript para validar: senha mínimo 8 caracteres, email com @

2. **Componente React Simples**
   - Crie um componente que exibe uma lista de produtos
   - Use `useState` para adicionar/remover produtos
   - Adicione um botão para cada ação

3. **API Node.js Básica**
   - Crie um servidor Express com rota GET `/items`
   - Retorne um array com alguns itens em JSON

#### **Nível 2: Intermediário**

4. **Login Responsivo (HTML + CSS + JS)**
   - Crie página de login com validação avançada
   - Layout responsivo (mobile/tablet/desktop)
   - Mensagens de erro/sucesso dinâmicas

5. **App de Tarefas em React**
   - Criar, listar, editar e deletar tarefas
   - Marcar tarefas como concluídas
   - Contador de tarefas ativas/concluídas

6. **CRUD API Node.js**
   - Endpoints GET, POST, PUT, DELETE
   - Validações de entrada
   - Status HTTP apropriados

#### **Nível 3: Avançado**

7. **Integração Frontend + Backend**
   - React conectando em API Node.js
   - Exibir dados dinâmicos do servidor
   - Criar/atualizar dados via formulário

8. **GraphQL Query**
   - Estruture dados em GraphQL
   - Execute queries para obter informações específicas

---

### 📋 Exercícios Teóricos

1. **HTML & JavaScript**
   - Qual é o propósito de `<form>` e `<input>` em HTML?
   - Como JavaScript interage com eles via DOM?

2. **React & Estado**
   - Por que usar `useState` em React?
   - Quando você precisa de estado vs props?

3. **APIs e Arquitetura**
   - Qual a diferença entre API REST e GraphQL em termos de consulta?
   - Por que GraphQL pode ser mais eficiente?

4. **Parâmetros em APIs**
   - Como diferem path params, query params e body?
   - Dê exemplos de quando usar cada um

---

## 10. Respostas dos Exercícios

### ✅ Soluções Sugeridas

#### **Exercício 1: Validação de Formulário (Nível 1)**

```html
<!DOCTYPE html>
<html>
<head>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: Arial; background: #f5f5f5; }
    .container { max-width: 400px; margin: 50px auto; background: white; padding: 20px; border-radius: 8px; }
    .form-group { margin: 15px 0; }
    label { display: block; margin-bottom: 5px; font-weight: bold; }
    input { width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px; }
    button { width: 100%; padding: 10px; background: #2563eb; color: white; border: none; border-radius: 4px; cursor: pointer; }
    button:hover { background: #1e40af; }
    .error { color: red; font-size: 12px; }
    .success { color: green; font-size: 12px; }
  </style>
</head>
<body>
  <div class="container">
    <h2>Validação de Formulário</h2>
    <form id="form">
      <div class="form-group">
        <label>Email:</label>
        <input type="email" id="email" required>
        <div class="error" id="emailMsg"></div>
      </div>
      <div class="form-group">
        <label>Senha:</label>
        <input type="password" id="senha" required>
        <div class="error" id="senhaMsg"></div>
      </div>
      <button type="submit">Enviar</button>
      <div class="success" id="success"></div>
    </form>
  </div>

  <script>
    document.getElementById("form").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("email").value;
      const senha = document.getElementById("senha").value;
      let valido = true;

      // Limpar mensagens
      document.getElementById("emailMsg").textContent = "";
      document.getElementById("senhaMsg").textContent = "";
      document.getElementById("success").textContent = "";

      if (!email.includes("@")) {
        document.getElementById("emailMsg").textContent = "Email inválido!";
        valido = false;
      }

      if (senha.length < 8) {
        document.getElementById("senhaMsg").textContent = "Mínimo 8 caracteres!";
        valido = false;
      }

      if (valido) {
        document.getElementById("success").textContent = "✅ Enviado com sucesso!";
        document.getElementById("form").reset();
      }
    });
  </script>
</body>
</html>
```

#### **Exercício 2: Componente React (Nível 1)**

```javascript
import { useState } from 'react';

function ListaProdutos() {
  const [produtos, setProdutos] = useState([
    { id: 1, nome: "Notebook", preco: 3000 },
    { id: 2, nome: "Mouse", preco: 50 }
  ]);

  const remover = (id) => {
    setProdutos(produtos.filter(p => p.id !== id));
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Produtos</h2>
      <ul className="space-y-2">
        {produtos.map(prod => (
          <li key={prod.id} className="flex justify-between items-center p-3 bg-gray-100 rounded">
            <span>{prod.nome} - R${prod.preco}</span>
            <button onClick={() => remover(prod.id)} className="bg-red-500 text-white px-3 py-1 rounded">
              Remover
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListaProdutos;
```

#### **Exercício 3: API Node.js Básica (Nível 1)**

```javascript
const express = require("express");
const app = express();

app.get("/items", (req, res) => {
  const items = [
    { id: 1, nome: "Item 1", descricao: "Primeiro item" },
    { id: 2, nome: "Item 2", descricao: "Segundo item" }
  ];
  res.json(items);
});

app.listen(3000, () => console.log("✅ Servidor em porta 3000"));
```

---

## 11. Recursos e Ferramentas

### 🔧 Ferramentas Essenciais

| Ferramenta | Propósito |
|-----------|----------|
| **VS Code** | Editor de código |
| **Node.js** | Runtime JavaScript |
| **Git** | Controle de versão |
| **Postman** | Testar APIs |
| **Chrome DevTools** | Debug no navegador |
| **Tailwind CSS** | Framework CSS utilitário |
| **Vercel/Netlify** | Deploy frontend |
| **Heroku/Railway** | Deploy backend |

### 📚 Recursos de Aprendizado

- [MDN Web Docs](https://developer.mozilla.org) - Documentação web
- [React Docs](https://react.dev) - Documentação React
- [Express.js](https://expressjs.com) - Documentação Express
- [Node.js](https://nodejs.org) - Documentação Node.js
- [CSS Tricks](https://css-tricks.com) - Dicas de CSS

---

## 📊 Resumo do Curso

```
HTML   → Estrutura
  ↓
CSS    → Estilização  
  ↓
JS     → Interatividade
  ↓
React  → Componentes Dinâmicos
  ↓
Node.js → Backend & APIs
```

**Objetivo Final:** Criar aplicações web completas (fullstack) com frontend em React e backend em Node.js!

---

**Atualizado em:** Janeiro 2026  
**Nível:** Iniciante a Intermediário  
**Duração:** 10 semanas  
**Status:** ✅ Pronto para começar





Formulário com Validação:

<form id="form">
  <input type="password" id="senha" placeholder="Senha" class="border p-2 m-2" required>
  <button type="submit" class="bg-green-500 text-white p-2 hover:bg-green-700">Enviar</button>
</form>
<style>
  button { border-radius: 4px; }
</style>
<script>
  document.getElementById("form").addEventListener("submit", (e) => {
    e.preventDefault();
    const senha = document.getElementById("senha").value;
    alert(senha.length >= 8 ? "Senha válida!" : "Senha deve ter 8+ caracteres!");
  });
</script>



Componente React:

import { useState } from 'react';
function Tarefas() {
  const [tarefas, setTarefas] = useState(["Estudar", "Codar"]);
  const marcarConcluida = (index) => {
    const novasTarefas = tarefas.filter((_, i) => i !== index);
    setTarefas(novasTarefas);
  };
  return (
    <ul className="list-disc pl-6">
      {tarefas.map((tarefa, index) => (
        <li key={index}>
          {tarefa} <button onClick={() => marcarConcluida(index)} className="text-red-500">Concluir</button>
        </li>
      ))}
    </ul>
  );
}



Servidor Node.js:

const express = require("express");
const app = express();
app.use(express.json());
const usuarios = [{ id: 1, nome: "Ana", email: "ana@email.com" }];
app.get("/users", (req, res) => res.json(usuarios));
app.post("/users", (req, res) => {
  const { nome, email } = req.body;
  usuarios.push({ id: usuarios.length + 1, nome, email });
  res.status(201).json({ mensagem: "Usuário criado" });
});
app.listen(3000, () => console.log("Servidor na porta 3000"));



Query GraphQL:

query {
  user(id: 1) {
    nome
    email
  }
}