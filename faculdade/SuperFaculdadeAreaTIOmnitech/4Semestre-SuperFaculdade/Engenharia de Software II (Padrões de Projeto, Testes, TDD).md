# 4º Semestre – Superfaculdade AreaTIOmnitech
🔹 Engenharia de Software II (Padrões de Projeto, Testes, TDD)
Engenharia de Software II foca em criar software robusto e escalável por meio de padrões de projeto, testes unitários e de integração e TDD (Test-Driven Development). Esta seção explora soluções reutilizáveis para problemas comuns, estratégias de teste para garantir qualidade e a prática de escrever testes antes do código, alinhando-se com as demandas de equipes ágeis em 2025, especialmente em microserviços e SaaS.
=======
## 🏗️ Engenharia de Software II: Padrões de Projeto, Testes e TDD

> **Código Robusto, Escalável e Testado**
> Design Patterns, Testes Automatizados e Test-Driven Development

Engenharia de Software II foca em criar software robusto e escalável por meio de padrões de projeto, testes unitários e de integração e TDD (Test-Driven Development).

---

## 📚 História e Contexto

**Origem dos Padrões:**
- 📖 **Design Patterns** (Gang of Four, 1994) - Soluções testadas para problemas recorrentes
- 🧪 **Testes Automatizados** - Ganho de força com metodologias ágeis (XP, Scrum, 2000s)
- 🔄 **TDD** - Tornou-se padrão em equipes modernas

### 🎯 Contexto 2025
Essenciais para:
- ✅ Microserviços distribuídos
- ✅ CI/CD e entrega contínua
- ✅ Equipes ágeis
- ✅ Sistemas escaláveis

1. Fundamentos de Engenharia de Software II

### Definição

Engenharia de Software II visa construir sistemas robustos, manuteníveis e escaláveis, usando padrões de projeto, testes automatizados e TDD para garantir qualidade e flexibilidade.

### Conceitos-Chave  

- **Padrões de Projeto**: Soluções reutilizáveis para problemas comuns, organizadas em categorias (criacionais, estruturais, comportamentais).
- **Testes**:
  - **Unitários**: Testam funções ou componentes isolados (ex.: uma função de cálculo).
  - **Integração**: Testam interações entre componentes (ex.: API com banco de dados).
  - **End-to-End (E2E)**: Testam fluxos completos do sistema (ex.: jornada do usuário).

- **Padrões de Projeto (Design Patterns)**: São soluções reutilizáveis para problemas recorrentes no desenvolvimento de software.
  - **Criacionais** → relacionados à criação de objetos.
  - **Estruturais** → organização e composição de classes/objetos.
  - **Comportamentais** → comunicação e responsabilidades entre objetos.

- **TDD (Test-Driven Development)**: Metodologia que prioriza escrever testes antes do código, seguindo o ciclo: Teste → Código → Refatoração.
- **Qualidade de Software**: Garante conformidade com requisitos funcionais e não funcionais (ex.: desempenho, segurança).
- **CI/CD**: Integração contínua (CI) e entrega contínua (CD) dependem de testes automatizados para validação rápida.

### Aplicações

Desenvolvimento de APIs, microserviços, sistemas SaaS, aplicações full-stack (ex.: MERN stack).

## 2. Padrões de Projeto

### Definição

Soluções padronizadas para problemas comuns de design, categorizadas em:

- **Criacionais**: Gerenciam criação de objetos (ex.: Singleton, Factory).
- **Estruturais**: Organizam relações entre objetos (ex.: Adapter, Facade).
- **Comportamentais**: Gerenciam interações entre objetos (ex.: Strategy, Observer).

### Padrões Comuns

#### Singleton
Garante uma única instância de uma classe (ex.: conexão com banco de dados).

