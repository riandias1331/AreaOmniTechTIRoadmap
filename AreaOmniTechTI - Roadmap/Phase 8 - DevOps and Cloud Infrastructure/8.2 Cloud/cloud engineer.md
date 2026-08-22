# Engenheiro de Nuvem (Cloud Engineer)

Engenheiro de nuvem é um dos caminhos mais valorizados da engenharia de software — combina infraestrutura, DevOps, redes, segurança e desenvolvimento.  
Abaixo vai um guia completo passo a passo, dividido por níveis de aprendizado com explicações claras e foco prático (ideal para roadmap no Obsidian ou Notion).

---

## 🌩️ O que faz um Engenheiro de Nuvem

Um engenheiro de nuvem projeta, implementa e mantém sistemas em plataformas como **Google Cloud, AWS ou Azure**. Ele cuida de:

- [ ] Deploys automatizados (CI/CD)
- [ ] Infraestrutura escalável e segura
- [ ] Monitoramento, backup e performance
- [ ] Custos de recursos na nuvem
- [ ] Integração entre apps, bancos de dados e redes

---

## 🧭 Roadmap para se tornar Engenheiro de Nuvem

### 1. Fundamentos de Computação e Internet

Aprenda antes de tocar na nuvem:

- [ ] Como funciona a internet (DNS, HTTP, IP)
- [ ] Servidores, clientes e redes
- [ ] Sistemas Operacionais (Linux é essencial)
- [ ] Terminal e comandos Shell (`ls`, `cd`, `mkdir`, `chmod`, `sudo`)
- [ ] Conceito de virtualização e containers (Docker)

**Projetos práticos:**

- [ ] Criar um servidor web local com Node.js ou Python
- [ ] Subir um container Docker e acessar via localhost

---

### 2. Fundamentos de Cloud Computing

Aprenda os conceitos base:

- [ ] IaaS, PaaS, SaaS
- [ ] Escalabilidade e alta disponibilidade
- [ ] Regiões e zonas
- [ ] Billing (custos e precificação)
- [ ] Segurança e identidade (IAM)

**Prática:**

- [ ] Criar conta gratuita na **Google Cloud**, **AWS Free Tier** ou **Azure Student** e explorar o console

---

### 3. Serviços Principais da Nuvem

#### Compute
- [ ] VM (Compute Engine / EC2)
- [ ] Kubernetes (GKE / EKS)
- [ ] App Engine / Lambda (serverless)

#### Storage
- [ ] Cloud Storage / S3
- [ ] Cloud SQL / RDS
- [ ] NoSQL (Firestore / DynamoDB)

#### Networking
- [ ] VPCs, subnets, firewalls, load balancers
- [ ] Cloud DNS, IP estático, VPNs

**Projeto real:**

- [ ] Deploy de uma API Node.js em uma VM e depois via Docker no Cloud Run

---

### 4. Infraestrutura como Código (IaC)

Automatize deploys e infra com:

- [ ] Terraform
- [ ] Cloud Deployment Manager (GCP)
- [ ] AWS CloudFormation

**Projeto:**

- [ ] Criar infraestrutura de rede e banco usando Terraform + deploy automático da API

---

### 5. CI/CD e DevOps

Domine pipelines de automação:

- [ ] Git e GitHub Actions
- [ ] Jenkins / GitLab CI
- [ ] Docker + Kubernetes
- [ ] Deploy automatizado no Cloud Run, App Engine ou EKS

**Projeto:**

- [ ] Configurar pipeline CI/CD para deploy automático da API a cada commit

---

### 6. Monitoramento e Segurança

- [ ] Logging (Cloud Logging, Prometheus)
- [ ] Monitoramento (Cloud Monitoring, Grafana)
- [ ] Identity & Access Management (IAM)
- [ ] Políticas de segurança e backups automáticos

**Projeto:**

- [ ] Monitorar o consumo de CPU/memória de uma VM e receber alertas via e-mail

---

### 7. Certificações (para se destacar)

- [ ] Google Associate Cloud Engineer (iniciante)
- [ ] AWS Certified Cloud Practitioner (iniciante)
- [ ] Azure Fundamentals (AZ-900)
- [ ] Avançar para DevOps Engineer ou Solutions Architect

