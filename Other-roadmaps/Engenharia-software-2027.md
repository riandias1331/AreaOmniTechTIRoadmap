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
- [ ] git diff
- [ ] rm, mv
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