```javascript
=======
### 📋 Roadmap Alinhado
- ✨ Seção 22: Testes
- ✨ Seção 25: Design Patterns

---

## 💡 Boas Práticas de Engenharia de Software

| Princípio | Descrição | Benefício |
|-----------|-----------|----------|
| **SOLID** | 5 princípios para código limpo | 🎯 Manutenibilidade |
| **DRY** | Don't Repeat Yourself | 🔄 Sem duplicação |
| **KISS** | Keep It Simple, Stupid | ⚡ Simplicidade |
| **Clean Code** | Nomes claros, funções pequenas | 📖 Legibilidade |

---

## 1️⃣ Fundamentos de Engenharia de Software II

### 📖 Definição
Construção de sistemas robustos, manuteníveis e escaláveis:
- 🧩 **Padrões de Projeto** - Soluções reutilizáveis
- 🧪 **Testes Automatizados** - Validação contínua
- 🔄 **TDD** - Código com testes primeiro

### 🔑 Conceitos-Chave

| Conceito | Descrição | Exemplo |
|----------|-----------|---------|
| **Padrões** | Soluções testadas | Criacionais, Estruturais, Comportamentais |
| **Testes Unitários** | Funções isoladas | Função de cálculo |
| **Testes Integração** | Interação de componentes | API + banco de dados |
| **Testes E2E** | Fluxos completos | Jornada do usuário |
| **TDD** | Teste → Código → Refator | Ciclo Red-Green-Refactor |
| **Qualidade** | Requisitos funcionais/não-funcionais | Performance, segurança |
| **CI/CD** | Integração e entrega contínua | Testes automatizados |

### 🧩 Categorias de Padrões

| Tipo | Responsabilidade | Exemplos |
|------|-----------------|---------|
| **Criacionais** | Criação de objetos | Singleton, Factory |
| **Estruturais** | Composição de objetos | Adapter, Facade |
| **Comportamentais** | Interações entre objetos | Strategy, Observer |

### 🎯 Aplicações
- 📡 APIs REST
- 🏢 Microserviços
- 💼 Sistemas SaaS
- ⚛️ Full-stack MERN

---

## 2️⃣ Padrões de Projeto

### 📖 Definição
Soluções **padronizadas para problemas comuns** de design de software:
- 🎯 Reutilizáveis
- ⏱️ Testadas
- 📚 Bem documentadas

### 🧩 Padrões Principais

#### 🔐 Singleton - Uma única instância
Garante que existe apenas **uma instância** de uma classe:
```javascript
class Database {
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
  constructor() {
    if (!Database.instance) {
      Database.instance = this;
      this.connection = "MongoDB conectado";
    }
    return Database.instance;
  }
}
const db1 = new Database();
const db2 = new Database();
console.log(db1 === db2); // true
```

#### Factory
Cria objetos sem especificar a classe exata (ex.: fábrica de conexões).

```javascript
=======
console.log(db1 === db2); // true ✅ Mesma instância!
```

**Uso:** Conexões de banco, loggers, configurações globais

---

#### 🏭 Factory - Criação dinâmica
Cria objetos **sem especificar a classe exata**:
```javascript
class ConnectionFactory {
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
  createConnection(type) {
    if (type === "MongoDB") return { connect: () => "MongoDB conectado" };
    if (type === "Redis") return { connect: () => "Redis conectado" };
  }
}
const factory = new ConnectionFactory();
const conn = factory.createConnection("MongoDB");
console.log(conn.connect()); // MongoDB conectado
```

#### Strategy
Define algoritmos intercambiáveis (ex.: estratégias de pagamento).

```javascript
=======
console.log(conn.connect()); // MongoDB conectado ✅
```

**Uso:** Criação dinâmica em sistemas escaláveis

---

#### 🔄 Strategy - Algoritmos intercambiáveis
Permite **trocar algoritmos em tempo de execução**:
```javascript
class Pagamento {
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
  constructor(strategy) {
    this.strategy = strategy;
  }
  processar(valor) {
    return this.strategy.executar(valor);
  }
}
class Pix { executar(valor) { return `Pix de R$${valor}`; } }
class Cartao { executar(valor) { return `Cartão de R$${valor}`; } }
const pagamento = new Pagamento(new Pix());
console.log(pagamento.processar(100)); // Pix de R$100
```

#### Observer
Notifica objetos de mudanças de estado (ex.: eventos em tempo real).

```javascript
=======
console.log(pagamento.processar(100)); // Pix de R$100 ✅
```

**Uso:** Métodos de pagamento, autenticação flexível

---

#### 👁️ Observer - Notificações de mudanças
Notifica objetos sobre **mudanças de estado**:
```javascript
class Subject {
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
  constructor() { this.observers = []; }
  addObserver(observer) { this.observers.push(observer); }
  notify(data) { this.observers.forEach(obs => obs.update(data)); }
}
class Observer {
  update(data) { console.log(`Recebido: ${data}`); }
}
const subject = new Subject();
subject.addObserver(new Observer());
subject.notify("Novo evento"); // Recebido: Novo evento
```

### Aplicações

- **Singleton**: Conexões de banco em APIs.
- **Factory**: Criação dinâmica de objetos em sistemas escaláveis.
- **Strategy**: Lógica de negócios flexível (ex.: métodos de autenticação).
- **Observer**: Notificações em apps real-time (ex.: chat com WebSockets).
=======
subject.notify("Novo evento"); // Recebido: Novo evento ✅
```
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04

