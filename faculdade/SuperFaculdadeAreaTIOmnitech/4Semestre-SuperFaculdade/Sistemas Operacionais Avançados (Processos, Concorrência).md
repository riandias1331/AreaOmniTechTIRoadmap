# 🎓 4º Semestre – Superfaculdade AreaTIOmnitech

## 🔹 Sistemas Operacionais II: Processos e Concorrência

> 📌 **Essencial para 2025**: Sistemas distribuídos, microserviços, computação em nuvem e IoT dependem fundamentalmente de processos e concorrência bem gerenciados para garantir desempenho otimizado em ambientes de alta carga e computação paralela.

## 📚 História e Contexto

Os sistemas operacionais evoluíram desde os anos **1950** com o advento de sistemas multiusuário e multitarefa. Em **2025**, processos e concorrência são fundamentais para:

| Área | Importância | Exemplo |
|------|------------|---------|
| **Servidores** | Gerenciar múltiplas requisições | Linux, Windows Server |
| **Nuvem** | Escalabilidade e recursos | Kubernetes, Docker |
| **IoT** | Computação distribuída | Microcontroladores |
| **Real-time** | Processamento imediato | Streaming, Sensores |

### 🎯 Pilares Fundamentais
=======
# 4º Semestre – Superfaculdade AreaTIOmnitech  
🔹 Sistemas Operacionais II (Processos e Concorrência)
Sistemas Operacionais II aprofunda o estudo de processos e concorrência, abordando a gestão de unidades de execução, memória, sincronização e escalonamento. Esses conceitos são cruciais para servidores, aplicações em tempo real e sistemas distribuídos em 2025, garantindo desempenho otimizado em ambientes de alta carga e computação paralela.
>>>>>>> 9cb87fd0cfd5ce49b4fcddce63af6cf2eaf7dc04

```
┌─────────────────────────────────────┐
│ PROCESSOS                           │
│ • PID (Process ID)                  │
│ • Estados (pronto, rodando, etc)    │
│ • Gerenciamento de memória          │
└─────────────────────────────────────┘
        ↓
┌─────────────────────────────────────┐
│ CONCORRÊNCIA                        │
│ • Multithreading                    │
│ • Sincronização (locks, semáforos)  │
│ • Paralelismo (múltiplos núcleos)   │
│ • Deadlock (detecção/prevenção)     │
│ • Scheduling (prioridades)          │
└─────────────────────────────────────┘
```

---

# 1️⃣ Processos

## 📖 Definição

**Um processo é a unidade fundamental de execução em um SO**, representando um programa em execução com seu próprio espaço de memória, identificador único (PID) e recursos associados.

## 🔑 Conceitos-Chave

### 🆔 PID (Process ID)
- Identificador único atribuído pelo SO
- **Exemplo**: `ps` em Linux lista todos os PIDs ativos

### 🔄 Estados do Processo

```
    ┌─────────┐
    │  NOVO   │ (sendo criado)
    └────┬────┘
         │
    ┌────▼────────┐
    │   PRONTO    │ (aguardando CPU)
    └────┬────────┘
         │
    ┌────▼───────┐
    │  RODANDO    │ (em execução)
    └────┬───────┘
         │
    ┌────▼──────────┐
    │  BLOQUEADO    │ (I/O ou evento)
    └────┬──────────┘
         │
    ┌────▼────────┐
    │ TERMINADO   │
    └─────────────┘
```

| Estado | Descrição |
|--------|-----------|
| **Pronto** | Aguardando CPU para executar |
| **Rodando** | Executando na CPU |
| **Bloqueado** | Aguardando I/O de disco ou evento |
| **Terminado** | Processo concluído |
| **Novo** | Em processo de criação |

### 💾 Gerenciamento de Memória

#### Alocação
- O SO reserva espaço na memória para: código, dados, pilha

#### Virtualização
- Cada processo "vê" um espaço isolado (memória virtual)
- Mapeamento para memória física via **tabelas de páginas**

#### Swapping/Paginação
- Move páginas para disco quando a memória está cheia
- Permite gerenciar mais processos que a memória física suporta

### 🎯 Contexto do Processo
Inclui: registradores, contador de programa (PC), pilha, estado da CPU
- O SO realiza **troca de contexto** para alternar entre processos

## 💡 Aplicações Reais

