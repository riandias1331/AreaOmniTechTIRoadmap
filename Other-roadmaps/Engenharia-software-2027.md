# Checklist Roadmap 2027 – Engenharia de Software + IA + DevOps + Redes + Cybersecurity

**Meta:** estágio ou vaga júnior em BH/remoto. Candidate-se desde janeiro, sem esperar estar "pronto".

---

## 0. Preparação (nov–dez/2026)

- [ ] Terminar Objetos, Arrays e Promises em JS (só o necessário)
- [ ] Instalar Linux (dual boot, WSL ou VM) e usar o terminal todo dia
- [ ] Revisar Git: diff, restore, revert, branches, pull request
- [ ] Criar currículo de 1 página
- [ ] Criar/atualizar LinkedIn
- [ ] Organizar GitHub (pinned repos + README)
- [ ] Começar Java em dev.java/learn

---

## 1. Internet e redes

- [x] Como a internet funciona
- [x] O que é HTTP
- [ ] Como funciona um navegador
- [ ] DNS (registros A, CNAME, MX, TXT, TTL; praticar com dig/nslookup)
- [ ] Nome de domínio
- [ ] Hospedagem
- [ ] HTTP/1.1 e HTTP/2: métodos, status codes, headers, cookies, cache
- [ ] Modelo OSI e TCP/IP
- [ ] IP, sub-redes (CIDR), NAT
- [ ] Portas, TCP vs UDP
- [ ] TLS handshake e certificados
- [ ] Ferramentas: ping, traceroute, curl, ss/netstat
- [ ] Wireshark/tcpdump: capturar uma requisição HTTPS e explicar DNS + TCP + TLS
- [ ] Laboratório no Cisco Packet Tracer

## 2. Git e GitHub

- [x] git init
- [x] git status
- [x] git add
- [x] commit
- [x] git log
- [x] git diff
- [x] rm, mv
- [ ] restore, amend
- [ ] checkout
- [ ] git clean
- [ ] revert
- [ ] .gitignore
- [ ] Branches
- [ ] Merge e resolução de conflitos
- [ ] Pull requests e code review
- [ ] GitLab e Bitbucket (conhecer a diferença)

## 3. Terminal, Linux e Sistemas Operacionais

- [ ] Comandos básicos (ls, cd, cp, mv, rm, cat, find)
- [ ] grep, awk, sed (básico)
- [ ] stdin, stdout, stderr, pipes, redirecionamento
- [ ] Permissões de arquivos (chmod, chown)
- [ ] Processos (ps, top, kill) e logs
- [ ] SSH
- [ ] Shell script básico
- [ ] cron e systemd (básico)
- [ ] Como um SO funciona
- [ ] Gerenciamento de processos e threads
- [ ] Gerenciamento de memória
- [ ] Comunicação entre processos
- [ ] Gerenciamento de I/O
- [ ] Concorrência

## 4. Lógica e algoritmos

- [x] Lógica de programação (variáveis, operadores, condicionais, repetição, funções, vetores, matriz)
- [ ] Big O
- [ ] Arrays e strings
- [ ] Listas, pilhas, filas
- [ ] Mapas e conjuntos
- [ ] Busca e ordenação
- [ ] Recursão
- [ ] 50 exercícios resolvidos (LeetCode Easy/HackerRank)

## 5. Java (linguagem principal)

- [ ] Sintaxe, variáveis, métodos
- [ ] Classes e objetos
- [ ] Encapsulamento
- [ ] Herança e polimorfismo
- [ ] Interfaces e classes abstratas
- [ ] Collections
- [ ] Generics
- [ ] Exceptions
- [ ] Enums e records
- [ ] Imutabilidade
- [ ] Lambdas e streams
- [ ] Concorrência básica
- [ ] JVM, stack/heap e garbage collection
- [ ] SOLID
- [ ] Clean code
- [ ] Maven ou Gradle
- [ ] Mini projeto de console com testes