**Uso:** Apps real-time, notificações, eventos

## 3. Testes

### Definição

Processo de validar o comportamento do software em diferentes níveis:

- **Unitários**: Testam unidades isoladas (ex.: função específica).
- **Integração**: Testam interação entre módulos (ex.: API com banco).
- **E2E**: Testam fluxos completos do usuário (ex.: login até checkout).

### Ferramentas

- **Jest**: Framework para testes JavaScript, popular em Node.js/React.
- **Mocha**: Framework flexível, usado com Chai para asserções.
- **Supertest**: Testa endpoints HTTP em APIs.
- **Cypress**: Testes E2E para aplicações web.

### Exemplo com Jest (Teste Unitário)

**Função a testar:**

=======
---

### 💡 Aplicações Práticas

| Padrão | Uso | Exemplo |
|--------|-----|---------|
| **Singleton** | Recursos únicos | Conexão MongoDB |
| **Factory** | Criação dinâmica | Tipos de produtos |
| **Strategy** | Lógica flexível | Métodos de pagamento |
| **Observer** | Notificações | Chat em tempo real |

---

## 3️⃣ Testes

### 📖 Definição
Processo de **validar o comportamento** do software em diferentes níveis:

| Tipo | Escopo | Exemplo |
|------|--------|---------|
| **Unitários** | Unidades isoladas | Função específica |
| **Integração** | Interação entre módulos | API + banco |
| **E2E** | Fluxo completo | Login até checkout |

### 🛠️ Ferramentas Principais

| Ferramenta | Tipo | Uso |
|-----------|------|-----|
| **Jest** | Unitários | Node.js, React |
| **Mocha** | Unitários | Flexível, personalizável |
| **Supertest** | Integração | Endpoints HTTP |
| **Cypress** | E2E | Aplicações web |

---

### ✅ Exemplo com Jest (Teste Unitário)

**Função a testar:**
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
```javascript
// math.js
module.exports.sum = (a, b) => a + b;
```

**Teste:**

=======
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
```javascript
// math.test.js
const { sum } = require('./math');
test('soma 2 + 3 deve retornar 5', () => {
  expect(sum(2, 3)).toBe(5);
});
```

### Exemplo com Supertest (Teste de Integração)

**API Express:**

=======
---

### ✅ Exemplo com Supertest (Teste de Integração)

**API Express:**
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
```javascript
// server.js
const express = require('express');
const app = express();
app.get('/api/soma', (req, res) => {
  res.json({ resultado: Number(req.query.a) + Number(req.query.b) });
});
module.exports = app;
```

**Teste:**

=======
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
```javascript
// server.test.js
const request = require('supertest');
const app = require('./server');
test('GET /api/soma deve somar dois números', async () => {
  const res = await request(app).get('/api/soma?a=2&b=3');
  expect(res.status).toBe(200);
  expect(res.body.resultado).toBe(5);
});
```

### Aplicações

- Garantir robustez em APIs REST e microserviços.
- Validar fluxos em aplicações full-stack.
- Reduzir bugs em produção com CI/CD.
=======
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04

### 🎯 Aplicações
- ✅ APIs REST robustas
- ✅ Microserviços confiáveis
- ✅ Redução de bugs em produção
- ✅ CI/CD automatizado

## 4. TDD (Test-Driven Development)

