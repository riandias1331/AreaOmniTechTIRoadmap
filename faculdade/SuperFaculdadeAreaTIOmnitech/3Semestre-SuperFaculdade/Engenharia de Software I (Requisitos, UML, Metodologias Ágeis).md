# 3º Semestre – Superfaculdade AreaTI Omnitech - Engenharia de Software I: Requisitos, UML, Metodologias Ágeis

> **Objetivo:** Dominar os fundamentos da engenharia de software, aprendendo a coletar requisitos, modelar sistemas com UML e aplicar metodologias ágeis para desenvolvimento eficiente e colaborativo.

---

## Visão Geral do Curso

| Tópico | Propósito |
|--------|----------|
| **Requisitos** | Definir o que o sistema deve fazer |
| **UML** | Modelar e comunicar design de sistemas |
| **Metodologias Ágeis** | Organizar desenvolvimento iterativo |
| **Processos** | Estruturar o ciclo de vida do software |
| **Normas & Certificações** | Garantir qualidade e padronização |

---

## 1. Requisitos

### 📌 Definição

Descrição formal do que o sistema deve fazer (funcional) e suas restrições de comportamento (não funcional).

### 🔧 Tipos de Requisitos

| Tipo | Descrição | Exemplo |
|------|-----------|---------|
| **Funcionais** | Ações específicas que o sistema executa | "Cadastrar usuário com email e senha" |
| **Não Funcionais** | Qualidade, desempenho, segurança | "Resposta da API em menos de 1 segundo" |
| **De Domínio** | Requisitos específicos do contexto | "Sistema deve seguir normas de LGPD" |
| **De Usuário** | Necessidades do usuário final | "Como usuário, quero receber notificações de pedidos" |

### 🔍 Elicitação de Requisitos

Técnicas para coletar informações junto aos stakeholders:

- **Entrevistas:** Conversas diretas com clientes e usuários
- **Questionários:** Coleta estruturada de informações
- **Workshops:** Sessões colaborativas para definir requisitos
- **Observação:** Acompanhamento de processos existentes
- **Brainstorming:** Geração de ideias em grupo

### 📝 Especificação de Requisitos

Documentação clara, testável e rastreável:

- **Casos de Uso:** Descreve interações entre atores e sistema
- **Histórias de Usuário:** Formato simples focado em valor
- **Documento de Requisitos:** Lista completa e organizada

### 💻 Exemplo Prático

**Requisito Funcional:**
```
ID: RF-001
Título: Autenticação de Usuário
Descrição: O sistema deve permitir login com email e senha.
Atores: Usuário não autenticado
Pré-condição: Usuário deve estar registrado
Pós-condição: Usuário autenticado e redirecionado ao dashboard
```

**Requisito Não Funcional:**
```
ID: RNF-001
Título: Performance
Descrição: O sistema deve responder requisições em menos de 500ms
Prioridade: Alta
Critério de Aceitação: 95% das requisições devem responder em <500ms
```

### 🎯 Aplicações

- Definir escopo do projeto
- Evitar ambiguidades e retrabalho
- Alinhar expectativas com cliente
- Base para testes e validação

---

## 2. UML (Unified Modeling Language)

### 📌 Definição

Linguagem visual padronizada para modelar sistemas, facilitando design, documentação e comunicação entre equipes.

### 🔷 Diagramas Principais

#### **1. Diagrama de Casos de Uso**

Mostra interações entre atores (usuários, sistemas externos) e funcionalidades do sistema.

```
         ┌─────────────┐
         │  Sistema    │
         └─────────────┘
              / \
             /   \
        Usuário  Admin
           |       |
        Login   Gerenciar
```

**Elementos:**
- **Ator:** Representa um usuário ou sistema externo
- **Caso de Uso:** Funcionalidade do sistema (elipses)
- **Associação:** Linha entre ator e caso de uso

**Exemplo Textual:**

