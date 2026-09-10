# 🗺️ AreaTI / Omnitech — Roadmap Completo de Estudos (com Q&A)

> Roadmap estruturado por fases (0 a 14), com termos-chave e **perguntas + respostas** para guiar o estudo direto no VS Code.

---

## Índice

- [Phase 0 — Fundamentos Matemáticos](#phase-0--fundamentos-matemáticos)
- [Phase 1 — Fundamentos de TI](#phase-1--fundamentos-de-ti)
- [Phase 2 — Programação Core](#phase-2--programação-core)
- [Phase 3 — Front-End Web](#phase-3--front-end-web)
- [Phase 4 — Back-End](#phase-4--back-end)
- [Phase 5 — Dados (Science / Analyst / Engineer)](#phase-5--dados-science--analyst--engineer)
- [Phase 6 — Data Science e IA](#phase-6--data-science-e-ia)
- [Phase 7 — Desenvolvimento Específico de Plataforma](#phase-7--desenvolvimento-específico-de-plataforma)
- [Phase 8 — DevOps e Cloud](#phase-8--devops-e-cloud)
- [Phase 9 — Segurança](#phase-9--segurança)
- [Phase 10 — Testes e Arquitetura de Software](#phase-10--testes-e-arquitetura-de-software)
- [Phase 11 — DevOps Avançado e Automação](#phase-11--devops-avançado-e-automação)
- [Phase 12 — Tecnologias Emergentes](#phase-12--tecnologias-emergentes)
- [Phase 13 — Freelancing e Carreira Internacional](#phase-13--freelancing-e-carreira-internacional)
- [Phase 14 — Carreiras em TI (Visão Geral)](#phase-14--carreiras-em-ti-visão-geral)

---

## Phase 0 — Fundamentos Matemáticos
**Duração estimada:** 4 semanas · **Trilhas:** Beginner · Intermediate · Advanced

**P: Quais operações matemáticas básicas preciso dominar antes de programar?**
R: Aritmética (soma, subtração, multiplicação, divisão, módulo), álgebra básica (equações, variáveis), lógica proposicional (E, OU, NÃO), e noções de conjuntos e funções. Módulo (`%`) e potências aparecem constantemente em algoritmos.

**P: Como a lógica matemática se relaciona com a lógica de programação?**
R: Estruturas condicionais (`if/else`) são aplicações diretas de lógica proposicional; loops usam indução matemática; álgebra booleana rege operadores como `&&`, `||`, `!`.

**P: O que é notação binária e por que é importante?**
R: É o sistema numérico de base 2 (0 e 1) usado internamente por computadores para representar dados e instruções — a base de tudo em hardware e memória.

**P: O que é lógica proposicional?**
R: Ramo da lógica que trabalha com proposições (verdadeiro/falso) combinadas por operadores como E, OU, NÃO — base para condicionais em código.

---

## Phase 1 — Fundamentos de TI
**Duração estimada:** 4-6 semanas

### 1.1 Hardware e Ciência da Computação
**P: O que é Hardware?**
R: São os componentes físicos de um computador — CPU, RAM, disco, placa-mãe, periféricos.

**P: O que é Software?**
R: Conjunto de instruções (programas) que dizem ao hardware o que fazer; divide-se em sistema (SO) e aplicativos.

**P: O que é uma CPU?**
R: Unidade Central de Processamento — o "cérebro" do computador, executa instruções.

**P: O que é RAM?**
R: Memória volátil de acesso rápido usada para armazenar dados temporários durante a execução de programas.

**P: SSD vs HDD?**
R: SSD usa memória flash (mais rápido, sem partes móveis); HDD usa discos magnéticos giratórios (mais lento, mas historicamente mais barato por GB).

**P: O que é uma GPU?**
R: Unidade de Processamento Gráfico, especializada em cálculos paralelos — usada em gráficos e também em IA/Machine Learning.

**P: O que é uma Motherboard?**
R: Placa-mãe que conecta e permite comunicação entre todos os componentes de hardware do computador.

**P: O que é uma Fonte de Alimentação (PSU)?**
R: Componente que converte energia elétrica da tomada em voltagens utilizáveis pelos componentes internos.

**P: O que é uma IDE?**
R: Ambiente de Desenvolvimento Integrado — software que reúne editor de código, debugger e ferramentas de build em um só lugar.

**P: O que é um Debugger?**
R: Ferramenta que permite pausar, inspecionar e testar código passo a passo para encontrar erros.

**P: O que é um Code Linter?**
R: Ferramenta que analisa o código estaticamente em busca de erros de estilo, bugs potenciais e más práticas.

**P: O que é ssd?**
R:

### 1.2/1.3 Sistemas Operacionais, Virtualização e Terminal

**P: O que é um Sistema Operacional (OS)?**
R: Software que gerencia recursos de hardware (CPU, memória, disco) e fornece uma interface para que outros programas e o usuário interajam com a máquina.

**P: O que é Linux?**
R: Sistema operacional de código aberto baseado em Unix, amplamente usado em servidores, nuvem e desenvolvimento.

**P: O que é Windows?**
R: Sistema operacional proprietário da Microsoft, dominante em desktops pessoais e corporativos.

**P: O que é macOS?**
R: Sistema operacional da Apple, baseado em Unix (Darwin), usado nos computadores Mac.

**P: O que é um Kernel?**
R: O núcleo do sistema operacional — gerencia diretamente hardware, memória, processos e comunicação entre software e dispositivos físicos.

**P: O que é um Processo e uma Thread?**
R: Processo é uma instância de um programa em execução, com memória própria. Thread é uma linha de execução dentro de um processo; um processo pode ter várias threads compartilhando a mesma memória.

**P: O que é um Sistema de Arquivos (File System)?**
R: Estrutura que organiza como dados são armazenados, nomeados e recuperados em um disco (ex: NTFS, ext4, APFS).

### 1.4 Internet e Redes 🌍

**P: O que é HTTP?**
R: Protocolo padrão da internet responsável pela comunicação e transferência de dados entre clientes (navegadores) e servidores.

**P: O que é HTTPS?**
R: Versão criptografada e segura do HTTP, protegendo a troca de dados via certificados SSL/TLS.

**P: O que é DNS?**
R: Sistema que traduz nomes de domínio (ex: google.com) em endereços IP.

**P: O que é TCP/IP?**
R: Conjunto de protocolos que define como dados são divididos, endereçados, transmitidos e reconstruídos na internet.

**P: Diferença entre TCP e UDP?**
R: TCP é confiável, com confirmação de entrega e ordenação de pacotes; UDP é mais rápido mas não garante entrega — usado em streaming e jogos.

**P: O que é uma Subnet?**
R: Subdivisão lógica de uma rede maior, usada para organizar e isolar tráfego.

**P: O que é uma VPN?**
R: Rede privada virtual que cria um túnel criptografado entre o dispositivo e um servidor, ocultando tráfego e IP real.

**P: O que é um MAC Address?**
R: Identificador físico único de uma interface de rede, atribuído pelo fabricante.

### 1.5 Programação e Lógica

**P: O que é uma Variável?**
R: Espaço nomeado na memória que armazena um valor que pode mudar durante a execução do programa.

**P: O que é uma Constante?**
R: Valor que, uma vez definido, não pode ser alterado durante a execução.

**P: O que são Operadores Condicionais?**
R: Estruturas (`if`, `else`, `switch`) que permitem ao programa tomar decisões com base em condições verdadeiras/falsas.

**P: O que é um Loop?**
R: Estrutura de repetição (`for`, `while`) que executa um bloco de código múltiplas vezes.

**P: O que é um Array?**
R: Estrutura de dados que armazena uma lista ordenada de elementos, acessados por índice.

**P: O que é um Objeto?**
R: Estrutura de dados chave-valor que agrupa propriedades e métodos relacionados.

**P: O que é uma Função?**
R: Bloco de código reutilizável que executa uma tarefa específica e pode receber parâmetros e retornar valores.

**P: O que é uma Classe?**
R: Modelo (blueprint) que define propriedades e comportamentos para criar objetos em Programação Orientada a Objetos.

**P: O que é POO (Programação Orientada a Objetos)?**
R: Paradigma que organiza o código em torno de objetos, combinando dados e comportamento, com pilares como encapsulamento, herança e polimorfismo.

**P: O que é Async/Await?**
R: Sintaxe que permite escrever código assíncrono (que espera operações demoradas, como requisições de rede) de forma sequencial e legível.

**P: O que é o Event Loop?**
R: Mecanismo que gerencia a execução de tarefas assíncronas em linguagens como JavaScript, processando a fila de callbacks sem bloquear a thread principal.

**P: O que é o Garbage Collector?**
R: Processo automático que libera memória ocupada por objetos que não são mais utilizados pelo programa.

#### 📌POO

**P: O que são Encapsulamento, Herança e Polimorfismo?**
R: Encapsulamento esconde detalhes internos de um objeto; Herança permite que uma classe reutilize/estenda comportamento de outra; Polimorfismo permite que objetos de classes diferentes respondam de formas diferentes ao mesmo método.

**P: O que é uma Interface?**
R: Contrato que define quais métodos uma classe deve implementar, sem especificar como.



### 1.6 Hardware e Sistemas Embarcados *(Opcional)*
**P: Qual a diferença entre Hardware, Software e Sistema Operacional?**
R: Hardware são os componentes físicos; Software são as instruções executadas; o Sistema Operacional é o software intermediário que gerencia o hardware para os demais programas.


---

## Phase 2 — Programação Core
**Duração estimada:** 8-10 semanas

### 2.1 Estruturas de Dados e Algoritmos — Big Tech Ready

**P: Quais estruturas de dados são essenciais para entrevistas técnicas?**
R: Arrays, Listas Encadeadas, Pilhas, Filas, Árvores (Binary Tree, BST), Grafos, Hash Tables/Maps e Heaps.

**P: Quais algoritmos são mais cobrados (LeetCode)?**
R: Busca binária, ordenação (quicksort/mergesort), BFS/DFS em grafos e árvores, programação dinâmica, técnicas de dois ponteiros e sliding window.

**P: Como treinar para entrevistas no estilo LeetCode?**
R: Praticar problemas categorizados por padrão (não aleatoriamente), entender a complexidade Big O de cada solução, e revisar problemas já resolvidos periodicamente (repetição espaçada).

### 2.2 Controle de Versão com Git & GitHub

**P: Qual a diferença entre Git e GitHub?**
R: Git é o sistema de controle de versão (ferramenta local); GitHub é uma plataforma online que hospeda repositórios Git e adiciona colaboração, CI/CD e social coding.

**P: O que é um Commit?**
R: Um snapshot (registro) das alterações feitas nos arquivos do repositório em um determinado momento.

**P: O que é uma Branch?**
R: Uma linha de desenvolvimento paralela e independente dentro do mesmo repositório.

**P: O que é Merge?**
R: Processo de combinar as alterações de uma branch em outra.

**P: O que é um Pull Request?**
R: Solicitação para que as alterações de uma branch sejam revisadas e integradas (merge) em outra, geralmente com revisão de código.

**P: O que é Rebase?**
R: Técnica que reaplica commits de uma branch sobre outra, reescrevendo o histórico para mantê-lo linear.

**P: O que é Git Flow?**
R: Modelo de fluxo de trabalho com branches padronizadas (main, develop, feature, release, hotfix) para organizar o desenvolvimento em equipe.

---

## Phase 3 — Front-End Web
**Duração estimada:** 6-8 semanas · 🌐 WEB Front & Backend

### 3.1 HTML, CSS e JavaScript

**P: O que é HTML?**
R: Linguagem de marcação usada para estruturar o conteúdo de páginas web (títulos, parágrafos, imagens, links).

**P: O que é CSS?**
R: Linguagem de estilização usada para controlar a aparência visual (cores, layout, fontes) de páginas HTML.

**P: O que é JavaScript?**
R: Linguagem de programação de alto nível que segue o padrão ECMAScript, usada para adicionar interatividade e lógica às páginas web.

**P: O que é TypeScript?**
R: Superset do JavaScript que adiciona tipagem estática opcional, ajudando a detectar erros em tempo de desenvolvimento.

**P: O que é o DOM?**
R: Document Object Model — representação em árvore do HTML que o JavaScript manipula para alterar conteúdo e estilo dinamicamente.

### 3.2 React e Next.js

**P: O que é o Box Model?**
R: Modelo do CSS que descreve como cada elemento é composto por conteúdo, padding, borda e margin.

**P: O que é Flexbox?**
R: Sistema de layout do CSS que facilita alinhar e distribuir espaço entre itens em um container, mesmo com tamanhos dinâmicos.

**P: O que são CSS Preprocessors?**
R: Ferramentas (como Sass, Less) que estendem o CSS com variáveis, funções e aninhamento, compilando para CSS puro.

**P: O que é Event Delegation?**
R: Técnica de anexar um único listener de evento a um elemento pai para gerenciar eventos de múltiplos filhos, aproveitando a propagação (bubbling) de eventos.

**P: O que é AJAX?**
R: Técnica que permite atualizar partes de uma página sem recarregá-la inteira, fazendo requisições assíncronas ao servidor.

**P: O que é JSON?**
R: Formato leve de texto para troca de dados estruturados, baseado em pares chave-valor, amplamente usado em APIs.

**P: O que é React?**
R: Biblioteca JavaScript (Meta) para construir interfaces de usuário baseadas em componentes reutilizáveis e um DOM virtual.

**P: O que é Vue.js e o que são Single File Components?**
R: Vue.js é um framework progressivo para construir interfaces; SFCs são arquivos `.vue` que combinam template (HTML), lógica (JS) e estilo (CSS) em um único arquivo.

**P: Quais são os Lifecycle Hooks do Vue.js?**
R: Métodos especiais (`created`, `mounted`, `updated`, `unmounted`, etc.) chamados automaticamente em diferentes estágios da vida de um componente.

**P: Quais os benefícios do TypeScript?**
R: Detecção de erros em tempo de compilação, autocompletar mais preciso, código mais legível e manutenível em projetos grandes.

---

## Phase 4 — Back-End
**Duração estimada:** 6-8 semanas

**Trilhas:** 4.1 Node.js/Express · 4.2 TypeScript · 4.3 Java/Spring Boot · 4.4 C#/.NET · 4.5 Python/Django

- **API** — interface de comunicação entre sistemas
- **REST** — arquitetura para APIs baseada em recursos
- **RESTful** — API que segue os princípios REST
- **HTTP/HTTPS** — protocolos de comunicação web
- **CRUD** — Create, Read, Update, Delete
- **JSON** — formato leve de troca de dados
- **JWT** — token de autenticação/autorização
- **Middleware** — camada intermediária entre requisição e resposta
- **MVC** — padrão de arquitetura Model-View-Controller
- **ORM** — mapeamento objeto-relacional
- **SQL** vs **NoSQL**
- **Index** — estrutura para acelerar consultas
- **Cache** — armazenamento temporário para performance
- **Session** — estado do usuário no servidor
- **CORS** — política de compartilhamento entre origens
- **WebSocket** — comunicação bidirecional em tempo real
- **GraphQL** — linguagem de consulta para APIs
- **SSR** — renderização no servidor

**P: O que é uma API?**
R: Interface de Programação de Aplicações — conjunto de regras que permite comunicação entre diferentes sistemas de software.

**P: O que é REST e RESTful?**
R: REST é um estilo arquitetural para APIs baseado em recursos identificados por URLs; RESTful é uma API que segue esses princípios (uso correto de métodos HTTP, statelessness, etc.).

**P: O que é CRUD?**
R: Acrônimo para as quatro operações básicas de persistência de dados: Create, Read, Update, Delete.

**P: O que é JWT?**
R: JSON Web Token — token compacto e assinado usado para autenticação e transmissão segura de informações entre partes.

**P: O que é Middleware?**
R: Função que intercepta requisições entre o cliente e a resposta final, usada para autenticação, logging, tratamento de erros, etc.

**P: O que é MVC?**
R: Padrão de arquitetura que separa a aplicação em Model (dados), View (interface) e Controller (lógica), facilitando organização e manutenção.

**P: O que é ORM?**
R: Object-Relational Mapping — técnica que mapeia objetos do código para tabelas de um banco relacional, evitando escrever SQL manualmente.

**P: Qual a diferença entre SQL e NoSQL?**
R: SQL usa esquemas rígidos e tabelas relacionais (ex: PostgreSQL); NoSQL é mais flexível, com modelos de documento, chave-valor, grafo ou coluna (ex: MongoDB).

**P: O que é Index (banco de dados)?**
R: Estrutura que acelera buscas em uma tabela, similar a um índice de livro.

**P: O que é Cache?**
R: Armazenamento temporário de dados frequentemente acessados, reduzindo tempo de resposta e carga no servidor/banco.

**P: O que é CORS?**
R: Cross-Origin Resource Sharing — mecanismo de segurança do navegador que controla quais domínios podem fazer requisições a uma API.

**P: O que é WebSocket?**
R: Protocolo que permite comunicação bidirecional e em tempo real entre cliente e servidor, mantendo uma conexão aberta.

**P: O que é GraphQL?**
R: Linguagem de consulta para APIs que permite ao cliente solicitar exatamente os dados que precisa, evitando over/under-fetching.

**P: O que são Microsserviços?**
R: Arquitetura que divide uma aplicação em serviços pequenos, independentes e implantáveis separadamente, cada um responsável por uma funcionalidade específica.

**P: O que é RPC e gRPC?**
R: RPC (Remote Procedure Call) permite chamar funções em outro processo/máquina como se fossem locais; gRPC é uma implementação moderna da Google que usa HTTP/2 e Protocol Buffers para alta performance.



---

## Phase 5 — Dados (Science / Analyst / Engineer)
📊 DATA SCIENCE

### 5.1 Bancos de Dados: MongoDB e Mongoose

**P: Para que serve o SELECT em SQL?**
R: Consulta e retorna dados de uma ou mais tabelas.

**P: Para que serve o JOIN?**
R: Combina linhas de duas ou mais tabelas com base em uma coluna relacionada.

**P: Para que serve GROUP BY?**
R: Agrupa linhas que compartilham um valor em comum, geralmente usado com funções agregadoras (COUNT, SUM, AVG).

**P: O que é uma VIEW?**
R: Uma "tabela virtual" definida por uma consulta SQL salva, que pode ser reutilizada como se fosse uma tabela.

**P: O que é Primary Key e Foreign Key?**
R: Primary Key identifica unicamente um registro em uma tabela; Foreign Key referencia a Primary Key de outra tabela, criando relacionamentos.

**P: O que é MongoDB e o que são Documentos?**
R: MongoDB é um banco NoSQL orientado a documentos; cada "documento" é um registro flexível em formato JSON/BSON, sem esquema fixo.

**P: O que é Aggregation no MongoDB?**
R: Pipeline de operações (filtrar, agrupar, transformar) aplicadas sequencialmente aos documentos para produzir resultados agregados.

**P: O que é Data Science?**
R: Área que combina estatística, programação e conhecimento de domínio para extrair insights e padrões de dados.

**P: O que é Big Data?**
R: Conjuntos de dados tão grandes ou complexos que exigem ferramentas e técnicas especiais de processamento (os "3 Vs": Volume, Velocidade, Variedade).

**P: O que é ETL?**
R: Extract, Transform, Load — processo de extrair dados de fontes, transformá-los e carregá-los em um destino (como um data warehouse).

**P: O que é um Data Warehouse?**
R: Repositório centralizado de dados estruturados e históricos, otimizado para consultas analíticas.

**P: O que é um Data Lake?**
R: Repositório que armazena dados brutos (estruturados e não estruturados) sem exigir um esquema definido previamente.

**P: O que é Business Intelligence (BI)?**
R: Conjunto de estratégias e ferramentas para transformar dados brutos em informações úteis para decisões de negócio.

**P: O que é um Dashboard?**
R: Painel visual que exibe métricas e KPIs de forma resumida, geralmente em tempo real.

**P: O que é Feature Engineering?**
R: Processo de criar ou transformar variáveis (features) a partir dos dados brutos para melhorar o desempenho de modelos de Machine Learning.

**P: O que é EDA (Exploratory Data Analysis)?**
R: Análise exploratória inicial dos dados para entender padrões, distribuições, valores ausentes e outliers antes da modelagem.

### 5.2 Bancos de Dados: PostgreSQL e Prisma

**P: O que é Prisma?**
R: ORM moderno para Node.js/TypeScript que facilita consultas, migrações e modelagem de banco de dados relacional de forma type-safe.

---

## Phase 6 — Data Science e IA
**Duração estimada:** 8-10 semanas · 🤖 IA / ML / DL

**P: O que é Inteligência Artificial (IA)?**
R: Campo da computação dedicado a criar sistemas capazes de realizar tarefas que normalmente exigiriam inteligência humana.

**P: O que é Machine Learning?**
R: Subárea da IA em que sistemas aprendem padrões a partir de dados, sem serem explicitamente programados para cada regra.

**P: O que é Deep Learning?**
R: Subárea do Machine Learning que usa redes neurais profundas (com múltiplas camadas) para aprender representações complexas dos dados.

**P: O que é uma Neural Network?**
R: Modelo computacional inspirado no cérebro humano, composto por camadas de "neurônios" artificiais conectados que ajustam pesos durante o treinamento.

**P: O que é Backpropagation?**
R: Algoritmo que calcula o gradiente do erro e ajusta os pesos da rede neural de trás para frente, permitindo o aprendizado.

**P: O que são Overfitting e Underfitting?**
R: Overfitting é quando o modelo aprende demais os dados de treino (incluindo ruído) e generaliza mal; Underfitting é quando o modelo é simples demais e não captura os padrões relevantes.

**P: Qual a diferença entre Supervised, Unsupervised e Reinforcement Learning?**
R: Supervised usa dados rotulados (entrada→saída conhecida); Unsupervised busca padrões em dados sem rótulos; Reinforcement Learning aprende por tentativa e erro, recebendo recompensas ou penalidades.

**P: O que são TensorFlow e PyTorch?**
R: São os dois principais frameworks de Deep Learning — TensorFlow (Google) e PyTorch (Meta AI) — usados para construir e treinar redes neurais.

**P: O que é um LLM?**
R: Large Language Model — modelo de linguagem treinado em grandes volumes de texto, capaz de gerar e compreender linguagem natural (ex: a família de modelos Claude).

**P: O que é NLP?**
R: Natural Language Processing — área da IA focada em processar e entender linguagem humana (texto e fala).

**P: O que é Computer Vision?**
R: Área da IA dedicada a permitir que máquinas interpretem e compreendam imagens e vídeos.

**P: Qual a diferença entre Training e Inference?**
R: Training é o processo de ajustar os pesos do modelo usando dados; Inference é usar o modelo já treinado para fazer previsões sobre novos dados.

---

## Phase 7 — Desenvolvimento Específico de Plataforma
**Duração estimada:** 8-10 semanas *(escolher uma trilha)*

### 7.0 Desktop (Electron) 🖥️

**P: O que é Electron.js?**
R: Framework que permite criar aplicações desktop multiplataforma usando tecnologias web (HTML, CSS, JS), combinando Chromium e Node.js.

**P: O que são arquivos .exe e .msi?**
R: São formatos de instalador/executável do Windows; .exe é um executável direto, .msi é um pacote de instalação padronizado do Windows Installer.

**P: O que é Cross-Platform Desktop Development?**
R: Desenvolvimento de aplicações que rodam em múltiplos sistemas operacionais (Windows, macOS, Linux) a partir de uma única base de código.

### 7.1 Mobile (Flutter) 📱

- **Android** (Google) vs **iOS** (Apple)
- **Flutter** — framework mobile do Google
- **React Native** — framework mobile da Meta
- **Electron** — apps desktop com web tech
- **APK** — pacote instalável Android

**P: O que é Flutter?**
R: Framework do Google para desenvolvimento mobile multiplataforma, usando a linguagem Dart e um único código-base para iOS e Android.

**P: O que é React Native?**
R: Framework da Meta que permite construir apps mobile nativos usando JavaScript/React.

**P: O que é um APK?**
R: Android Package — formato de arquivo usado para distribuir e instalar aplicativos no Android.

**P: Qual a diferença entre Native App e Hybrid App?**
R: Native App é desenvolvido especificamente para uma plataforma (Swift/Kotlin), com melhor performance; Hybrid App usa uma base de código web/multiplataforma rodando dentro de um wrapper nativo.

### 7.2 Game Development (Unity) 🎮

- O que é um Game Engine?
- O que é Unity? O que é Unreal Engine?
- O que é um Game Loop?
- O que são Game Assets?
- O que é um Physics Engine?
- O que é uma Hitbox?
- O que é FPS em jogos?
- O que é um Game Build?

**P: O que é Unity e o que é Unreal Engine?**
R: São as duas principais game engines do mercado — Unity (Unity Technologies), popular por acessibilidade e uso de C#; Unreal Engine (Epic Games), conhecida por gráficos de altíssima fidelidade e uso de C++/Blueprints.

**P: O que é um Game Loop?**
R: Ciclo contínuo de execução que atualiza estado do jogo, processa input e renderiza a tela, repetido a cada frame.

**P: O que são Game Assets?**
R: Recursos usados em um jogo — modelos 3D, texturas, sons, animações, sprites.

**P: O que é um Physics Engine?**
R: Sistema que simula física realista (gravidade, colisões, movimento) dentro do jogo.

**P: O que é uma Hitbox?**
R: Área invisível usada para detectar colisões entre objetos ou personagens no jogo.

**P: O que é FPS em jogos?**
R: Frames Per Second — quantidade de quadros renderizados por segundo, indicador de fluidez visual.

- **Game Engine** — motor de jogo
- **Unity** (Unity Technologies) vs **Unreal Engine** (Epic Games)
- **FPS** — Frames Per Second
- **Physics Engine** — sistema de física do jogo
- **Sprite** — imagem 2D em jogo
- **Shader** — programa que define renderização gráfica
- **Ray Tracing** — técnica avançada de iluminação

### 7.3 Hardware (Arduino)

**P: O que é Arduino?**
R: Plataforma de prototipagem eletrônica de código aberto, com placas programáveis usadas para projetos de hardware e IoT.

---

## Phase 8 — DevOps e Cloud
**Duração estimada:** 6-8 semanas · ☁️ CLOUD & DEVOPS

### 8.1 Docker e Kubernetes

**P: O que é Docker?**
R: Plataforma que empacota aplicações e suas dependências em containers isolados e portáveis, garantindo consistência entre ambientes.

**P: O que é um Container?**
R: Unidade leve e isolada que empacota código, bibliotecas e dependências, compartilhando o kernel do sistema operacional host.

**P: O que é Kubernetes?**
R: Orquestrador de containers que automatiza deploy, escalonamento e gerenciamento de aplicações containerizadas em cluster.

### 8.2 Cloud (AWS · GCP · Azure)

**P: O que é Cloud Computing?**
R: Entrega de recursos de computação (servidores, armazenamento, banco de dados) sob demanda via internet, com pagamento conforme uso.

**P: O que são IaaS, PaaS e SaaS?**
R: IaaS (Infraestrutura como Serviço) fornece servidores/redes virtuais; PaaS (Plataforma como Serviço) fornece ambiente pronto para desenvolver sem gerenciar infraestrutura; SaaS (Software como Serviço) entrega o software pronto para uso via navegador.

**P: O que é CI/CD?**
R: Integração Contínua (Continuous Integration) e Entrega/Deploy Contínuo (Continuous Delivery/Deployment) — práticas que automatizam testes e implantação de código com frequência.

**P: O que é um Load Balancer?**
R: Componente que distribui tráfego de rede entre múltiplos servidores para evitar sobrecarga e aumentar disponibilidade.

**P: O que é um Reverse Proxy?**
R: Servidor intermediário que recebe requisições dos clientes e as encaminha para servidores backend, usado por ferramentas como Nginx.

**P: O que são EC2, S3 e Lambda (AWS)?**
R: EC2 fornece máquinas virtuais; S3 é armazenamento de objetos (arquivos); Lambda executa código sob demanda sem gerenciar servidores (serverless).

**P: O que é Serverless?**
R: Modelo de execução em que o provedor de nuvem gerencia a infraestrutura automaticamente, e o desenvolvedor só se preocupa com o código.

**P: O que é Terraform?**
R: Ferramenta de Infraestrutura como Código (IaC) que permite provisionar e gerenciar recursos de nuvem através de arquivos de configuração declarativos.

**P: O que é Blue-Green Deployment?**
R: Estratégia de deploy que mantém dois ambientes idênticos (azul e verde); o tráfego é alternado entre eles para lançar novas versões sem downtime.

**P: O que são CDN e caching?**
R: CDN (Content Delivery Network) distribui conteúdo em servidores geograficamente próximos ao usuário, reduzindo latência.

#### Performance & PWA

**P: O que é Lazy Loading?**
R: Técnica que adia o carregamento de recursos (imagens, componentes) até que sejam realmente necessários, melhorando performance inicial.

**P: O que são Service Workers?**
R: Scripts que rodam em segundo plano no navegador, permitindo cache offline, notificações push e funcionalidades de PWA.

**P: O que é um PWA (Progressive Web App)?**
R: Aplicação web que se comporta como um app nativo — instalável, funciona offline e envia notificações.

#### Responsive Design / Segurança

**P: O que é Responsive Design?**
R: Abordagem de design que adapta o layout de um site a diferentes tamanhos de tela e dispositivos.

**P: O que é uma Media Query?**
R: Regra CSS que aplica estilos diferentes conforme características da tela (largura, orientação), base do design responsivo.

**P: O que é SQL Injection?**
R: Ataque que insere código SQL malicioso em campos de entrada para manipular ou acessar indevidamente o banco de dados.

**P: O que é XSS?**
R: Cross-Site Scripting — ataque que injeta scripts maliciosos em páginas web visualizadas por outros usuários.

**P: O que é CSRF?**
R: Cross-Site Request Forgery — ataque que engana um usuário autenticado para executar ações indesejadas em um site sem seu consentimento.

**P: Qual a diferença entre Hashing e Encryption?**
R: Hashing é uma transformação irreversível (usada para senhas); Encryption (criptografia) é reversível com uma chave, usada para proteger dados que precisam ser recuperados.

**P: O que é uma Virtual Machine (VM)?**
R: Ambiente virtualizado que simula um computador completo, rodando seu próprio sistema operacional sobre um hardware físico compartilhado.

---

## Phase 9 — Segurança
**Duração estimada:** 6-8 semanas · 🔐 CYBERSECURITY

- O que é Cybersecurity?
- **Criptografia** — proteção de dados via codificação
- **Hash** — função que transforma dado em valor fixo
- **SHA-256** — algoritmo de hash seguro
- **Firewall** — filtro de tráfego de rede
- **Phishing** — golpe para roubar dados
- **XSS** — ataque via scripts maliciosos
- **SQL Injection** — ataque via injeção de SQL
- **OAuth** — protocolo de autorização
- **2FA** — autenticação em dois fatores
- **PenTest** — teste de invasão
- O que é um Firewall?
- O que é uma VPN?
- O que é Phishing?
- O que é uma Zero-Day Vulnerability?
- O que é Penetration Testing?
- O que é Social Engineering?

**P: O que é Cybersecurity?**
R: Prática de proteger sistemas, redes e dados contra ataques, danos ou acessos não autorizados.

**P: O que é um Firewall?**
R: Sistema que filtra tráfego de rede com base em regras de segurança, bloqueando acessos não autorizados.

**P: O que é Phishing?**
R: Golpe que usa comunicações fraudulentas (geralmente e-mail) para enganar vítimas e roubar dados sensíveis.

**P: O que é uma Zero-Day Vulnerability?**
R: Falha de segurança desconhecida pelo fabricante/desenvolvedor, explorada por atacantes antes que uma correção exista.

**P: O que é Penetration Testing (PenTest)?**
R: Teste de invasão autorizado, simulando ataques reais para identificar vulnerabilidades em um sistema.

**P: O que é Social Engineering?**
R: Técnicas de manipulação psicológica usadas para enganar pessoas e obter acesso a informações ou sistemas confidenciais.

**P: O que é SHA-256?**
R: Algoritmo de hash criptográfico que gera uma sequência fixa de 256 bits a partir de qualquer entrada, usado para verificar integridade de dados.

**P: O que é OAuth?**
R: Protocolo de autorização que permite que aplicações acessem recursos de um usuário em outro serviço sem compartilhar sua senha.

**P: O que é 2FA?**
R: Autenticação em Dois Fatores — camada extra de segurança que exige uma segunda forma de verificação além da senha (ex: código no celular).

---

## Phase 10 — Testes e Arquitetura de Software
**Duração estimada:** 6-8 semanas

### 10.1 Testes Automatizados

**P: Quais tipos de teste existem?**
R: Testes unitários (testam unidades isoladas de código), testes de integração (testam a interação entre módulos), testes E2E/end-to-end (simulam o fluxo completo do usuário) e testes de aceitação.

**P: O que é TDD (Test-Driven Development)?**
R: Prática de escrever os testes antes do código de produção, guiando o desenvolvimento através de ciclos de "red-green-refactor".

**P: O que é Mock em testes?**
R: Objeto simulado que substitui uma dependência real (como uma API externa) durante os testes, permitindo isolar o comportamento testado.

### 10.2 Clean Architecture e Design Patterns

**P: O que é Clean Architecture?**
R: Abordagem de arquitetura de software que organiza o código em camadas concêntricas, isolando regras de negócio de detalhes de infraestrutura (banco, UI, frameworks), facilitando testes e manutenção.

**P: O que são Design Patterns?**
R: Soluções reutilizáveis e testadas para problemas comuns de design de software (ex: Singleton, Factory, Observer, Strategy).

**P: O que são os princípios SOLID?**
R: Conjunto de 5 princípios de design orientado a objetos — Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation e Dependency Inversion — que promovem código mais manutenível.

---

## Phase 11 — DevOps Avançado e Automação
**Duração estimada:** 4-6 semanas

### 11.1 CI/CD com GitHub Actions

**P: O que é GitHub Actions?**
R: Ferramenta de automação nativa do GitHub que permite criar pipelines de CI/CD diretamente no repositório, executando testes e deploys automaticamente a cada push/PR.

**P: O que é um Workflow no GitHub Actions?**
R: Arquivo YAML que define uma sequência automatizada de jobs e steps disparados por eventos (push, pull request, schedule).

### 11.2 DevOps Avançado

**P: O que é Infrastructure as Code (IaC)?**
R: Prática de gerenciar e provisionar infraestrutura através de arquivos de configuração versionáveis, em vez de configuração manual.

**P: O que é Observabilidade?**
R: Capacidade de entender o estado interno de um sistema através de métricas, logs e traces, indo além do monitoramento tradicional.

---

## Phase 12 — Tecnologias Emergentes
**Duração estimada:** 8-10 semanas

### 12.1 Blockchain ⛓️

**P: O que é Blockchain?**
R: Livro-razão (ledger) distribuído e imutável, onde transações são registradas em blocos encadeados criptograficamente.

**P: O que é Bitcoin?**
R: Primeira criptomoeda, criada por Satoshi Nakamoto, funcionando sobre uma blockchain descentralizada.

**P: O que é Ethereum?**
R: Blockchain que introduziu os smart contracts, permitindo aplicações descentralizadas (dApps) além de transações financeiras simples.

**P: O que é um Smart Contract?**
R: Contrato autoexecutável cujas regras são escritas em código e rodam automaticamente na blockchain quando condições são satisfeitas.

**P: O que é DeFi?**
R: Finanças Descentralizadas — serviços financeiros (empréstimos, trocas, investimentos) construídos sobre blockchain, sem intermediários tradicionais.

**P: O que é um NFT?**
R: Token Não Fungível — ativo digital único e verificável na blockchain, representando propriedade de um item específico (arte, colecionável, etc.).

### 12.2 Computação Quântica

**P: O que é Computação Quântica?**
R: Paradigma de computação que usa qubits (que podem representar 0 e 1 simultaneamente via superposição) em vez de bits clássicos, permitindo resolver certos problemas exponencialmente mais rápido.

### 12.3 Realidade Virtual

**P: O que é Realidade Virtual (VR)?**
R: Tecnologia que cria um ambiente digital imersivo simulado, geralmente experienciado através de headsets, isolando o usuário do mundo real.

**P: Qual a diferença entre VR, AR e MR?**
R: VR (Virtual Reality) substitui totalmente o ambiente real; AR (Augmented Reality) sobrepõe elementos digitais ao mundo real; MR (Mixed Reality) combina e interage com ambos em tempo real.

---

## Phase 13 — Freelancing e Carreira Internacional
**Duração estimada:** 4-6 semanas / 6 semanas

- 13.1 Career Skills · 13.2 Integration Projects (Portfolio) · 13.3 Freelancing Skills · 13.4 Certifications and Interviews · 13.5 Integration Projects (Global Clients)

- Como construir um portfólio de projetos que impressione recrutadores?
- Quais certificações agregam mais valor internacionalmente?
- Como se preparar para entrevistas técnicas globais?
- Como conquistar e gerenciar clientes internacionais como freelancer?

**P: Como construir um portfólio de projetos que impressione recrutadores?**
R: Priorize 3-5 projetos completos e bem documentados (com README, deploy funcional e código limpo no GitHub) que demonstrem problemas reais resolvidos, em vez de muitos projetos rasos.

**P: Quais certificações agregam mais valor internacionalmente?**
R: Certificações de cloud (AWS Certified, Google Cloud, Azure Fundamentals), e certificações específicas de tecnologia (ex: Meta/Google para front-end) costumam ter maior reconhecimento global.

**P: Como se preparar para entrevistas técnicas globais?**
R: Praticar comunicação em inglês técnico, treinar resolução de problemas em voz alta (thinking out loud), revisar estruturas de dados/algoritmos e simular entrevistas (mock interviews).

**P: Como conquistar e gerenciar clientes internacionais como freelancer?**
R: Construir presença em plataformas como Upwork/Toptal, definir contratos claros, usar ferramentas de pagamento internacional (Payoneer, Wise) e manter comunicação assíncrona clara considerando fusos horários.

---

## Phase 14 — Carreiras em TI (Visão Geral)
*(Mapeamento Geral de Carreiras — visão superficial)*

**P: Quais são as principais trilhas de carreira em TI?**
R: Desenvolvimento (Front-end, Back-end, Full-stack, Mobile), Dados (Analista, Cientista, Engenheiro de Dados), DevOps/Cloud, Segurança da Informação (Cybersecurity), QA/Testes, e Produto/Gestão de TI.

**P: Qual caminho combina mais com meu perfil e objetivos?**
R: Depende de afinidade: quem gosta de lógica visual → Front-end; quem gosta de sistemas e arquitetura → Back-end/DevOps; quem gosta de estatística e padrões → Dados/IA; quem gosta de investigar falhas → Segurança.

**P: Preciso de diploma formal para trabalhar em TI?**
R: Não obrigatoriamente — muitas vagas (especialmente dev júnior) valorizam portfólio e experiência prática, embora diplomas e certificações ajudem em processos seletivos de grandes empresas ou países específicos.

---

## ✅ Checklist de Progresso

- [ ] Phase 0 — Fundamentos Matemáticos
- [ ] Phase 1 — Fundamentos de TI
- [ ] Phase 2 — Programação Core
- [ ] Phase 3 — Front-End Web
- [ ] Phase 4 — Back-End
- [ ] Phase 5 — Dados
- [ ] Phase 6 — Data Science e IA
- [ ] Phase 7 — Plataforma Específica
- [ ] Phase 8 — DevOps e Cloud
- [ ] Phase 9 — Segurança
- [ ] Phase 10 — Testes e Arquitetura
- [ ] Phase 11 — DevOps Avançado
- [ ] Phase 12 — Tecnologias Emergentes
- [ ] Phase 13 — Freelancing e Carreira
- [ ] Phase 14 — Carreiras em TI