---

### 8. Linguagens e Ferramentas Importantes

- [ ] Python ou Node.js – scripts, automação e APIs
- [ ] Bash / Shell Script – automação no terminal
- [ ] YAML / JSON – configurações de infraestrutura
- [ ] Docker e Kubernetes – empacotamento e orquestração

---

## 🚀 Projetos que te transformam em Cloud Engineer

- [ ] Deploy de API Node.js + MongoDB na Google Cloud
- [ ] Pipeline CI/CD com GitHub Actions + Cloud Run
- [ ] Infraestrutura automatizada com Terraform
- [ ] Monitoramento com Grafana + Prometheus
- [ ] Backup automático de banco SQL
- [ ] Sistema escalável com Kubernetes

---

## 💼 Carreira e Especializações

Depois de dominar o básico, você pode se especializar:

- [ ] Cloud DevOps Engineer
- [ ] Cloud Security Engineer
- [ ] Cloud Data Engineer
- [ ] Cloud Architect

---

# Estudando na Google Cloud sem gastar

Mesmo após acabar o crédito gratuito de US$ 300, você pode estudar **100% gratuito** usando recursos permanentes.

---

## ☁️ 1. Free Tier Permanente

- **Compute**: 1 f1-micro VM (30 GB disco + 1 GB saída/mês)
- **Banco de dados**: Firestore (1 GiB + 50k leituras/escritas/dia), Cloud Functions (2M execuções/mês), Cloud Run (2M requisições/mês), Cloud Storage (5 GB)
- **Networking**: Pub/Sub, Cloud Build, BigQuery Sandbox

---

## 🧠 2. BigQuery Sandbox

- 10 GB de armazenamento
- 1 TB de consultas/mês
- Ideal para praticar SQL e dashboards

---

## 💾 3. Google Cloud Shell

- Terminal Linux grátis direto no navegador
- 5 GB armazenamento persistente
- Suporta Git, gcloud CLI, Python, Node.js, Docker
- Permite editar arquivos com VS Code online

---

## 🧰 4. Alternar contas de teste (com cuidado)

- Google permite 1 crédito de US$ 300 por conta nova
- Exige CPF e cartão diferentes
- Não abuse; use apenas para estudos pesados

---

## 🎓 5. Google Cloud Skills Boost (Qwiklabs)