### Definição

Metodologia ágil em que testes são escritos antes do código, seguindo o ciclo:

**Teste → Código → Refatoração**

### Ciclo do TDD

1. **Red** → Escreve o teste que falha.
2. **Green** → Escreve o código mínimo para passar o teste.
3. **Refactor** → Refatora mantendo os testes passando.

### Passos

1. **Escrever Teste**: Definir comportamento esperado.
2. **Executar Teste**: Verificar falha (red).
3. **Escrever Código**: Implementar funcionalidade mínima para passar no teste (green).
4. **Refatorar**: Melhorar o código mantendo testes passando.
5. **Repetir**: Continuar o ciclo para novas funcionalidades.

### Exemplo TDD

**Teste Primeiro (calculadora.test.js):**

```javascript
=======
---

## 4️⃣ TDD (Test-Driven Development)

### 📖 Definição
Metodologia ágil em que **testes são escritos ANTES do código**.

### 🔄 Ciclo Red-Green-Refactor

```
🔴 RED       → Escreve teste que falha
   ↓
🟢 GREEN     → Escreve código mínimo para passar
   ↓
🟡 REFACTOR  → Melhora código mantendo testes verdes
```

---

### 📝 Passo a Passo

1. **Escrever Teste:** Definir comportamento esperado
2. **Executar Teste:** Verificar falha (🔴 RED)
3. **Escrever Código:** Implementar mínimo para passar (🟢 GREEN)
4. **Refatorar:** Melhorar mantendo testes verdes (🟡 REFACTOR)
5. **Repetir:** Continuar para novas funcionalidades

---

### ✅ Exemplo TDD

**Passo 1: Teste Primeiro (calculadora.test.js)**
```javascript
const Calculadora = require('./calculadora');
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
test('multiplicar 2 * 3 deve retornar 6', () => {
  const calc = new Calculadora();
  expect(calc.multiplicar(2, 3)).toBe(6);
});
```

**Código Mínimo (calculadora.js):**

=======
**Passo 2: Código Mínimo (calculadora.js) - 🟢 GREEN**
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
```javascript
class Calculadora {
  multiplicar(a, b) {
    return a * b;
  }
}
module.exports = Calculadora;
```

**Refatorar (se necessário):** Adicionar validações ou otimizar.

### Benefícios

- Código mais limpo e modular.
- Alta cobertura de testes.
- Redução de defeitos em produção.

### Aplicações

- Desenvolvimento de APIs, bibliotecas e sistemas críticos.
- Integração com pipelines CI/CD para validação contínua.
=======
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04

**Passo 3: Refatoração (se necessário) - 🟡 REFACTOR**
- Adicionar validações
- Otimizar performance
- Melhorar legibilidade

## 5. Alinhamento com Engenharia de Requisitos (3º Semestre)

Engenharia de Software II complementa os conceitos de Engenharia de Software I:

- **Requisitos**: Definidos na elicitação (3º semestre) são validados por testes (4º semestre).
- **UML**: Diagramas de classes e sequência orientam a aplicação de padrões de projeto (ex.: Factory para classes modeladas).
- **Metodologias Ágeis**: Scrum e Kanban (3º semestre) integram TDD e CI/CD para entregas iterativas.

**Exemplo**: Um requisito funcional ("calcular total de pedido") é implementado com TDD, usando o padrão Strategy para diferentes métodos de cálculo.

## 6. Mini Exercícios Práticos

1. Implemente o padrão Singleton para uma classe de conexão com MongoDB.
2. Crie um teste unitário com Jest para uma função que calcula o desconto de um produto (ex.: 10% para preços > 100).
3. Desenvolva uma API REST com Express que usa o padrão Strategy para processar diferentes tipos de pagamento (Pix, Cartão).
4. Escreva um teste de integração com Supertest para um endpoint GET `/api/usuarios` que retorna uma lista de usuários.
5. Aplique TDD para implementar uma função que valida e-mails (ex.: retorna true se contém "@" e ".com").
6. Configure um pipeline CI/CD simulado (ex.: script Jest) para rodar testes automaticamente.

## 7. Mini Exercícios Teóricos

1. Explique a diferença entre padrões criacionais e comportamentais, com exemplos.
2. Por que TDD melhora a qualidade do software? Cite uma vantagem prática.
3. Como o padrão Singleton pode ser útil em uma aplicação real? Dê um exemplo.
4. Qual a diferença entre testes unitários e de integração? Explique com um cenário.
5. Como padrões de projeto se integram com metodologias ágeis como Scrum?
6. Por que refatoração é essencial no TDD? Dê um exemplo de refatoração.

## 8. Respostas dos Exercícios Práticos

### 1. Singleton para Conexão MongoDB

=======
### ✨ Benefícios do TDD

| Benefício | Impacto |
|-----------|---------|
| **Código limpo** | Funções pequenas e focadas |
| **Modularidade** | Fácil de testar isoladamente |
| **Cobertura** | Testes abrangentes |
| **Confiança** | Menos bugs em produção |

### 🎯 Aplicações
- 📡 Desenvolvimento de APIs
- 📚 Bibliotecas críticas
- 🏢 Sistemas distribuídos
- 🔄 CI/CD automatizado

---

## 5️⃣ Alinhamento com Engenharia de Requisitos (3º Semestre)

Engenharia de Software II **complementa** conceitos do 3º Semestre:

| Conceito | 3º Semestre | 4º Semestre |
|----------|-----------|----------|
| **Requisitos** | Elicitação | Validação por testes |
| **UML** | Diagramas de classes | Guiam padrões de projeto |
| **Ágil** | Scrum/Kanban | TDD + CI/CD |

**Exemplo:** Requisito "calcular total de pedido" → Implementado com TDD + Strategy pattern para diferentes métodos de cálculo.

---

## 6️⃣ Mini Exercícios Práticos

> 💪 Realize essas tarefas para consolidar seu conhecimento

1. **Singleton para MongoDB**
   Implemente uma classe de conexão com instância única

2. **Teste Unitário com Jest**
   Função que calcula 10% de desconto para preços > 100

3. **API Strategy (Pagamentos)**
   Express com padrão Strategy para Pix e Cartão

4. **Teste Integração (Supertest)**
   Endpoint `GET /api/usuarios` retornando lista

5. **TDD para Validação E-mail**
   Função que valida se contém "@" e ".com"

6. **Pipeline CI/CD Simulado**
   Script Jest para rodar testes automaticamente

---

## 7️⃣ Mini Exercícios Teóricos

> 🧠 Responda com base no conteúdo aprendido

1. **Diferença Fundamental**
   Explique padrões criacionais vs comportamentais com exemplos

2. **Por que TDD?**
   Como melhora a qualidade? Cite uma vantagem prática

3. **Singleton em Produção**
   Como é útil? Dê um exemplo real

4. **Testes Unitários vs Integração**
   Diferenças? Explique com um cenário

5. **Padrões + Scrum**
   Como se integram? Dê um exemplo

6. **Refatoração em TDD**
   Por que é essencial? Dê um exemplo

---

## 8️⃣ Respostas dos Exercícios Práticos

### ✅ 1. Singleton para MongoDB

>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
```javascript
// database.js
const mongoose = require('mongoose');
class Database {
  constructor() {
    if (!Database.instance) {
      this.connection = null;
      Database.instance = this;
    }
    return Database.instance;
  }
  async connect() {
    if (!this.connection) {
      this.connection = await mongoose.connect('mongodb://localhost:27017/test', {
        useNewUrlParser: true,
        useUnifiedTopology: true
      });
      console.log('MongoDB conectado');
    }
    return this.connection;
  }
}
module.exports = new Database();
```

**Uso:**

=======
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
```javascript
const db1 = require('./database');
const db2 = require('./database');
db1.connect(); // Conecta apenas uma vez
console.log(db1 === db2); // true
```

### 2. Teste Unitário com Jest (Desconto)

**Função:**

=======
console.log(db1 === db2); // true ✅
```