```
Caso de Uso: Realizar Compra
Atores Primários: Cliente
Pré-condições: Cliente autenticado, produtos disponíveis
Fluxo Principal:
  1. Cliente seleciona produtos
  2. Sistema exibe carrinho
  3. Cliente confirma pedido
  4. Sistema processa pagamento
  5. Sistema envia confirmação por email
Pós-condições: Pedido criado no banco de dados
```

#### **2. Diagrama de Classes**

Representa entidades do sistema, seus atributos, métodos e relacionamentos.

```
┌─────────────────┐         ┌─────────────────┐
│     Cliente     │ 1 ←──→ * │      Pedido      │
├─────────────────┤         ├─────────────────┤
│ - id: int       │         │ - id: int       │
│ - nome: string  │         │ - total: float  │
│ - email: string │         │ - data: date    │
├─────────────────┤         ├─────────────────┤
│ + comprar()     │         │ + confirmar()   │
│ + cancelar()    │         │ + enviar()      │
└─────────────────┘         └─────────────────┘
```

**Componentes:**
- **Atributos:** Dados do objeto
- **Métodos:** Ações que o objeto executa
- **Relacionamentos:** Associações, heranças, composições

#### **3. Diagrama de Sequência**

Detalha a ordem e duração das interações entre objetos em um cenário específico.

```
Usuário         Sistema       Banco de Dados
   |              |               |
   |--login------>|               |
   |              |--validar----->|
   |              |<---resposta---|
   |<--sucesso----|               |
   |              |               |
```

**Uso:** Entender fluxos complexos, identificar gargalos, validar lógica.

### 🎯 Aplicações

- Projetar arquitetura de sistemas
- Documentar design e comportamento
- Facilitar comunicação entre equipes
- Servir como base para implementação

---

## 3. Metodologias Ágeis

### 📌 Definição

Abordagens iterativas e colaborativas para desenvolvimento de software, priorizando flexibilidade, colaboração e entrega contínua de valor.

### 🔄 Scrum

Estrutura para gerenciar projetos em sprints (ciclos curtos).

| Componente | Descrição |
|-----------|-----------|
| **Sprint** | Ciclo de 2-4 semanas com objetivos definidos |
| **Product Owner** | Define prioridades e requisitos |
| **Scrum Master** | Facilita o processo e remove impedimentos |
| **Time** | Responsável pela execução técnica |
| **Daily Scrum** | Reunião diária de 15min |
| **Sprint Review** | Apresentação do trabalho concluído |
| **Sprint Retrospective** | Melhoria contínua do processo |

**Exemplo de Sprint:**
```
Sprint: Implementar Sistema de Login
Duração: 2 semanas
Histórias:
  [ ] Criar formulário HTML/CSS
  [ ] Validar email e senha (JavaScript/backend)
  [ ] Implementar autenticação JWT
  [ ] Criar testes unitários
  [ ] Documentar API
```

### 📊 Kanban

Método visual para gerenciar fluxo de trabalho.

| To Do | In Progress | Testing | Done |
|-------|-------------|---------|------|
| Criar API | Desenvolver login | Testes unitários | Banco de dados ✓ |
| Testes E2E | Validações | | Interface login ✓ |
| | | | Menu principal ✓ |

**Princípios:**
- Visualizar o trabalho
- Limitar trabalho em progresso (WIP)
- Gerenciar fluxo
- Melhorar continuamente

### ✅ Princípios Ágeis

1. **Indivíduos e interações** > Processos e ferramentas
2. **Software funcional** > Documentação abrangente
3. **Colaboração com o cliente** > Negociação de contrato
4. **Adaptação a mudanças** > Seguir um plano

### 🎯 Aplicações

- Desenvolvimento de apps mobile e web
- Startups com requisitos em mudança
- Projetos com feedback frequente
- Equipes distribuídas

---

## 4. Processo de Desenvolvimento de Software

### 🏗️ Fundamentos

**Software consiste em:**
- **Instruções:** Comandos executados pelo computador
- **Estrutura de Dados:** Organização eficiente de informações
- **Qualidade:** Conformidade com requisitos e expectativas

### 📊 Camadas do Processo