| Aplicação | Uso |
|-----------|-----|
| 🌐 **Servidores Web** | Apache gerencia processos para requisições HTTP |
| 📦 **Contêineres** | Docker usa processos isolados |
| 🔌 **Sistemas Embarcados** | Gerenciamento de recursos limitados |
---

# 2️⃣ Concorrência

## 📖 Definição

**Concorrência permite múltiplos processos/threads executarem de forma coordenada**, otimizando recursos e reduzindo latência em sistemas modernos.

## 🔑 Conceitos-Chave

### 🧵 Multithreading

```
┌─────────────────────────────────┐
│        PROCESSO                 │
│  ┌──────────┐  ┌──────────┐    │
│  │ Thread 1 │  │ Thread 2 │    │
│  └──────────┘  └──────────┘    │
│  (compartilham memória)         │
└─────────────────────────────────┘
```

- **Threads** = subunidades de um processo que compartilham memória
- **Exemplo**: Servidor web cria uma thread por requisição HTTP
- ✅ **Vantagem**: Menor overhead que processos separados

### 🔒 Sincronização

**Problema**: Race condition → múltiplas threads alteram dados simultaneamente

#### Mecanismos de Proteção

| Mecanismo | Uso | Exemplo |
|-----------|-----|---------|
| **Locks (Mutex)** | Bloqueia acesso a recurso | Proteger variável global |
| **Semáforos** | Controla acesso a recursos | Limitar conexões simultâneas |
| **Monitores** | Sincronização de alto nível | Java synchronized |

**Exemplo Prático**: Em um banco de dados, locks evitam que duas transações alterem o mesmo registro simultaneamente

### ⚡ Paralelismo

| Paralelismo | Concorrência |
|------------|--------------|
| Executa tarefas **simultaneamente** em múltiplos núcleos | Gerencia múltiplas tarefas (mesmo em CPU única) |
| Verdadeiro paralelismo com GPUs | Alternância rápida entre tarefas |
| Exemplo: ML em GPUs | Exemplo: Servidor web |

### 🚫 Deadlocks (Impasses)

**Definição**: Processos/threads se bloqueiam mutuamente aguardando recursos

#### ⚠️ 4 Condições Necessárias para Deadlock

1. **Exclusão Mútua** → Recursos exclusivos
2. **Posse e Espera** → Processo com recurso aguarda outro
3. **Não-preempção** → Recursos não podem ser tomados
4. **Espera Circular** → Ciclo de dependências

```
Processo A          Processo B
   ↓                   ↓
Bloqueia Conta 1   Bloqueia Conta 2
   ↓                   ↓
Aguarda Conta 2    Aguarda Conta 1
   ↓                   ↓
   └─── 🔄 DEADLOCK ───┘
```

#### 🛡️ Estratégias

| Estratégia | Como | Exemplo |
|-----------|------|---------|
| **Prevenção** | Evitar uma condição | Liberar recursos antes de solicitar novos |
| **Detecção** | Algoritmos de ciclo | Grafo de alocação de recursos |
| **Recuperação** | Interromper processo | Reiniciar transação |

### 📊 Scheduling (Escalonamento)

**O SO decide qual thread executa na CPU**

#### Algoritmos Principais

```
┌─────────────────────────────────┐
│ Round-Robin                     │
│ P1 [10ms] → P2 [10ms] → P3...  │
│ ✅ Justo, ✅ Baixa latência     │
└─────────────────────────────────┘

┌─────────────────────────────────┐
│ Prioridades                     │
│ P_Alta [30ms] → P_Normal [10ms] │
│ ✅ Responsivo, ⚠️ Starvation    │
└─────────────────────────────────┘

┌─────────────────────────────────┐
│ Shortest Job First (SJF)        │
│ P_Curto [5ms] → P_Longo [20ms] │
│ ✅ Otimizado, ⚠️ Overhead       │
└─────────────────────────────────┘
```

## 💡 Aplicações Reais

| Aplicação | Descrição |
|-----------|-----------|
| 🌐 **Nginx** | Concorrência para 100k+ conexões simultâneas |
| 📺 **Streaming** | Threads para decodificação de vídeo |
| 🔗 **Microserviços** | Coordenação entre múltiplos processos |
---

# 3️⃣ Integração com Outros Conceitos

## 🔗 Conexões Importantes