---

### ✅ 2. Teste Unitário com Jest (Desconto)

**Função:**
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
```javascript
// produto.js
module.exports.calcularDesconto = (preco) => {
  if (preco > 100) return preco * 0.9;
  return preco;
};
```

**Teste:**

=======
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
```javascript
// produto.test.js
const { calcularDesconto } = require('./produto');
test('preço > 100 deve ter 10% de desconto', () => {
  expect(calcularDesconto(200)).toBe(180);
  expect(calcularDesconto(50)).toBe(50);
});
```

### 3. API com Strategy (Pagamentos)

**Strategy:**

=======
---

### ✅ 3. API com Strategy (Pagamentos)

**Strategy:**
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
```javascript
// strategies/pagamento.js
class Pix {
  executar(valor) {
    return `Pix de R$${valor}`;
  }
}
class Cartao {
  executar(valor) {
    return `Cartão de R$${valor}`;
  }
}
class Pagamento {
  constructor(strategy) {
    this.strategy = strategy;
  }
  processar(valor) {
    return this.strategy.executar(valor);
  }
}
module.exports = { Pix, Cartao, Pagamento };
```

**API:**

=======
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
```javascript
// server.js
const express = require('express');
const { Pix, Cartao, Pagamento } = require('./strategies/pagamento');
const app = express();
app.use(express.json());
app.post('/api/pagamento', (req, res) => {
  const { tipo, valor } = req.body;
  const strategy = tipo === 'pix' ? new Pix() : new Cartao();
  const pagamento = new Pagamento(strategy);
  res.status(200).json({ resultado: pagamento.processar(valor) });
});
app.listen(3000, () => console.log('Servidor na porta 3000'));
```