| Camada | Descrição |
|--------|-----------|
| **Processo** | Define etapas e fluxo do desenvolvimento |
| **Métodos** | Técnicas específicas aplicadas |
| **Ferramentas** | Recursos que facilitam execução |

### 🔄 Fluxos de Processo

| Tipo | Descrição |
|------|-----------|
| **Linear (Waterfall)** | Sequencial: requisitos → design → implementação → testes → deploy |
| **Iterativo** | Ciclos repetidos permitindo refinamento |
| **Evolucionário** | Incrementos sucessivos com entregas parciais |
| **Paralelo** | Etapas simultâneas reduzindo tempo |

### 📅 Ciclo de Vida de Projeto

1. **Início:** Identificar problema, definir escopo
2. **Planejamento:** Alocar recursos, definir cronograma
3. **Execução:** Implementar plano, produzir entregáveis
4. **Monitoramento:** Acompanhar progresso, controlar desvios
5. **Encerramento:** Entregar produto, documentar lições aprendidas

### 🛡️ Análise de Riscos

**Técnicas:**
- **Brainstorming:** Geração colaborativa de possíveis riscos
- **Checklist:** Verificação contra lista de problemas conhecidos
- **Entrevistas:** Coleta de percepções dos stakeholders

**Mitigação:**
- Identificar cedo
- Planejar respostas
- Monitorar continuamente

### 🔧 Engenharia de Requisitos

Processo estruturado para gerenciar requisitos:

```
Concepção
    ↓
Levantamento (Elicitação)
    ↓
Elaboração
    ↓
Negociação
    ↓
Especificação
    ↓
Validação
    ↓
Gestão (ao longo do projeto)
```

---

## 5. Modelos e Processos Formais

### 📋 Principais Modelos

| Modelo | Descrição | Aplicação |
|--------|-----------|-----------|
| **UML** | Linguagem de modelagem visual | Documentar design |
| **RUP** | Processo formal unificado | Projetos complexos corporativos |
| **XP** | Extreme Programming ágil | Startups, equipes pequenas |
| **AUP** | Versão simplificada do RUP | Projetos médios |

### 🏆 CMMI (Capability Maturity Model Integration)

Modelo de referência para avaliar e melhorar processos.

**Categorias de Capacidade (CMMI 2.0):**

| Categoria | Foco |
|-----------|------|
| **Doing (Fazendo)** | Entrega e gerência do projeto |
| **Managing (Gerenciando)** | Planejamento e monitoramento |
| **Enabling (Possibilitando)** | Implementação, segurança, infraestrutura |
| **Improving (Melhorando)** | Hábitos, persistência, inovação |

---

## 6. Normas ISO e Certificações

### 📜 Normas Internacionais

| Norma | Descrição |
|-------|-----------|
| **ISO/IEC 12207** | Processo para ciclo de vida do software |
| **ISO/IEC 15504 (SPICE)** | Avaliação de processos de software |
| **ISO/IEC 33000** | Framework para avaliação e melhoria de capacidade |

### 🎓 Certificações Profissionais

| Certificação | Entidade | Propósito |
|--------------|----------|----------|
| **PMP** | PMI (Project Management Institute) | Gestão de projetos |
| **PMBOK** | PMI | Guia de conhecimentos em gestão |
| **MPS.BR** | Programa Brasileiro | Melhoria de processos software |
| **Scrum Master** | Scrum Alliance | Certificação em Scrum |

---

## 7. Conceitos Complementares

### 💡 Termos Importantes

| Termo | Significado |
|-------|-----------|
| **MVP** | Produto Mínimo Viável - versão inicial com features essenciais |
| **MVC** | Model-View-Controller - arquitetura separando lógica, interface e controle |
| **Iteração** | Ciclo repetido para refinamento |
| **Entrega Contínua** | Deploy automático de mudanças validadas |
| **Integração Contínua** | Build e testes automáticos a cada commit |

### 🎯 Perguntas Críticas