- [https://www.cloudskillsboost.google](https://www.cloudskillsboost.google)
- Laboratórios práticos gratuitos
- Badges e certificações digitais
- Trilhas: Cloud Engineer, DevOps, Data Engineer, AI Engineer

---

## 🧩 6. Estratégias para estudar sem gastar

- [ ] Use Cloud Run e Firestore
- [ ] Prefira regiões free-tier (us-central1, us-west1, us-east1)
- [ ] Desligue/delete instâncias ao terminar
- [ ] Use Cloud Shell para evitar custos de VM
- [ ] Configure Billing Alerts

---

## 🚀 7. Projeto 100% gratuito

- [ ] Criar API Node.js (Express + MongoDB Atlas Free)
- [ ] Deploy no Cloud Run
- [ ] Conectar ao Firestore
- [ ] Pipeline CI/CD com GitHub Actions
- [ ] Monitoramento com Cloud Logging

---

# ☁️ Plano Gratuito — Engenheiro de Nuvem (Google Cloud)

## 🗓️ Semana 1 — Fundamentos de Cloud e Linux

**Objetivo:** Entender a nuvem, dominar terminal e preparar ambiente

**Estudo:**

- [ ] O que é Cloud Computing (IaaS, PaaS, SaaS)
- [ ] Regiões, zonas, billing e escalabilidade
- [ ] Introdução ao Google Cloud Console
- [ ] Linux básico (cd, ls, mkdir, chmod, sudo)
- [ ] Cloud Shell e editor integrado

**Projeto:**

- [ ] Criar conta Google Cloud (Free Tier ou Student)
- [ ] Abrir Cloud Shell e subir arquivo via terminal
- [ ] Instalar Node.js no Cloud Shell
- [ ] Rodar “Hello World” Node.js

---

## 🗓️ Semana 2 — Primeiros Deploys e Serviços Gratuitos

**Objetivo:** Criar e hospedar aplicação serverless gratuita

**Estudo:**

- [ ] Cloud Run (containers serverless)
- [ ] Cloud Build (CI/CD)
- [ ] Firestore (NoSQL)
- [ ] Cloud Storage

**Projeto:**

- [ ] Criar API Node.js com Express (/users, /products)
- [ ] Deploy no Cloud Run (até 2M requisições/mês)
- [ ] Conectar API ao Firestore
- [ ] Testar endpoints no Postman

*Dica: usar MongoDB Atlas Free Tier se preferir.*

---

## 🗓️ Semana 3 — Infraestrutura e DevOps

**Objetivo:** Automação, monitoramento e boas práticas

**Estudo:**

- [ ] Terraform básico
- [ ] IAM
- [ ] Logging e Monitoring
- [ ] Rede (VPC, IP, firewall, DNS)

**Projeto:**

- [ ] Criar infraestrutura Terraform: VPC, Cloud Run, Firestore
- [ ] Monitorar logs
- [ ] Criar alerta de CPU/memória

---

## 🗓️ Semana 4 — Integração, Automação e Certificação

**Objetivo:** Integrar tudo e preparar para certificações

**Estudo:**

- [ ] CI/CD com GitHub Actions + Cloud Run
- [ ] BigQuery Sandbox
- [ ] Segurança e boas práticas
- [ ] Google Cloud Skills Boost

**Projeto final:**

- [ ] Deploy automático GitHub → Cloud Run
- [ ] Dashboard BigQuery com métricas da API
- [ ] Documentação completa no README

---

## 🌱 Extras (após 1º mês)

- [ ] Estudar Kubernetes (GKE)
- [ ] Curso “Associate Cloud Engineer” no Skills Boost
- [ ] Pipeline DevOps completo (Cloud Build + Terraform + Cloud Run)
- [ ] Explorar IA e Data na nuvem (Vertex AI, BigQuery ML)

---

## 💡 Recursos úteis

| Categoria | Link |
|-----------|------|
| Conta Google Cloud | [https://cloud.google.com/free](https://cloud.google.com/free) |
| Cloud Skills Boost | [https://www.cloudskillsboost.google](https://www.cloudskillsboost.google) |
| BigQuery Sandbox | [https://console.cloud.google.com/bigquery](https://console.cloud.google.com/bigquery) |
| Documentação oficial | [https://cloud.google.com/docs](https://cloud.google.com/docs) |
| Ferramentas Linux | [https://linuxjourney.com](https://linuxjourney.com) |




# ☁️ Plano Gratuito — Engenheiro de Nuvem (Cloud Engineer)

Este plano cobre **Google Cloud, AWS e Azure**, usando apenas recursos gratuitos e serviços de laboratório, com projetos práticos para cada semana.  

---

## 🗓️ Semana 1 — Fundamentos de Cloud e Linux

**Objetivo:** Entender a nuvem, dominar terminal e preparar ambiente

**Estudo Geral:**
- [ ] Conceitos de Cloud Computing (IaaS, PaaS, SaaS)
- [ ] Regiões, zonas, billing e escalabilidade
- [ ] Introdução aos consoles: Google Cloud, AWS, Azure
- [ ] Linux básico (`cd`, `ls`, `mkdir`, `chmod`, `sudo`)
- [ ] Cloud Shell / Cloud Shell Editor / Terminal integrado

**Projetos Semana 1:**
- [ ] Criar conta gratuita:
  - Google Cloud Free Tier / Student
  - AWS Free Tier
  - Azure Free Account
- [ ] Abrir terminal online e rodar “Hello World” Node.js ou Python
- [ ] Subir um arquivo simples via terminal
- [ ] Testar comandos básicos de Linux e git

---

## 🗓️ Semana 2 — Primeiros Deploys e Serviços Gratuitos

**Objetivo:** Criar e hospedar aplicações serverless ou pequenas VMs gratuitas

### Google Cloud
- [ ] Cloud Run (containers serverless, até 2M requisições/mês)
- [ ] Firestore (1 GiB, 50k leituras/escritas/dia)
- [ ] Cloud Storage (5 GB)
- [ ] Cloud Functions (2M execuções/mês)

### AWS
- [ ] AWS Lambda (1M execuções/mês)
- [ ] DynamoDB Free Tier (25 GB)
- [ ] S3 (5 GB armazenamento)
- [ ] API Gateway (1M requisições/mês)

### Azure
- [ ] Azure Functions (1M execuções/mês)
- [ ] Cosmos DB Free (5 GB)
- [ ] Blob Storage (5 GB)
- [ ] App Service Free Plan

**Projetos Semana 2:**
- [ ] Criar API simples Node.js/Express
- [ ] Deploy no Google Cloud Run, AWS Lambda ou Azure Functions
- [ ] Conectar a um banco NoSQL gratuito
- [ ] Testar endpoints no Postman ou Insomnia

---

## 🗓️ Semana 3 — Infraestrutura e DevOps

**Objetivo:** Aprender automação, monitoramento e boas práticas

**Estudo Geral:**
- [ ] Terraform básico (IaC)
- [ ] IAM (Identity & Access Management) em cada cloud
- [ ] Logging e Monitoring
  - Google: Cloud Logging / Cloud Monitoring
  - AWS: CloudWatch
  - Azure: Azure Monitor
- [ ] Conceitos de rede: VPC, Subnet, Firewall, DNS

**Projetos Semana 3:**
- [ ] Criar infraestrutura automatizada:
  - VPC / Rede
  - Instância VM ou container serverless
  - Banco de dados
- [ ] Configurar alertas de CPU/memória
- [ ] Testar deploys automáticos via Terraform

---

## 🗓️ Semana 4 — Integração, Automação e Certificação

**Objetivo:** Integrar CI/CD e preparar projetos completos

**Estudo Geral:**
- [ ] GitHub Actions, GitLab CI ou Azure DevOps
- [ ] BigQuery Sandbox (GCP) / Athena (AWS) / Azure Synapse Studio (Azure Free)
- [ ] Segurança e boas práticas
- [ ] Google Cloud Skills Boost, AWS Skill Builder, Microsoft Learn

**Projetos Semana 4:**
- [ ] Pipeline CI/CD completo (push → build → deploy)
- [ ] Dashboard de métricas com BigQuery/Athena/Synapse
- [ ] Documentação completa no README
- [ ] Deploy final de API + banco + storage

---

## 🌱 Extras (após 1º mês)

- [ ] Kubernetes:
  - GKE (GCP)
  - EKS (AWS)
  - AKS (Azure)
- [ ] Cursos gratuitos:
  - GCP: Associate Cloud Engineer (Skills Boost)
  - AWS: AWS Cloud Practitioner (Skill Builder)
  - Azure: AZ-900 Fundamentals (Microsoft Learn)
- [ ] Pipeline DevOps completo: Terraform + CI/CD + Serverless
- [ ] Explorar IA e Data:
  - GCP: Vertex AI
  - AWS: SageMaker
  - Azure: Machine Learning Studio

---

## 💡 Recursos úteis (todos gratuitos)

| Cloud | Recursos Gratuitos | Link |
|-------|------------------|------|
| Google Cloud | Free Tier, Cloud Shell, Firestore, Cloud Run, Cloud Functions | [https://cloud.google.com/free](https://cloud.google.com/free) |
| AWS | Free Tier, Lambda, DynamoDB, S3, CloudWatch | [https://aws.amazon.com/free](https://aws.amazon.com/free) |
| Azure | Free Account, Functions, Cosmos DB, Blob Storage, App Service | [https://azure.microsoft.com/free](https://azure.microsoft.com/free) |
| Labs | Qwiklabs, Skills Boost, Skill Builder, Microsoft Learn | [https://www.cloudskillsboost.google](https://www.cloudskillsboost.google) / [https://aws.amazon.com/training](https://aws.amazon.com/training) / [https://learn.microsoft.com/training](https://learn.microsoft.com/training) |
| SQL / Analytics | BigQuery Sandbox, Athena, Synapse Studio | Links acima |
| Linux | Comandos e terminal | [https://linuxjourney.com](https://linuxjourney.com) |