*(JS, C# e Python: manter só como apoio. Python para scripts e IA.)*

## 6. SQL e bancos de dados

- [x] Criar/excluir banco
- [x] Tipos de dados
- [x] Criar tabela
- [x] WHERE, operadores lógicos, comparação, matemáticos
- [x] UPDATE e DELETE
- [ ] Manipulação de colunas
- [ ] INSERT e SELECT completos
- [ ] Constraints (PK, FK, UNIQUE, NOT NULL, CHECK)
- [ ] Relacionamento entre tabelas
- [ ] Modelagem (DER) e normalização
- [ ] JOINs
- [ ] GROUP BY e agregações
- [ ] Subqueries e CTEs
- [ ] Transações e ACID
- [ ] Índices e EXPLAIN
- [ ] Migrations (Flyway)
- [ ] ORMs: JPA/Hibernate
- [ ] Problema N+1
- [ ] Profiling de performance
- [ ] Docker + pgAdmin
- [ ] Redis (cache, TTL, invalidação)
- [ ] MongoDB (noções)
- [ ] Conceito de NoSQL: chave-valor, documento, grafo, colunar

## 7. APIs, Spring Boot e segurança de aplicação

- [x] Rotas e elementos da requisição (Express)
- [x] Body JSON, Nodemon, Postman/Insomnia
- [ ] REST (verbos, status codes, contratos)
- [ ] JSON e headers
- [ ] Spring Core e injeção de dependências
- [ ] Controllers, services, repositories
- [ ] DTOs
- [ ] Bean Validation
- [ ] Tratamento global de erros
- [ ] Paginação e filtros
- [ ] OpenAPI/Swagger
- [ ] Spring Data JPA
- [ ] Autenticação vs autorização
- [ ] JWT
- [ ] OAuth 2.0
- [ ] Spring Security
- [ ] CORS
- [ ] HTTPS e SSL/TLS
- [ ] Content Security Policy
- [ ] Hash de senha (bcrypt/Argon2)
- [ ] Gestão de segredos e .env.example

## 8. Testes e qualidade

- [ ] JUnit
- [ ] Mockito
- [ ] Testes unitários
- [ ] Testes de integração (Testcontainers)
- [ ] Testes funcionais/end-to-end (noção)
- [ ] Debugging
- [ ] Refatoração
- [ ] TDD (praticar em uma feature)
- [ ] Análise estática (SonarQube ou similar)

## 9. Cybersecurity

- [ ] OWASP Top 10
- [ ] OWASP API Security Top 10
- [ ] Injeção (SQLi), XSS, CSRF
- [ ] Controle de acesso quebrado
- [ ] SSRF
- [ ] Exposição de dados sensíveis
- [ ] Menor privilégio
- [ ] Validação de entrada
- [ ] PortSwigger Web Security Academy (trilhas iniciais)
- [ ] OWASP Juice Shop
- [ ] TryHackMe: Pre-Security e Web Fundamentals
- [ ] Burp Suite Community e/ou OWASP ZAP
- [ ] Dependabot e Trivy nos projetos
- [ ] Relatório de 3 a 5 vulnerabilidades explicadas e corrigidas (vai pro portfólio)

## 10. Arquitetura e design

- [ ] Coesão e acoplamento
- [ ] Arquitetura em camadas
- [ ] Monólito modular
- [ ] Twelve-Factor
- [ ] GoF: Factory, Strategy, Observer, Builder
- [ ] Documento de decisões técnicas (ADR)
- [ ] Conceito: microsserviços, SOA, serverless
- [ ] Conceito: DDD, CQRS, Event Sourcing
- [ ] Conceito: CAP, replicação, sharding
- [ ] Conceito: circuit breaker, throttling, backpressure, degradação elegante
- [ ] Mensageria: RabbitMQ (exemplo simples)
- [ ] Conceito: Kafka

## 11. DevOps e CI/CD

- [ ] Docker: imagens, containers, Dockerfile
- [ ] Volumes e redes
- [ ] Docker Compose (app + PostgreSQL)
- [ ] Dockerfile multi-stage
- [ ] Containerização vs virtualização
- [ ] Conceitos de CI/CD
- [ ] GitHub Actions: build, testes, lint
- [ ] Build e push de imagem
- [ ] Variáveis de ambiente e GitHub Secrets
- [ ] Nginx como proxy reverso
- [ ] HTTPS com Let's Encrypt
- [ ] Logs estruturados
- [ ] Health checks
- [ ] Métricas (Actuator, Prometheus, Grafana)

## 12. Cloud (AWS)

- [ ] Alerta de orçamento configurado (antes de tudo)
- [ ] IAM e permissões mínimas
- [ ] EC2
- [ ] VPC e security groups
- [ ] S3
- [ ] RDS
- [ ] CloudWatch
- [ ] Deploy de uma aplicação real
- [ ] Revisar custos e desligar recursos esquecidos
- [ ] (Opcional) AWS Cloud Practitioner

## 13. IA aplicada

- [ ] Consumir API de LLM em Spring Boot (timeout, retry, streaming)
- [ ] Prompt estruturado
- [ ] Saída em JSON com validação
- [ ] Tool calling
- [ ] Tokens, custo e latência
- [ ] Cache de respostas
- [ ] Embeddings
- [ ] Busca semântica (pgvector)
- [ ] RAG
- [ ] Avaliação com conjunto de perguntas de teste
- [ ] Proteção contra prompt injection
- [ ] Não enviar dados sensíveis ao modelo
- [ ] Python básico para experimentos e scripts

## 14. Kubernetes e sistemas distribuídos (final do ano)

- [ ] Pods
- [ ] Deployments
- [ ] Services
- [ ] ConfigMaps e Secrets
- [ ] Probes
- [ ] Rodar em kind ou minikube
- [ ] Escalabilidade e disponibilidade
- [ ] Idempotência e consistência eventual

## 15. Depois do primeiro emprego (não é prioridade em 2027)

- [ ] Go
- [ ] Rust
- [ ] Cassandra
- [ ] Neo4j
- [ ] DynamoDB
- [ ] MS SQL
- [ ] GraphQL (Apollo/Relay)
- [ ] Service Mesh
- [ ] Apache e Caddy
- [ ] LXC
- [ ] Terraform
- [ ] Kafka na prática
- [ ] Security+ ou eJPT

---

## 16. Projetos

### Projeto 1 – Barbearia (jun)
- [ ] Java + Spring Boot + PostgreSQL
- [ ] Clientes, barbeiros e serviços
- [ ] Agendamento com validação de conflito de horário
- [ ] JWT e papéis (cliente, barbeiro, admin)
- [ ] DTOs, validação, tratamento de erros, OpenAPI
- [ ] Testes unitários e de integração
- [ ] Docker Compose
- [ ] Deploy público
- [ ] README completo + demo

### Projeto 2 – Sistema financeiro (jul–ago)
- [ ] Receitas, despesas e categorias
- [ ] Relatórios com filtros e paginação
- [ ] Transações e índices
- [ ] Redis para cache
- [ ] Testes automatizados
- [ ] GitHub Actions
- [ ] Logs e métricas
- [ ] Deploy na AWS
- [ ] ADRs (decisões técnicas)

### Projeto 3 – Assistente de IA (out)
- [ ] Spring Boot + LLM por API
- [ ] RAG com pgvector
- [ ] Limites de custo, tokens e latência
- [ ] Tratamento de falhas
- [ ] Avaliação das respostas
- [ ] Defesa contra prompt injection
- [ ] Docker
- [ ] Deploy público
- [ ] README com limitações e exemplos
- [ ] (Extensão) rodar em Kubernetes local

### Padrão de todo repositório
- [ ] README: problema, funcionalidades, como rodar, arquitetura, decisões, limitações
- [ ] .env.example sem segredos reais
- [ ] Nenhuma senha, token ou chave publicada
- [ ] Testes executáveis por outra pessoa
- [ ] Commits compreensíveis
- [ ] Prints ou vídeo curto

---

## 17. Cronograma mensal

- [ ] **Jan:** Java base, Linux, redes + mapear 30 empresas
- [ ] **Fev:** Java intermediário, algoritmos, JUnit + começar candidaturas
- [ ] **Mar:** SQL e PostgreSQL + modelagem da barbearia
- [ ] **Abr:** Spring Boot e REST + API CRUD
- [ ] **Mai:** JPA, testes, Spring Security, OWASP
- [ ] **Jun:** Projeto 1 publicado + intensificar candidaturas
- [ ] **Jul:** GitHub Actions + início do Projeto 2 + Redis
- [ ] **Ago:** AWS, Nginx, observabilidade + Projeto 2 no ar
- [ ] **Set:** Arquitetura, SOLID, cybersecurity, Wireshark
- [ ] **Out:** Projeto 3 (IA)
- [ ] **Nov:** Kubernetes e conceitos distribuídos
- [ ] **Dez:** entrevistas simuladas, revisão geral, planejar 2028

---

## 18. Candidaturas e carreira

- [ ] Mapear 30 empresas em BH e remotas (Inter, Hotmart, Sympla, Blip, Méliuz, Rock Content, Vindi, CI&T, Stefanini, Accenture, Thoughtworks, DTI, TOTVS, Zup, Localiza&Co, Cemig, Prodemge, Sicoob, etc.)
- [ ] Confirmar vagas abertas em cada site/LinkedIn/Gupy
- [ ] Ativar alertas no LinkedIn ("estágio desenvolvedor", "backend júnior", "Java júnior")
- [ ] Cadastrar em CIEE e IEL-MG
- [ ] Criar planilha de candidaturas (empresa, vaga, link, data, etapa, retorno, aprendizado)
- [ ] Fev–mai: 5 a 10 candidaturas por semana
- [ ] Jun em diante: 10 a 15 por semana
- [ ] 3 mensagens por mês a pessoas de empresas
- [ ] Participar de comunidades e eventos de BH
- [ ] Adaptar currículo a cada vaga (sem inventar experiência)
- [ ] Treinar explicar um projeto em 2 minutos
- [ ] Entrevistas simuladas (técnica e comportamental)
- [ ] Registrar perguntas que errou e estudar

## 19. Rotina semanal (12 a 15 h)

- [ ] 4 h: Java / Spring Boot
- [ ] 3 h: projeto de portfólio
- [ ] 1,5 h: SQL e algoritmos
- [ ] 1,5 h: Linux, redes, DevOps ou segurança (alternar)
- [ ] 1 h: inglês técnico
- [ ] 1,5 h: candidaturas, networking e entrevistas

## 20. Prontidão para vagas

- [ ] Programo em Java sem copiar tutorial
- [ ] Explico OOP, Collections e exceptions com exemplos próprios
- [ ] Escrevo JOINs e modelo um banco no PostgreSQL
- [ ] Construí API Spring Boot com validação, erros tratados e autenticação
- [ ] Escrevi testes unitários e de integração
- [ ] Uso Git com branches, PRs e resolvo conflitos
- [ ] Rodo a aplicação com Docker e tenho CI básico
- [ ] Publiquei pelo menos um projeto com demo e README
- [ ] Explico DNS, TCP/IP, HTTP/HTTPS e TLS
- [ ] Conheço o OWASP Top 10 e apliquei defesas
- [ ] Currículo, GitHub e LinkedIn atualizados
- [ ] Estou me candidatando toda semana

> Não precisa marcar tudo para se candidatar. Use a lista para achar lacunas e decidir o próximo estudo.





## Roadmap 2027
Roadmap: Software Engineer 2027–2028 (Estágio ao Sênior)

Stack de Domínio: Engenharia de Software + IA & Agentes + Docker/Containers + Cloud + Cybersecurity + Arquitetura de Software.
Período: 2027 – 2028.

Como usar este Roadmap

Cada nível de senioridade está dividido em 6 pilares integrados:

Fundamentos de Engenharia

IA & Agentes

Docker & Containers

Cloud & Infraestrutura

Cybersecurity

Arquitetura de Software

1. Nível: Estágio (A Base Sólida)

Foco: Entender como software, redes, containers e a nuvem funcionam na prática, desenvolvendo senso crítico ao usar IA.

Fundamentos de Engenharia

[ ] Lógica e Linguagem: Escolher uma linguagem principal (Python, TypeScript, Go, Java ou C#) e dominar sintaxe, funções, coleções e POO/Funcional básico.

[ ] Estruturas de Dados e Algoritmos: Arrays, listas, mapas (hash tables), pilhas, filas e noção de complexidade ($O(n)$).

[ ] Git & GitHub: Commits semânticos, branches, Pull Requests e resolução de conflitos.

[ ] Web & Banco de Dados: HTTP/HTTPS (métodos, status codes), JSON, REST APIs simples e SQL básico (SELECT, INSERT, UPDATE, DELETE, JOINs).

[ ] Linux & Terminal: Navegação, permissões (chmod/chown), processos, variáveis de ambiente e SSH básico.

IA & Agentes

[ ] IA como Tutora: Usar LLMs para explicar erros e conceitos — sempre revisando e entendendo o código.

[ ] Prompt Engineering Prático: Fornecer contexto claro, exemplos (few-shot) e restrições para obter código confiável.

[ ] IDEs Assistidas por IA: Uso consciente de Cursor, Copilot ou Windsurf, identificando alucinações e dependências falsas.

Docker & Containers

[ ] Conceitos Básicos: Entender a diferença entre Imagem, Container e Máquina Virtual (VM).

[ ] CLI do Docker: docker run, ps, stop, rm, logs, exec e pull.

[ ] Consumo Local: Subir um banco de dados (ex.: PostgreSQL ou Redis) em container para desenvolvimento local.

Cloud & Infraestrutura

[ ] Fundamentos de Nuvem: Conceitos de IaaS, PaaS e SaaS; regiões e zonas de disponibilidade (AZs).

[ ] Conta & Free Tier: Criar conta na AWS, GCP ou Azure e configurar alertas de faturamento (Billing Alerts) desde o primeiro dia.

[ ] Serviços Básicos: Hospedar um site estático ou API simples (ex.: S3, Cloud Storage, Render, Fly.io ou Vercel).

Cybersecurity

[ ] Higiene Básica: Nunca commitar senhas, tokens ou chaves de API no Git (usar .env e .gitignore).

[ ] Redes & Criptografia Básica: Entender a diferença entre HTTP vs. HTTPS (TLS/SSL) e o que é um ataque de Phishing e Engenharia Social.

[ ] Autenticação vs. Autorização: Saber a diferença entre provar quem você é (AuthN) e o que você pode fazer (AuthZ).

Arquitetura de Software

[ ] Separação de Responsabilidades: Entender o básico de arquitetura em camadas (ex.: Controller → Service → Repository) ou MVC.

[ ] Monólito Simples: Organizar pastas e módulos de forma legível em um único repositório.

2. Nível: Júnior (Autonomia e Qualidade em Entrega)

Foco: Escrever código testável, empacotar aplicações corretamente com Docker, entender pipelines e aplicar segurança básica no código.

Fundamentos de Engenharia

[ ] Testes Automatizados: Testes unitários e de integração, uso de mocks/stubs.

[ ] Qualidade: Clean Code, princípios SOLID, tratamento estruturado de erros e logging básico.

[ ] CI/CD: Criar pipelines (ex.: GitHub Actions) para rodar linter, build e testes automaticamente.

[ ] Banco de Dados Intermediário: Índices, transações, migrations e noção de NoSQL/Cache (Redis).

IA & Agentes

[ ] Integração com APIs de LLMs: Consumir SDKs, gerenciar tokens, latência e structured outputs (JSON Schema).

[ ] Contexto de Repositório: Criar e manter arquivos de instruções para agentes de código (ex.: .cursorrules, AGENTS.md, CLAUDE.md).

[ ] Privacidade em IA: Nunca enviar dados sensíveis de clientes (PII) para APIs de IA sem anonimização/política aprovada.

Docker & Containers

[ ] Dockerfile Eficiente: Criar Dockerfile do zero usando multi-stage builds e imagens leves (Alpine / Slim / Distroless).

[ ] Docker Compose: Orquestrar múltiplos serviços localmente (API + Banco + Redis + Worker) com redes e volumes persistentes.

[ ] Boas Práticas: Usar .dockerignore, não rodar containers como root e configurar healthchecks.

Cloud & Infraestrutura

[ ] Computação: Subir aplicações em serviços gerenciados de containers ou VMs (EC2, ECS/Fargate, Cloud Run, App Service).

[ ] Armazenamento e Banco Gerenciado: Usar Object Storage (S3) e bancos gerenciados (RDS / Cloud SQL).

[ ] IAM Básico: Entender Usuários, Grupos, Roles e Políticas básicas (evitar usar a conta root).

Cybersecurity

[ ] OWASP Top 10 (Base): Entender e prevenir SQL Injection, XSS (Cross-Site Scripting) e CSRF.

[ ] Gestão de Segredos e Senhas: Usar hash seguro (bcrypt/Argon2), JWT com expiração curta e Secret Managers.

[ ] Supply Chain Básica: Rodar scanners de dependências (npm audit, pip-audit, Dependabot) para corrigir CVEs conhecidas.

Arquitetura de Software

[ ] Padrões de Projeto (Design Patterns): Factory, Strategy, Adapter, Observer e Repository aplicados onde fazem sentido.

[ ] Contratos de API: Documentação com OpenAPI/Swagger, versionamento de APIs e paginação.

3. Nível: Pleno (Produção, Escala, Agentes e Segurança)

Foco: Operar sistemas distribuídos em nuvem, construir Agentes de IA em produção com segurança e dominar redes e observabilidade.

Fundamentos de Engenharia

[ ] Comunicação Assíncrona: Filas e mensageria (RabbitMQ, Kafka, SQS), idempotência, DLQ (Dead Letter Queue) e retry com exponential backoff.

[ ] Observabilidade Completa: Logs estruturados, Métricas (SLIs/SLOs), Tracing distribuído (OpenTelemetry) e alertas acionáveis.

[ ] Quality Gates: Garantir testes, cobertura e segurança no CI/CD sem deixar o pipeline lento.

IA & Agentes

[ ] RAG em Produção: Embeddings, bancos vetoriais, chunking, busca híbrida e reranking.

[ ] Agentes e Tool Calling: Construir agentes com harness de execução e permissões limitadas (menor privilégio).

[ ] EVALs (Avaliações de IA): Criar suítes automatizadas (determinísticas e LLM-as-a-judge) para medir qualidade, latência, custo e regressões.

[ ] Segurança em IA: Executar código gerado por agentes em sandboxes isoladas e mitigar Prompt Injection.

Docker & Containers

[ ] Internals de Containers: Entender Namespaces, Cgroups e camadas (Union File System).

[ ] Kubernetes (K8s): Pods, Deployments, Services, Ingress, ConfigMaps, Secrets, HPA (autoscaling) e liveness/readiness probes.

[ ] Otimização e Segurança de Imagens: Escanear imagens com Trivy ou Grype no CI e assinar imagens.

Cloud & Infraestrutura

[ ] Redes na Nuvem: VPC, Subnets (públicas e privadas), NAT Gateway, Route Tables, Security Groups/Firewalls, DNS e Load Balancers.

[ ] Infraestrutura como Código (IaC): Provisionar ambientes reprodutíveis com Terraform / OpenTofu.

[ ] IAM Avançado: Aplicar o princípio do menor privilégio (Least Privilege), IAM Roles for Service Accounts (IRSA) e credenciais temporárias.

Cybersecurity

[ ] AppSec no Pipeline (DevSecOps): Integrar SAST (análise estática), DAST e Secret Scanning automaticamente no CI/CD.

[ ] Zero Trust & RBAC: Controle de acesso baseado em funções/atributos (RBAC/ABAC), mTLS entre serviços e rate limiting.

[ ] Segurança de APIs: Prevenir BOLA/IDOR (falhas de autorização a nível de objeto) e Mass Assignment.

Arquitetura de Software

[ ] Estilos Arquiteturais: Clean Architecture, Arquitetura Hexagonal (Ports & Adapters), Modular Monolith vs. Microsserviços.

[ ] Resiliência: Circuit Breaker, Bulkhead, Timeouts e estratégias de cache distribuído (Cache-Aside, Write-Through).

[ ] Event-Driven Architecture: Eventos de domínio, Outbox Pattern e consistência eventual.

4. Nível: Sênior (Estratégia, Resiliência, Governança e Negócio)

Foco: Tomar decisões arquiteturais de alto impacto, liderar migrações complexas, otimizar custos e definir a governança de IA e Segurança.

Fundamentos & Liderança

[ ] Liderança Técnica: Escrever RFCs/ADRs (Architecture Decision Records), mentorar times e traduzir risco técnico para linguagem de negócio.

[ ] Conhecimento de Domínio: Dominar as regras do setor (Fintech, Seguros, Saúde, etc.) para guiar decisões técnicas e especificações precisas para IA.

IA & Agentes

[ ] Governança de Agentes: Definir políticas corporativas de segurança, auditoria e limites de autonomia para agentes de IA em produção.

[ ] Arquitetura Multi-Agente & Roteamento: Orquestrar múltiplos agentes com fallbacks determinísticos e model routing (modelos menores para tarefas simples).

[ ] ROI e FinOps de IA: Medir o retorno real sobre o custo de inferência, tokens e infraestrutura de GPU/APIs.

Docker & Containers

[ ] Operação Avançada de K8s: Helm/Kustomize, Network Policies, Pod Security Standards, upgrades de cluster sem downtime e troubleshooting em produção.

[ ] Sandboxing Forte: Conhecer tecnologias de isolamento reforçado (gVisor, Kata Containers, Firecracker microVMs) — essenciais para rodar código não confiável ou gerado por IA.

Cloud & Infraestrutura

[ ] Arquitetura Multi-Região e DR: Disaster Recovery, RPO/RTO, estratégias Active-Active vs. Active-Passive e Chaos Engineering.

[ ] FinOps em Nuvem: Otimização contínua de custos de computação, rede (egress), armazenamento e observabilidade.

Cybersecurity

[ ] Threat Modeling: Conduzir modelagem de ameaças (ex.: STRIDE) antes de construir novos sistemas ou fluxos de IA.

[ ] Compliance e Auditoria: Adequar a arquitetura à LGPD, SOC 2 ou ISO 27001, com trilhas de auditoria imutáveis.

[ ] Resposta a Incidentes: Definir playbooks de contenção, rotação emergencial de chaves e post-mortems sem culpa (blameless).

Arquitetura de Software

[ ] System Design em Larga Escala: Analisar trade-offs complexos (Teorema CAP, latência vs. consistência, particionamento/sharding).

[ ] Migrações Sem Downtime: Conduzir modernizações de sistemas legados usando Strangler Fig Pattern, Dual Writes e Feature Flags.

[ ] Design para Evolução: Reduzir acoplamento organizacional e técnico (Lei de Conway, Domain-Driven Design estratégico).

Resumo de Evolução (2027–2028)

Nível

IA

Docker / Containers

Cloud

Cybersecurity

Arquitetura

Estágio

Tutora & Prompts

Conceito & CLI

IaaS/PaaS & Billing

.env, HTTPS, AuthN/Z

Camadas & Monólito

Júnior

APIs LLM & Regras

Dockerfile & Compose

Compute, S3, IAM básico

OWASP Top 10, CVEs

Design Patterns & OpenAPI

Pleno

RAG, Agentes, EVALs

Kubernetes & Trivy

VPC, Terraform, IRSA

DevSecOps, RBAC, BOLA

Hexagonal, Eventos, Resiliência

Sênior

Governança & FinOps

MicroVMs & NetPolicy

Multi-Região, DR, FinOps

Threat Modeling & LGPD

System Design, Migrações, DDD