| Pergunta | Resposta |
|----------|----------|
| Habilidade mais valiosa com mudanças? | **Flexibilidade** |
| Chave para sucesso inicial? | **Definir objetivos claros** |
| Processo crítico para novas tecnologias? | **Gerenciamento de riscos** |
| Como evitar retrabalho? | **Elicitação eficaz de requisitos** |

---

## 8. Exemplos Práticos

### 1️⃣ Caso de Uso Completo: Sistema de E-commerce

**Nome:** Realizar Compra  
**Atores:** Cliente  
**Pré-condição:** Cliente autenticado, produtos disponíveis  

**Fluxo Principal:**
1. Cliente navega pela loja
2. Cliente seleciona produtos e adiciona ao carrinho
3. Sistema exibe resumo do carrinho
4. Cliente clica em "Finalizar Compra"
5. Sistema exibe formulário de endereço e pagamento
6. Cliente confirma dados
7. Sistema processa pagamento
8. Sistema cria pedido e envia confirmação por email
9. Cliente recebe confirmação

**Pós-condição:** Pedido criado e armazenado no banco de dados

---

### 2️⃣ Diagrama de Classes: Sistema de Biblioteca

```
┌─────────────────┐
│     Livro       │
├─────────────────┤
│ - id: int       │
│ - isbn: string  │
│ - titulo: string│
│ - autor: string │
│ - preco: float  │
├─────────────────┤
│ + emprestar()   │
│ + devolver()    │
└────────┬────────┘
         │ 1..*
         │ escrito por
         │
┌────────┴────────┐
│     Autor       │
├─────────────────┤
│ - id: int       │
│ - nome: string  │
│ - pais: string  │
├─────────────────┤
│ + publicar()    │
│ + atualizar()   │
└─────────────────┘
```

**Relacionamentos:**
- Um autor escreve vários livros (1 → *)
- Um livro é escrito por um autor (N → 1)

---

### 3️⃣ Diagrama de Sequência: Processo de Login

```
Usuário              Interface          Backend         Banco de Dados
   |                    |                  |                   |
   |--[email/senha]---->|                  |                   |
   |                    |--[validar]------>|                   |
   |                    |                  |--[buscar user]---->|
   |                    |                  |<--[user data]------|
   |                    |<--[validar JWT]--|                   |
   |                    |                  |                   |
   |<--[token/sucesso]--|                  |                   |
   |                    |                  |                   |
```

**Fluxo:**
1. Usuário envia credenciais
2. Interface valida formato
3. Backend consulta banco
4. Banco retorna dados do usuário
5. Backend gera JWT token
6. Interface retorna token ao usuário

---

### 4️⃣ Sprint Backlog: App de Tarefas

**Sprint 1 (2 semanas):**

| Histórias de Usuário | Tamanho | Status | Responsável |
|---------------------|--------|--------|-------------|
| Como usuário, quero criar uma tarefa | 5 pts | ✅ Done | João |
| Como usuário, quero listar minhas tarefas | 3 pts | ✅ Done | Maria |
| Como usuário, quero marcar tarefa como concluída | 5 pts | 🔄 In Progress | João |
| Como usuário, quero deletar uma tarefa | 3 pts | ⏳ To Do | Maria |
| Criar testes unitários | 8 pts | ⏳ To Do | Pedro |

---

### 5️⃣ Kanban Prático: Gestão de Tasks

```
┌─────────────┬──────────────┬──────────────┐
│   To Do     │ In Progress  │     Done     │
├─────────────┼──────────────┼──────────────┤
│ Design DB   │ Backend API  │ DB Schema ✓  │
│ API Docs    │ Testes Unit  │ Auth JWT ✓   │
│ Deploy      │              │ Frontend ✓   │
│ Seg. Audit  │              │ Deploy Prod ✓│
└─────────────┴──────────────┴──────────────┘
```

**Limite WIP:** 3 tarefas máximo em "In Progress"

---

## 9. Mini Exercícios### 🎯 Exercícios Práticos

#### **Nível 1: Básico**

