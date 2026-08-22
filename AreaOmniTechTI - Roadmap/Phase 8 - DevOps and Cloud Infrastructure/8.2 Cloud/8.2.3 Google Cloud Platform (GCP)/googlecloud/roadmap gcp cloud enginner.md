🟢 Fase 1 — Fundamentos (Beginner)

Objetivo: conseguir vaga de suporte cloud / estagiário / N1.

1. Fundamentos de Computação e TI

Aprenda:

O que é CPU, RAM, I/O, storage

O que é virtualização

Tipos de servidores

2. Linux (obrigatório)

Aprender:

Comandos básicos: ls, cd, mkdir, grep, chmod, chown, tar, journald, systemctl

Permissões

SSH

Gerenciamento de processos

Instalação de pacotes (apt/yum)

Prático:
→ suba uma VM no GCP e brinque.

3. Redes (Networking Básico)

TCP/IP

DNS

VPC (conceito geral)

Firewall

Subnet, gateway, CIDR

NAT

Prático:
→ crie sua própria VPC no GCP.

🟡 Fase 2 — Fundamentos de Cloud (Beginner → Intermediate)

Objetivo: montar infraestrutura básica, entender o ecossistema GCP.

4. Conceitos Essenciais de Cloud

IaaS, PaaS, SaaS

Regiões vs zonas

Alta disponibilidade

SLA

Escalabilidade

5. GCP Core Services (Obrigatórios)

Esses 5 são o coração da certificação Cloud Engineer:

1) Compute Engine

VMs

Auto-scaling

Instance groups

2) Cloud Storage

Buckets

Classes de armazenamento

Versionamento

3) VPC Networking

Routes

Firewall rules

Subnets

Shared VPC

4) IAM

Service accounts

Roles

Policies

Least privilege

5) Cloud Monitoring / Logging

Logs Explorer

Dashboards

Métricas

Prático:
→ Suba uma VM, conecte via SSH, coloque NGINX, exponha porta.

🟠 Fase 3 — Intermediário (onde empresas começam a te contratar)

Objetivo: montar ambientes reais para pequenas empresas.

6. Serverless

Cloud Run

Cloud Functions

Event-driven architecture

Prático:
→ deploy de API em Cloud Run.

7. Banco de Dados

Cloud SQL (MySQL/Postgres)

Firestore

BigQuery (ao menos o básico)

Prático:
→ criar DB no Cloud SQL e conectar na VM/API.

8. Load Balancers

Global HTTP(S)

Internal

Managed instance groups

Prático:
→ criar balanceador + auto scaling.

9. Segurança

IAM avançado

Políticas de organização

VPC Service Controls

Secrets Manager

KMS

🔴 Fase 4 — Avançado (Engenheiro Cloud completo)

Objetivo: criar arquiteturas grandes, entrevistas sênior, 10k+ BR / 120k+ USD ano no exterior.

10. Infrastructure as Code

Terraform (obrigatório)

Templates reutilizáveis

Módulos

State management

Prático:
→ Provisionar toda sua infra GCP via Terraform.

11. CI/CD

Cloud Build

GitHub Actions

Deploy automatizado para Cloud Run / GKE / Compute Engine

12. Contêineres

Docker avançado

Container otimization

Multi-stage builds

13. Kubernetes no GCP (GKE)

Cluster setup

Deployments, services, ingress

Auto-scaling (HPA/VPA)

RBAC

Service mesh (Istio)

Prático:
→ Deploy de microserviço no GKE.

14. Observabilidade

Cloud Trace

Cloud Profiler

Cloud Error Reporting

Distributed tracing

🔥 Fase 5 — Master (nível especialista)

Objetivo: nível arquiteto.

15. Arquiteturas Avançadas

Multi-region

Disaster recovery

Zero-trust security

Private service connect

Hybrid cloud (GCP + on-premise)

16. Custos (FinOps)

Billing

Cotas

Orçamentos

Recomendações de economia

Preemptible VMs

Regras de otimização real

🧩 Projetos obrigatórios para entrar no mercado

Você deve ter pelo menos esses 7 projetos:

VM + NGINX + Domain + HTTPS (Let's Encrypt)

API em Cloud Run + banco Cloud SQL

Website estático no Cloud Storage + CDN

Infra completa em Terraform

Load Balancer + Instance Group auto-scaling

Pipeline CI/CD no Cloud Build

App em Kubernetes (GKE)