### 4. Teste de Integração com Supertest

**API:**

=======
---

### ✅ 4. Teste de Integração com Supertest

**API:**
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
```javascript
// server.js
const express = require('express');
const app = express();
app.get('/api/usuarios', (req, res) => res.json([{ id: 1, nome: 'Ana' }, { id: 2, nome: 'João' }]));
module.exports = app;
```

**Teste:**

=======
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
```javascript
// server.test.js
const request = require('supertest');
const app = require('./server');
test('GET /api/usuarios deve retornar lista de usuários', async () => {
  const res = await request(app).get('/api/usuarios');
  expect(res.status).toBe(200);
  expect(res.body).toEqual([{ id: 1, nome: 'Ana' }, { id: 2, nome: 'João' }]);
});
```

### 5. TDD para Validação de E-mail

**Teste Primeiro:**

=======
---

### ✅ 5. TDD para Validação de E-mail

**Teste Primeiro:**
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
```javascript
// email.test.js
const { validarEmail } = require('./email');
test('valida e-mails corretos e incorretos', () => {
  expect(validarEmail('teste@dominio.com')).toBe(true);
  expect(validarEmail('invalido')).toBe(false);
});
```

**Código:**

=======
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
```javascript
// email.js
module.exports.validarEmail = (email) => {
  return email.includes('@') && email.includes('.com');
};
```

**Refatoração:**

=======
**Refatoração (melhorado):**
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
```javascript
// email.js (refatorado)
module.exports.validarEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.com$/;
  return regex.test(email);
};
```

### 6. Pipeline CI/CD Simulado

**Script Jest (package.json):**

=======
---

### ✅ 6. Pipeline CI/CD Simulado

**Script Jest (package.json):**
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
```json
"scripts": {
  "test": "jest --watchAll"
}
```

**Configuração:**

=======
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
```javascript
// jest.config.js
module.exports = {
  testEnvironment: 'node',
  coverageThreshold: {
    global: { branches: 80, functions: 80, lines: 80, statements: 80 }
  }
};
```

## 9. Respostas dos Exercícios Teóricos

### Padrões Criacionais vs. Comportamentais

- **Criacionais**: Focam na criação de objetos (ex.: Singleton garante uma instância única; Factory abstrai criação).
- **Comportamentais**: Gerenciam interações (ex.: Strategy troca algoritmos; Observer notifica mudanças).
- **Ex.**: Factory cria conexões de banco; Strategy alterna métodos de pagamento.

### TDD e Qualidade

TDD garante que o código atenda aos requisitos antes de ser escrito, reduzindo bugs.

**Vantagem**: Testes automatizados permitem refatoração segura (ex.: mudar lógica sem quebrar funcionalidade).

### Singleton em Aplicações Reais

Útil para recursos únicos, como conexões de banco ou loggers.