1. **Escrever Requisitos**
   - Crie 2 requisitos funcionais e 2 não funcionais para um sistema de streaming de vídeos
   - Use formato estruturado com ID, título e descrição

2. **Caso de Uso Simples**
   - Crie um caso de uso para "Cadastrar Usuário" em um app de to-do
   - Inclua atores, pré/pós-condições e fluxo principal

3. **Diagrama de Classes Básico**
   - Desenhe (ou descreva em texto) um diagrama com classes "Pessoa" e "Endereço"
   - Incluir atributos e relacionamentos

#### **Nível 2: Intermediário**

4. **Especificação Completa**
   - Elicitar, elaborar e documentar 5 requisitos para um sistema de biblioteca

5. **Diagrama UML Complexo**
   - Criar diagrama de classes com herança: Veículo → Carro, Moto, Caminhão
   - Incluir atributos e métodos em cada classe

6. **Sprint Planning**
   - Planejar um sprint de 2 semanas para um projeto escolhido
   - Dividir em histórias de usuário com pontos de complexidade

#### **Nível 3: Avançado**

7. **Análise de Processo**
   - Diagrama o fluxo completo de desenvolvimento: requisitos → design → dev → testes → deploy
   - Inclua pontos de decisão e iterações

8. **Implementar Metodologia**
   - Escolha um projeto real ou imaginário
   - Aplique Scrum ou Kanban durante 2 sprints
   - Documente lições aprendidas

---

### 📋 Exercícios Teóricos

1. **Diferenças Fundamentais**
   - Qual a diferença entre requisitos funcionais e não funcionais?
   - Dê 3 exemplos reais de cada um

2. **UML e Modelagem**
   - Por que o diagrama de sequência é útil?
   - Como ele ajuda a validar lógica antes da implementação?

3. **Metodologias**
   - Compare Scrum e Kanban: estrutura, uso ideal, vantagens
   - Quando usar cada um?

4. **Engenharia de Requisitos**
   - Como a elicitação eficaz de requisitos evita problemas?
   - Cite 3 consequências de requisitos mal definidos

5. **Processos**
   - Diferencie entre waterfall, iterativo e evolucionário
   - Qual é mais adequado para startups?

---

## 10. Respostas dos Exercícios

### ✅ Soluções Sugeridas

#### **Exercício 1: Requisitos para Streaming de Vídeos**

**Requisitos Funcionais:**
```
ID: RF-001
Título: Buscar Vídeos
Descrição: O sistema deve permitir busca por título, categoria ou autor

ID: RF-002
Título: Reproduzir Vídeo
Descrição: O usuário deve reproduzir, pausar, rebobinar e acelerar vídeos
```

**Requisitos Não Funcionais:**
```
ID: RNF-001
Título: Performance
Descrição: Vídeos devem iniciar em menos de 5 segundos

ID: RNF-002
Título: Disponibilidade
Descrição: Sistema deve estar disponível 99.9% do tempo
```

---

#### **Exercício 2: Caso de Uso - Cadastrar Usuário**

```
Nome: Cadastrar Usuário
Atores: Usuário não autenticado
Pré-condição: Nenhuma

Fluxo Principal:
  1. Usuário acessa página de cadastro
  2. Sistema exibe formulário
  3. Usuário preenche dados (email, senha, nome)
  4. Usuário clica "Cadastrar"
  5. Sistema valida email (único) e senha (força)
  6. Sistema cria conta e envia email de confirmação
  7. Usuário recebe confirmação

Fluxo Alternativo:
  - Se email já existe, exibir erro
  - Se senha fraca, solicitar senha mais forte

Pós-condição: Usuário cadastrado e email de confirmação enviado
```

---

#### **Exercício 3: Diagrama Classes - Pessoa e Endereço**

```
┌──────────────────┐         ┌──────────────────┐
│     Pessoa       │ 1   *   │    Endereço      │
├──────────────────┤─────────┤──────────────────┤
│ - id: int        │ tem     │ - id: int        │
│ - nome: string   │         │ - rua: string    │
│ - email: string  │         │ - numero: int    │
│ - cpf: string    │         │ - cidade: string │
├──────────────────┤         │ - cep: string    │
│ + atualizar()    │         ├──────────────────┤
│ + deletar()      │         │ + validar()      │
└──────────────────┘         └──────────────────┘
```