### 🗄️ NoSQL + Concorrência
- **MongoDB**: Usa threads para consultas simultâneas
- **Sincronização**: Locks para consistência (transações multi-documento)

### 🧮 Programação Funcional
- **Vantagem**: Funções puras evitam race conditions
- **Benefício**: Facilita paralelismo seguro

### 🌐 Desenvolvimento Web
- **APIs REST**: Escalabilidade depende de concorrência
- **Node.js**: Event loop para concorrência assíncrona
- **Django/FastAPI**: Workers + threads para requisições

### 🧪 Engenharia de Software
- **Testes de Integração**: Validam sincronização
- **Testing Concorrente**: Race conditions podem ser intermitentes

---

# 4️⃣ Exemplos Práticos

## 📋 Gerenciamento de Processos

```
Apache Web Server (PID 1234) ──► [RODANDO] processar HTTP
              ↓
Lê arquivo de disco ──► [BLOQUEADO] aguardando I/O (PID 1235)
              ↓
Memória Virtual ──► Cada processo isolado
```

**O que acontece**: 
- SO virtualiza memória → cada processo acessa apenas seu espaço
- Garante isolamento e segurança

## 🧵 Multithreading em Jogos

```
Jogo Online
├── Thread 1: Entrada do usuário (movimentação)
├── Thread 2: Renderização gráfica
└── Memória Compartilhada: Posição do jogador, FPS
```

**Benefício**: Entrada responsiva + gráficos fluidos

## 🛒 Sincronização em E-commerce

```
Sistema de Estoque (1 item disponível)

Compra 1                Compra 2
    ↓                       ↓
[SEMÁFORO]         [SEMÁFORO]
    │                       │
    └─ Vê 1 item ───────────┤
           │                │
        Bloqueia            │
           │         Aguarda
        Compra!        ...
           │           ...
        Desbloqueia    Recebe "indisponível" ✓
```

## ⚠️ Deadlock em Banco de Dados

```
Transação A              Transação B
    ↓                       ↓
Bloqueia Tabela A    Bloqueia Tabela B
    ↓                       ↓
Aguarda Tabela B     Aguarda Tabela A
    │                       │
    └─────── 🔴 TRAVAMENTO ───┘

Solução: SO detecta ciclo → interrompe uma transação
```

## 📡 Escalonamento em Streaming

```
Round-Robin para Codificação de Vídeo

Usuário 1 [10ms] → Usuário 2 [10ms] → Usuário 3 [10ms] → ...
   ↓                  ↓                  ↓
Todos com latência baixa e justa ✓
```

---

# 5️⃣ Mini Exercícios Práticos

## 🎯 Exercício 1
Descreva o ciclo de vida de um processo (novo → terminado) em um cenário de servidor web processando uma requisição HTTP.

## 🎯 Exercício 2
Simule (em texto) um cenário de race condition em um sistema de reservas e proponha uma solução com locks.

## 🎯 Exercício 3
Explique como um deadlock pode ocorrer em um sistema de transferência bancária e sugira uma estratégia de prevenção.

## 🎯 Exercício 4
Compare o escalonamento round-robin com prioridades em um sistema de chat em tempo real.

## 🎯 Exercício 5
Descreva como a memória virtual isola processos em um sistema operacional multiusuário.

---

# 6️⃣ Mini Exercícios Teóricos

| # | Pergunta |
|---|----------|
| **1** | Qual a diferença entre um processo e uma thread? Dê um exemplo prático. |
| **2** | Por que sincronização é necessária em sistemas concorrentes? Cite um mecanismo. |
| **3** | Explique como o paralelismo difere da concorrência, com um exemplo. |
| **4** | Como deadlocks podem impactar sistemas distribuídos? Proponha uma solução. |
| **5** | Por que o escalonamento round-robin é adequado para sistemas interativos? |
| **6** | Como a memória virtual melhora a segurança e eficiência dos processos? |
---

# 7️⃣ Respostas dos Exercícios Práticos

## ✅ Resposta 1: Ciclo de Vida do Processo

```
Cliente HTTP envia requisição
        ↓
    [NOVO] ← SO cria processo
        ↓
    [PRONTO] ← Aloca memória, aguarda CPU
        ↓
    [RODANDO] ← Escalonador seleciona processo
        ↓
    [BLOQUEADO] ← Aguarda resposta do banco de dados
        ↓
    [RODANDO] ← Retorna ao processador com dados
        ↓
Envia resposta HTTP
        ↓
    [TERMINADO] ← Processo encerra e libera memória
```