**Ex.**: Singleton para conexão MongoDB evita múltiplas conexões simultâneas.

### Testes Unitários vs. Integração

- **Unitários**: Testam funções isoladas (ex.: função sum(2, 3)).
- **Integração**: Testam interações (ex.: endpoint `/soma` com banco).
- **Ex.**: Testar uma função de cálculo (unitário) vs. testar se a API retorna dados do MongoDB (integração).

### Padrões e Scrum

Padrões como Factory e Strategy facilitam entregas iterativas, pois modularizam o código.

**Ex.**: Usar Strategy em um sprint para implementar múltiplos métodos de pagamento sem alterar o núcleo da aplicação.

### Refatoração no TDD

Refatoração melhora a legibilidade e performance sem mudar comportamento.

**Ex.**: Substituir uma validação simples de e-mail por regex, mantendo testes passando.

## 10. Desafios Práticos

### Desafio 1: Sistema de E-commerce

1. Implemente uma API REST com padrão Factory para criar diferentes tipos de produtos (ex.: físico, digital).
2. Escreva testes unitários com Jest para os métodos de criação.
3. Adicione testes de integração com Supertest para os endpoints.

### Desafio 2: Notificações Real-time

1. Use o padrão Observer para notificar usuários sobre novos pedidos.
2. Implemente com Node.js e socket.io.
3. Escreva testes unitários para o Subject e Observers.

## 11. Recursos

- Livro: Design Patterns (Gamma, Helm, Johnson, Vlissides).
- Jest: Official Docs.
- Mocha: Official Docs.
- freeCodeCamp: TDD Tutorial.
- Clean Code: A Handbook of Agile Software Craftsmanship (Robert C. Martin).

## 12. Dicas para o Sucesso

- **Ambiente**: Configure Jest/Mocha para testes e MongoDB Atlas para integração.
- **Cronograma**: 1-2 horas/dia para praticar TDD e padrões.
- **Prática Extra**: Integre uma API REST (Projeto 10) com testes automatizados.
- **Contexto 2025**: Prepare-se para microserviços, CI/CD e equipes ágeis.

### Entrega

Crie um Gist no GitHub com respostas dos exercícios, testes e diagramas UML dos padrões. Responda com o link.
=======
---

## 9️⃣ Respostas dos Exercícios Teóricos

### 1️⃣ Padrões Criacionais vs Comportamentais

**Criacionais:**
- Focam na **criação de objetos**
- Singleton garante uma instância única
- Factory abstrai criação complexa

**Comportamentais:**
- Gerenciam **interações** entre objetos
- Strategy permite trocar algoritmos
- Observer notifica mudanças de estado

**Exemplos:**
- 🏭 Factory cria conexões de banco
- 💳 Strategy alterna métodos de pagamento

---

### 2️⃣ Por que TDD?

**Benefício principal:** Código atende aos requisitos **antes** de ser escrito

**Vantagem prática:**
- ✅ Testes automatizados permitem refatoração segura
- ✅ Mudar lógica sem quebrar funcionalidade existente
- ✅ Menos bugs em produção

---

### 3️⃣ Singleton em Produção

**Útil para recursos únicos:**
- 🔐 Conexão com banco de dados
- 📝 Logger global
- ⚙️ Configurações da aplicação

**Exemplo:** Singleton para MongoDB evita múltiplas conexões simultâneas

---

### 4️⃣ Testes Unitários vs Integração

| Aspecto | Unitário | Integração |
|--------|----------|-----------|
| **Escopo** | Função isolada | Múltiplos componentes |
| **Exemplo** | `sum(2, 3)` | Endpoint `/soma` com banco |
| **Velocidade** | Rápido | Mais lento |
| **Isolamento** | Completo | Dependências reais |

---

### 5️⃣ Padrões + Scrum

Padrões como **Factory** e **Strategy** facilitam entregas iterativas:
- 🎯 Modularizam o código
- 🔄 Permitem mudanças sem quebrar núcleo
- 📦 Cada sprint implementa uma nova funcionalidade

**Exemplo:** Sprint 1 → Pix, Sprint 2 → Cartão, Sprint 3 → Boleto (tudo com Strategy)

