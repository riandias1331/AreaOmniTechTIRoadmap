# Roadmap: Software Engineer 2027–2028 (Estágio ao Sênior)

> **Stack de Domínio:** Engenharia de Software + IA & Agentes + Docker/Containers + Cloud + Cybersecurity + Arquitetura de Software.
> **Período:** 2027 – 2028.

---

## Como usar este Roadmap

Cada nível de senioridade está dividido em **6 pilares integrados**:
1. **Fundamentos de Engenharia**
2. **IA & Agentes**
3. **Docker & Containers**
4. **Cloud & Infraestrutura**
5. **Cybersecurity**
6. **Arquitetura de Software**

---

## 1. Nível: Estágio (A Base Sólida)

*Foco: Entender como software, redes, containers e a nuvem funcionam na prática, desenvolvendo senso crítico ao usar IA.*

### Fundamentos de Engenharia
* \[ \] **Lógica e Linguagem:** Escolher uma linguagem principal (Python, TypeScript, Go, Java ou C#) e dominar sintaxe, funções, coleções e POO/Funcional básico.
* \[ \] **Estruturas de Dados e Algoritmos:** Arrays, listas, mapas (hash tables), pilhas, filas e noção de complexidade ($O(n)$).
* \[ \] **Git & GitHub:** Commits semânticos, branches, Pull Requests e resolução de conflitos.
* \[ \] **Web & Banco de Dados:** HTTP/HTTPS (métodos, status codes), JSON, REST APIs simples e SQL básico (`SELECT`, `INSERT`, `UPDATE`, `DELETE`, `JOINs`).
* \[ \] **Linux & Terminal:** Navegação, permissões (`chmod`/`chown`), processos, variáveis de ambiente e SSH básico.

### IA & Agentes
* \[ \] **IA como Tutora:** Usar LLMs para explicar erros e conceitos — **sempre revisando e entendendo o código**.
* \[ \] **Prompt Engineering Prático:** Fornecer contexto claro, exemplos (*few-shot*) e restrições para obter código confiável.
* \[ \] **IDEs Assistidas por IA:** Uso consciente de Cursor, Copilot ou Windsurf, identificando alucinações e dependências falsas.

### Docker & Containers
* \[ \] **Conceitos Básicos:** Entender a diferença entre **Imagem**, **Container** e **Máquina Virtual (VM)**.
* \[ \] **CLI do Docker:** `docker run`, `ps`, `stop`, `rm`, `logs`, `exec` e `pull`.
* \[ \] **Consumo Local:** Subir um banco de dados (ex.: PostgreSQL ou Redis) em container para desenvolvimento local.

### Cloud & Infraestrutura
* \[ \] **Fundamentos de Nuvem:** Conceitos de IaaS, PaaS e SaaS; regiões e zonas de disponibilidade (AZs).
* \[ \] **Conta & Free Tier:** Criar conta na AWS, GCP ou Azure e configurar alertas de faturamento (*Billing Alerts*) desde o primeiro dia.
* \[ \] **Serviços Básicos:** Hospedar um site estático ou API simples (ex.: S3, Cloud Storage, Render, Fly.io ou Vercel).

### Cybersecurity
* \[ \] **Higiene Básica:** Nunca commitar senhas, tokens ou chaves de API no Git (usar `.env` e `.gitignore`).
* \[ \] **Redes & Criptografia Básica:** Entender a diferença entre HTTP vs. HTTPS (TLS/SSL) e o que é um ataque de *Phishing* e *Engenharia Social*.
* \[ \] **Autenticação vs. Autorização:** Saber a diferença entre provar *quem você é* (AuthN) e *o que você pode fazer* (AuthZ).

### Arquitetura de Software
* \[ \] **Separação de Responsabilidades:** Entender o básico de arquitetura em camadas (ex.: Controller → Service → Repository) ou MVC.
* \[ \] **Monólito Simples:** Organizar pastas e módulos de forma legível em um único repositório.

---

## 2. Nível: Júnior (Autonomia e Qualidade em Entrega)

*Foco: Escrever código testável, empacotar aplicações corretamente com Docker, entender pipelines e aplicar segurança básica no código.*

### Fundamentos de Engenharia
* \[ \] **Testes Automatizados:** Testes unitários e de integração, uso de mocks/stubs.
* \[ \] **Qualidade:** Clean Code, princípios SOLID, tratamento estruturado de erros e logging básico.
* \[ \] **CI/CD:** Criar pipelines (ex.: GitHub Actions) para rodar linter, build e testes automaticamente.
* \[ \] **Banco de Dados Intermediário:** Índices, transações, migrations e noção de NoSQL/Cache (Redis).

### IA & Agentes
* \[ \] **Integração com APIs de LLMs:** Consumir SDKs, gerenciar tokens, latência e *structured outputs* (JSON Schema).
* \[ \] **Contexto de Repositório:** Criar e manter arquivos de instruções para agentes de código (ex.: `.cursorrules`, `AGENTS.md`, `CLAUDE.md`).
* \[ \] **Privacidade em IA:** Nunca enviar dados sensíveis de clientes (PII) para APIs de IA sem anonimização/política aprovada.

### Docker & Containers
* \[ \] **Dockerfile Eficiente:** Criar `Dockerfile` do zero usando *multi-stage builds* e imagens leves (Alpine / Slim / Distroless).
* \[ \] **Docker Compose:** Orquestrar múltiplos serviços localmente (API + Banco + Redis + Worker) com redes e volumes persistentes.
* \[ \] **Boas Práticas:** Usar `.dockerignore`, não rodar containers como `root` e configurar *healthchecks*.

### Cloud & Infraestrutura
* \[ \] **Computação:** Subir aplicações em serviços gerenciados de containers ou VMs (EC2, ECS/Fargate, Cloud Run, App Service).
* \[ \] **Armazenamento e Banco Gerenciado:** Usar Object Storage (S3) e bancos gerenciados (RDS / Cloud SQL).
* \[ \] **IAM Básico:** Entender Usuários, Grupos, *Roles* e Políticas básicas (evitar usar a conta *root*).

### Cybersecurity
* \[ \] **OWASP Top 10 (Base):** Entender e prevenir *SQL Injection*, *XSS* (Cross-Site Scripting) e *CSRF*.
* \[ \] **Gestão de Segredos e Senhas:** Usar hash seguro (bcrypt/Argon2), JWT com expiração curta e *Secret Managers*.
* \[ \] **Supply Chain Básica:** Rodar scanners de dependências (`npm audit`, `pip-audit`, Dependabot) para corrigir CVEs conhecidas.

### Arquitetura de Software
* \[ \] **Padrões de Projeto (Design Patterns):** Factory, Strategy, Adapter, Observer e Repository aplicados onde fazem sentido.
* \[ \] **Contratos de API:** Documentação com OpenAPI/Swagger, versionamento de APIs e paginação.

---

## 3. Nível: Pleno (Produção, Escala, Agentes e Segurança)

*Foco: Operar sistemas distribuídos em nuvem, construir Agentes de IA em produção com segurança e dominar redes e observabilidade.*

### Fundamentos de Engenharia
* \[ \] **Comunicação Assíncrona:** Filas e mensageria (RabbitMQ, Kafka, SQS), idempotência, DLQ (*Dead Letter Queue*) e retry com *exponential backoff*.
* \[ \] **Observabilidade Completa:** Logs estruturados, Métricas (SLIs/SLOs), **Tracing distribuído** (OpenTelemetry) e alertas acionáveis.
* \[ \] **Quality Gates:** Garantir testes, cobertura e segurança no CI/CD **sem deixar o pipeline lento**.

### IA & Agentes
* \[ \] **RAG em Produção:** Embeddings, bancos vetoriais, *chunking*, busca híbrida e reranking.
* \[ \] **Agentes e Tool Calling:** Construir agentes com *harness* de execução e permissões limitadas (menor privilégio).
* \[ \] **EVALs (Avaliações de IA):** Criar suítes automatizadas (determinísticas e *LLM-as-a-judge*) para medir qualidade, latência, custo e regressões.
* \[ \] **Segurança em IA:** Executar código gerado por agentes em **sandboxes** isoladas e mitigar *Prompt Injection*.

### Docker & Containers
* \[ \] **Internals de Containers:** Entender *Namespaces*, *Cgroups* e camadas (*Union File System*).
* \[ \] **Kubernetes (K8s):** Pods, Deployments, Services, Ingress, ConfigMaps, Secrets, HPA (autoscaling) e *liveness/readiness probes*.
* \[ \] **Otimização e Segurança de Imagens:** Escanear imagens com **Trivy** ou **Grype** no CI e assinar imagens.

### Cloud & Infraestrutura
* \[ \] **Redes na Nuvem:** VPC, Subnets (públicas e privadas), NAT Gateway, Route Tables, Security Groups/Firewalls, DNS e Load Balancers.
* \[ \] **Infraestrutura como Código (IaC):** Provisionar ambientes reprodutíveis com **Terraform** / OpenTofu.
* \[ \] **IAM Avançado:** Aplicar o princípio do menor privilégio (*Least Privilege*), IAM Roles for Service Accounts (IRSA) e credenciais temporárias.

### Cybersecurity
* \[ \] **AppSec no Pipeline (DevSecOps):** Integrar SAST (análise estática), DAST e *Secret Scanning* automaticamente no CI/CD.
* \[ \] **Zero Trust & RBAC:** Controle de acesso baseado em funções/atributos (RBAC/ABAC), mTLS entre serviços e *rate limiting*.
* \[ \] **Segurança de APIs:** Prevenir *BOLA/IDOR* (falhas de autorização a nível de objeto) e *Mass Assignment*.

### Arquitetura de Software
* \[ \] **Estilos Arquiteturais:** Clean Architecture, Arquitetura Hexagonal (Ports & Adapters), *Modular Monolith* vs. Microsserviços.
* \[ \] **Resiliência:** Circuit Breaker, Bulkhead, Timeouts e estratégias de cache distribuído (Cache-Aside, Write-Through).
* \[ \] **Event-Driven Architecture:** Eventos de domínio, *Outbox Pattern* e consistência eventual.

---

## 4. Nível: Sênior (Estratégia, Resiliência, Governança e Negócio)

*Foco: Tomar decisões arquiteturais de alto impacto, liderar migrações complexas, otimizar custos e definir a governança de IA e Segurança.*

### Fundamentos & Liderança
* \[ \] **Liderança Técnica:** Escrever RFCs/ADRs (*Architecture Decision Records*), mentorar times e traduzir risco técnico para linguagem de negócio.
* \[ \] **Conhecimento de Domínio:** Dominar as regras do setor (Fintech, Seguros, Saúde, etc.) para guiar decisões técnicas e especificações precisas para IA.

### IA & Agentes
* \[ \] **Governança de Agentes:** Definir políticas corporativas de segurança, auditoria e limites de autonomia para agentes de IA em produção.
* \[ \] **Arquitetura Multi-Agente & Roteamento:** Orquestrar múltiplos agentes com *fallbacks* determinísticos e *model routing* (modelos menores para tarefas simples).
* \[ \] **ROI e FinOps de IA:** Medir o retorno real sobre o custo de inferência, tokens e infraestrutura de GPU/APIs.

### Docker & Containers
* \[ \] **Operação Avançada de K8s:** Helm/Kustomize, *Network Policies*, *Pod Security Standards*, upgrades de cluster sem downtime e troubleshooting em produção.
* \[ \] **Sandboxing Forte:** Conhecer tecnologias de isolamento reforçado (gVisor, Kata Containers, Firecracker microVMs) — essenciais para rodar código não confiável ou gerado por IA.

### Cloud & Infraestrutura
* \[ \] **Arquitetura Multi-Região e DR:** *Disaster Recovery*, RPO/RTO, estratégias Active-Active vs. Active-Passive e *Chaos Engineering*.
* \[ \] **FinOps em Nuvem:** Otimização contínua de custos de computação, rede (egress), armazenamento e observabilidade.

### Cybersecurity
* \[ \] **Threat Modeling:** Conduzir modelagem de ameaças (ex.: STRIDE) antes de construir novos sistemas ou fluxos de IA.
* \[ \] **Compliance e Auditoria:** Adequar a arquitetura à LGPD, SOC 2 ou ISO 27001, com trilhas de auditoria imutáveis.
* \[ \] **Resposta a Incidentes:** Definir playbooks de contenção, rotação emergencial de chaves e *post-mortems* sem culpa (*blameless*).

### Arquitetura de Software
* \[ \] **System Design em Larga Escala:** Analisar *trade-offs* complexos (Teorema CAP, latência vs. consistência, particionamento/sharding).
* \[ \] **Migrações Sem Downtime:** Conduzir modernizações de sistemas legados usando *Strangler Fig Pattern*, *Dual Writes* e *Feature Flags*.
* \[ \] **Design para Evolução:** Reduzir acoplamento organizacional e técnico (Lei de Conway, *Domain-Driven Design* estratégico).

---

## Resumo de Evolução (2027–2028)

| Nível | IA | Docker / Containers | Cloud | Cybersecurity | Arquitetura |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Estágio** | Tutora & Prompts | Conceito & CLI | IaaS/PaaS & Billing | `.env`, HTTPS, AuthN/Z | Camadas & Monólito |
| **Júnior** | APIs LLM & Regras | Dockerfile & Compose | Compute, S3, IAM básico | OWASP Top 10, CVEs | Design Patterns & OpenAPI |
| **Pleno** | RAG, Agentes, EVALs | Kubernetes & Trivy | VPC, Terraform, IRSA | DevSecOps, RBAC, BOLA | Hexagonal, Eventos, Resiliência |
| **Sênior** | Governança & FinOps | MicroVMs & NetPolicy | Multi-Região, DR, FinOps | Threat Modeling & LGPD | System Design, Migrações, DDD |