## ✅ Resposta 2: Race Condition em Reservas

**❌ Problema**:
```
Cliente A                    Cliente B
    ↓                           ↓
Lê: Assentos = 1      Lê: Assentos = 1
    ↓                           ↓
Decrementa (1-1=0)    Decrementa (1-1=0)
    ↓                           ↓
Ambos conseguem reservar! ❌
```

**✅ Solução com Mutex**:
```
Cliente A              Cliente B
    ↓                      ↓
  LOCK                   LOCK
    │                    (aguarda)
    ↓                      │
Lê: 1                      │
Decrementa                 │
Escreve: 0                 │
  UNLOCK                   │
    │                      ↓
    │                    Tenta LOCK ✓
    │                    Lê: 0
    │                    Recusa compra ✓
```

## ✅ Resposta 3: Deadlock em Transferência Bancária

**❌ Problema**:
```
Transação A                 Transação B
Transfer A→B                Transfer B→A
    ↓                           ↓
LOCK(Conta A)              LOCK(Conta B)
    ↓                           ↓
Aguarda LOCK(B)            Aguarda LOCK(A)
    │                           │
    └─────── 🔴 IMPASSE ─────────┘
```

**✅ Prevenção - Ordem Fixa**:
```
Transação A                 Transação B
Transfer A→B                Transfer B→A
    ↓                           ↓
LOCK(Conta 1)              LOCK(Conta 1)
    ↓                       (aguarda)
LOCK(Conta 2)                  │
    ↓                           ↓
Processa                    Aguarda...
UNLOCK(Conta 2)                │
UNLOCK(Conta 1)                │
    ↓                           ↓
                           Obtém LOCK(1)
                           LOCK(Conta 2)
                           Processa ✓
```

## ✅ Resposta 4: Round-Robin vs. Prioridades

| Aspecto | Round-Robin | Prioridades |
|---------|------------|-------------|
| **Distribuição** | Tempo igual | Baseada em prioridade |
| **Usuários Normais** | Rápido ✅ | Pode atrasar ⚠️ |
| **Usuários Premium** | Sem vantagem | Rápido ✅ |
| **Justiça** | Justa ✅ | Injusta ⚠️ |
| **Melhor para Chat** | Round-Robin ✅ | Não recomendado |

**Justificativa**: Em chat em tempo real, todos os usuários devem ter experiência responsiva. Round-robin garante equidade.

## ✅ Resposta 5: Memória Virtual

```
Processo A              Memória Virtual          Memória Física
┌────────┐             ┌──────────────┐         ┌──────────────┐
│App A   │────────────→│0x1000-0x2000│────────→│0x5000-0x6000│
└────────┘             └──────────────┘         └──────────────┘
                       (Tabela de Páginas)

Processo B
┌────────┐             ┌──────────────┐         ┌──────────────┐
│App B   │────────────→│0x1000-0x2000│────────→│0x7000-0x8000│
└────────┘             └──────────────┘         └──────────────┘

Resultado:
✅ A e B usam mesmo endereço virtual
✅ Apontam para locais físicos diferentes
✅ Isolamento completo + segurança
```

---

# 8️⃣ Respostas dos Exercícios Teóricos

## 🔹 T1: Processo vs. Thread

| Aspecto | Processo | Thread |
|---------|----------|--------|
| **Memória** | Isolada | Compartilhada |
| **Overhead** | Alto | Baixo |
| **Criação** | Lenta | Rápida |
| **Sincronização** | IPC (Pipes) | Locks/Semáforos |
| **Exemplo** | Apache | Requisição HTTP |

## 🔹 T2: Necessidade de Sincronização

**Por quê?** Evita race conditions quando threads compartilham recursos

**Mecanismo**: Semáforo para limitar conexões simultâneas a um banco de dados
```
MAX_CONEXÕES = 10
Conexão 1 [1/10] → Conexão 11 [aguarda]
```

## 🔹 T3: Paralelismo vs. Concorrência

| Aspecto | Paralelismo | Concorrência |
|---------|-----------|--------------|
| **Execução** | Simultânea (múltiplos núcleos) | Aparente (CPU única) |
| **Hardware** | Múltiplas CPUs/GPUs | CPU única |
| **Exemplo** | ML em GPU | Servidor web |
| **Performance** | Verdadera melhora | Ilusão de simultaneidade |