**Relacionamento:** Uma pessoa tem um ou mais endereços

---

#### **Exercício 4: Sprint Planning - Sistema de Blog**

**Sprint Goal:** Usuários podem criar, editar e publicar posts

**Histórias:**

| ID | História | Pontos | Status |
|----|----------|--------|--------|
| US-01 | Como autor, quero criar um novo post | 5 | Sprint |
| US-02 | Como autor, quero editar meus posts | 5 | Sprint |
| US-03 | Como leitor, quero filtrar posts por categoria | 3 | Sprint |
| US-04 | Como admin, quero moderar posts | 8 | Backlog |
| US-05 | Implementar testes | 5 | Sprint |

**Capacidade Total:** 18 pontos

---

### 📊 Comparação: Scrum vs Kanban

| Aspecto | Scrum | Kanban |
|--------|-------|--------|
| **Ciclos** | Sprints (2-4 sem) | Contínuo |
| **Planejamento** | Sprint Planning | Contínuo |
| **Mudanças** | Resistente | Flexível |
| **Equipe** | Tamanho fixo | Variável |
| **Melhor para** | Projetos complexos | Manutenção, suporte |

---

### 💡 Respostas Teóricas

**Q: Qual a diferença entre requisitos funcionais e não funcionais?**

A: Requisitos funcionais definem **o que** o sistema faz (funcionalidades), enquanto não funcionais definem **como** ele faz (qualidade, performance, segurança). 

Exemplo:
- ✅ Funcional: "Sistema deve processar pagamento"
- ✅ Não Funcional: "Pagamento deve processar em <2 segundos com 99.9% uptime"

---

**Q: Por que elicitar bem requisitos é crítico?**

A: Requisitos mal definidos causam:
1. **Retrabalho:** Implementar features não esperadas
2. **Atraso:** Mudanças de escopo no meio do projeto
3. **Custos:** Gastos adicionais para correções
4. **Insatisfação:** Cliente com expectativas não atendidas

---

## 11. Recursos e Ferramentas

### 🔧 Ferramentas Recomendadas

| Ferramenta | Propósito |
|-----------|----------|
| **Draw.io** | Criar diagramas UML |
| **Lucidchart** | Modelagem profissional |
| **Jira** | Gerenciar Scrum/Kanban |
| **Trello** | Quadro Kanban simples |
| **Confluence** | Documentação de requisitos |
| **Miro** | Workshops colaborativos |

### 📚 Recursos de Aprendizado

- [UML Diagrams](https://www.uml-diagrams.org) - Referência de diagramas
- [Scrum Guide](https://scrumguides.org) - Guia oficial Scrum
- [Agile Manifesto](https://agilemanifesto.org) - Princípios ágeis
- [IEEE Std 29148](https://standards.ieee.org) - Padrão de requisitos
- [PMBOK Guide](https://www.pmi.org) - Gestão de projetos

---

## 📊 Resumo Visual do Curso

```
┌──────────────────────────────────────────────┐
│   ENGENHARIA DE SOFTWARE                     │
└──────────────────────────────────────────────┘
           ↓
┌──────────────────────────────────────────────┐
│ 1. REQUISITOS → 2. UML → 3. METODOLOGIAS    │
│   Definir        Modelar    Organizar        │
└──────────────────────────────────────────────┘
           ↓
┌──────────────────────────────────────────────┐
│ 4. PROCESSO → 5. NORMAS → 6. CERTIFICAÇÕES │
│   Estruturar    Qualidade   Profissionalizar │
└──────────────────────────────────────────────┘
           ↓
    SOFTWARE DE QUALIDADE!
```

---

**Atualizado em:** Janeiro 2026  
**Nível:** Iniciante a Intermediário  
**Duração:** 10 semanas  
**Status:** ✅ Pronto para estudar