---

### 6️⃣ Refatoração no TDD

**Por que é essencial?**
- Melhora legibilidade
- Otimiza performance
- **Mantém testes verdes** (segurança!)

**Exemplo:**
- ❌ Antes: `email.includes('@') && email.includes('.com')`
- ✅ Depois: `regex.test(email)` (mais robusto, testes ainda passam)

---

## 🔟 Desafios Práticos

### 🛒 Desafio 1: Sistema de E-commerce

**Objetivo:** Criar uma API com padrão Factory

1. **Implemente Factory Pattern**
   - Crie diferentes tipos de produtos (físico, digital)
   - Factory cria o tipo certo dinamicamente

2. **Testes Unitários (Jest)**
   - Teste cada tipo de produto
   - Valide criação correta

3. **Testes Integração (Supertest)**
   - Teste endpoints da API
   - Valide retorno de dados

---

### 🔔 Desafio 2: Notificações Real-time

**Objetivo:** Usar padrão Observer com WebSockets

1. **Padrão Observer**
   - Subject notifica Observers
   - Novo pedido → notifica todos

2. **Integração WebSockets**
   - socket.io com Node.js
   - Clientes recebem notificações

3. **Testes Unitários**
   - Subject adiciona/remove observers
   - Notificações funcionam corretamente

---

## 📖 Recursos Recomendados

| Recurso | Tipo | Link |
|---------|------|------|
| **Gang of Four** | Livro | Design Patterns |
| **Jest** | Framework | Official Docs |
| **Mocha** | Framework | Official Docs |
| **freeCodeCamp** | Vídeo | TDD Tutorial |
| **Robert C. Martin** | Livro | Clean Code |

---

## ✨ Dicas para o Sucesso

### ⚙️ Ambiente
```bash
# Setup inicial
Jest ou Mocha        # Framework de testes
MongoDB Atlas        # Banco de dados
Node.js 18+          # Runtime
VS Code              # Editor
```

### ⏱️ Cronograma
- **Semana 1:** Padrões criacionais (Singleton, Factory)
- **Semana 2:** Padrões comportamentais (Strategy, Observer)
- **Semana 3:** Testes unitários e integração
- **Semana 4:** TDD e CI/CD

**Dedicação:** 1-2 horas/dia para praticar TDD e padrões

### 🚀 Prática Extra

**Integre uma API REST (Projeto 10) com testes:**
```bash
# Implemente CRUD completo
# Escreva testes para cada endpoint
# Configure CI/CD (GitHub Actions)
# Deploy em produção
```

### 📌 Contexto 2025

Prepare-se para:
- 🏗️ Arquiteturas de microserviços
- 🔄 Pipelines CI/CD complexos
- 👥 Equipes ágeis e distribuídas
- 🧪 Test-driven organizations

---

## 🎓 Resumo Final

| Tópico | O Que Aprendeu |
|--------|-----------------|
| **Padrões Criacionais** | Singleton, Factory |
| **Padrões Comportamentais** | Strategy, Observer |
| **Testes Unitários** | Jest, isolamento |
| **Testes Integração** | Supertest, E2E |
| **TDD** | Red-Green-Refactor |
| **Qualidade** | Código limpo, confiável |
| **CI/CD** | Automação de testes |

---

## 🚀 Próximos Passos

1. ✅ Configure Jest e Mocha
2. ✅ Implemente todos os 4 padrões
3. ✅ Escreva testes completos
4. ✅ Aplique TDD em novo projeto
5. ✅ Configure CI/CD (GitHub Actions)
6. ✅ Deploy automatizado
7. ✅ Compartilhe no GitHub

---

## 📤 Entrega Final

### 📋 Crie um Gist no GitHub com:

1. ✅ Respostas dos exercícios práticos (com código)
2. ✅ Respostas dos exercícios teóricos
3. ✅ **Diagramas UML dos 4 padrões** (classes, relacionamentos)
4. ✅ **Exemplos de testes** (unitários e integração)
5. ✅ **Configuração de CI/CD** (GitHub Actions)

> **Responda com o link do seu Gist** 🔗

---

**Sucesso na sua jornada de Engenharia de Software! 🚀🎉**
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04