## 🔹 T4: Deadlocks em Sistemas Distribuídos

**Impacto**: Microserviços ficam travados esperando recursos

```
Serviço A          Fila Mensagens 1     Serviço B
    ↓              (bloqueada)              ↓
Aguarda            ←────── Bloqueia ──────→ Aguarda
```

**Solução**: 
- Timeout nos bloqueios
- Algoritmos de detecção de ciclos
- Retry com backoff exponencial

## 🔹 T5: Round-Robin em Sistemas Interativos

- **Garante tempo equitativo** para cada processo
- **Reduz latência** em sistemas como chats e jogos
- Todos recebem CPU regularmente → responsividade uniforme

## 🔹 T6: Memória Virtual (Segurança e Eficiência)

### 🛡️ Segurança
- Processos isolados → impossível acessar dados de outro
- Proteção contra corrupção de memória

### ⚡ Eficiência
- Alocação dinâmica de recursos
- Swapping para memória limitada
- Permite mais processos que RAM disponível

---

# 9️⃣ Desafios Práticos

## 🎯 Desafio 1: Sistema de E-commerce

### Pergunta A
Descreva como processos e threads gerenciam múltiplas requisições de compra simultâneas.

### Pergunta B
Proponha uma estratégia de sincronização para evitar vendas duplicadas de estoque.

---

## 🎯 Desafio 2: Servidor Real-time

### Pergunta A
Explique como um servidor de streaming usa concorrência para entregar vídeos a milhares de usuários.

### Pergunta B
Sugira um algoritmo de escalonamento e explique como evitar deadlocks.

---

# 🔟 Recursos Essenciais

## 📚 Livros

| Livro | Autor | Foco |
|-------|-------|------|
| **Operating Systems: Three Easy Pieces** | Remzi H. Arpaci-Dusseau | Fundamentos completos |
| **Modern Operating Systems** | Andrew S. Tanenbaum | Aprofundado |

## 🎓 Cursos Online

- **MIT OpenCourseWare**: Operating Systems
- **Linux Documentation**: Processes and Concurrency
- **YouTube**: Operating Systems Crash Course

## 🔧 Ferramentas Práticas

```bash
# Monitorar processos em Linux
ps aux           # Lista todos os processos
top              # Monitor em tempo real
htop             # Monitor com interface melhorada
lsof             # Lista arquivos abertos por processo
strace           # Rastreia chamadas de sistema
```

---

# 1️⃣1️⃣ Dicas para o Sucesso

## 🎯 Ambiente de Estudo

```
✅ Linux (Ubuntu/Fedora)
   ├── Ferramentas: top, ps, htop, lsof, strace
   └── Prática com processos reais

✅ Docker & Kubernetes
   ├── Entender isolamento de processos
   └── Orquestração em 2025

✅ Coding & Debugging
   ├── Python/C com threading
   └── Simular race conditions
```

## ⏱️ Cronograma Recomendado

- **Dia 1-2**: Conceitos de Processos (1-2 horas/dia)
- **Dia 3-4**: Concorrência e Sincronização (2 horas/dia)
- **Dia 5-6**: Deadlocks e Scheduling (1.5 horas/dia)
- **Dia 7-8**: Projetos Práticos (3 horas/dia)

## 🚀 Prática Extra

1. **Simular servidor web** com processos/threads
2. **Criar race condition** intencionalmente e resolver
3. **Detectar deadlock** em código e propor solução
4. **Benchmark** de scheduling algorithms

## 🎯 Contexto 2025

```
Prepare-se para:
├── Sistemas Distribuídos (gRPC, Protocol Buffers)
├── Contêineres (Docker) e Orquestração (Kubernetes)
├── Cloud Native (AWS, GCP, Azure)
├── Microserviços com sincronização distribuída
└── Edge Computing com recursos limitados
```

---

# 📤 Entrega Final

> 🎓 **Crie um GitHub Gist com**:
> - ✅ Respostas dos exercícios (1-6)
> - ✅ Diagramas explicando estados de processos
> - ✅ Exemplos de sincronização em código
> - ✅ Análise de deadlock resolvido
> 
> **Responda com o link do Gist para validação** ✓