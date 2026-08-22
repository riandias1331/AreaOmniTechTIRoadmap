# ☁️ Roadmap de Serviços Cloud (AWS, GCP e Azure)

Classificação usada:

* ✅ **Obrigatório** – essencial para trabalhar
* ⚠️ **Não obrigatório** – depende da vaga
* ⭐ **Diferencial** – destaca nível pleno/sênior
* ❌ **Não vale a pena focar agora** – baixo ROI inicial

---

## ☁️ AWS – Principais Serviços

### 🧠 Fundamentos / Core

* IAM – ✅ Obrigatório
* VPC – ✅ Obrigatório
* CloudWatch – ✅ Obrigatório
* CloudTrail – ⚠️ Não obrigatório
* AWS CLI – ✅ Obrigatório

### 🖥️ Computação

* EC2 – ✅ Obrigatório
* Auto Scaling – ⚠️ Não obrigatório
* Elastic Load Balancer (ALB/NLB) – ⚠️ Não obrigatório
* Lambda – ✅ Obrigatório
* App Runner – ⭐ Diferencial
* ECS – ⚠️ Não obrigatório
* EKS – ⭐ Diferencial
* Elastic Beanstalk – ❌ Não vale a pena
* Lightsail – ❌ Não vale a pena

### 📦 Storage

* S3 – ✅ Obrigatório
* EBS – ⚠️ Não obrigatório
* EFS – ❌ Não vale a pena
* Glacier – ⚠️ Não obrigatório

### 🗄️ Banco de Dados

* RDS – ✅ Obrigatório
* DynamoDB – ⭐ Diferencial
* Aurora – ⭐ Diferencial
* Redshift – ⚠️ Não obrigatório
* ElastiCache – ⚠️ Não obrigatório

### 📬 Mensageria & Eventos

* SQS – ⚠️ Não obrigatório
* SNS – ⚠️ Não obrigatório
* EventBridge – ⭐ Diferencial

### 🔐 Segurança

* Security Groups – ✅ Obrigatório
* KMS – ⚠️ Não obrigatório
* Secrets Manager – ⭐ Diferencial
* WAF – ⚠️ Não obrigatório
* Shield – ❌ Não vale a pena

### ⚙️ DevOps / Infra

* CloudFormation – ⚠️ Não obrigatório
* Terraform – ✅ Obrigatório
* CodePipeline – ❌ Não vale a pena
* GitHub Actions – ✅ Obrigatório

---

## ☁️ GCP – Principais Serviços

### 🧠 Fundamentos / Core

* IAM – ✅ Obrigatório
* VPC – ✅ Obrigatório
* Cloud Monitoring – ✅ Obrigatório
* Cloud Logging – ⚠️ Não obrigatório
* gcloud CLI – ✅ Obrigatório

### 🖥️ Computação

* Compute Engine – ✅ Obrigatório
* Cloud Run – ✅ Obrigatório
* Cloud Functions – ⚠️ Não obrigatório
* GKE – ⭐ Diferencial
* App Engine – ❌ Não vale a pena

### 📦 Storage

* Cloud Storage – ✅ Obrigatório
* Filestore – ❌ Não vale a pena
* Archive Storage – ⚠️ Não obrigatório

### 🗄️ Banco de Dados

* Cloud SQL – ✅ Obrigatório
* Firestore – ⭐ Diferencial
* BigQuery – ⭐ Diferencial
* Spanner – ❌ Não vale a pena

### 📬 Mensageria & Eventos

* Pub/Sub – ⚠️ Não obrigatório
* Eventarc – ⭐ Diferencial

### 🔐 Segurança

* Service Accounts – ✅ Obrigatório
* Secret Manager – ⭐ Diferencial
* KMS – ⚠️ Não obrigatório
* Cloud Armor – ⚠️ Não obrigatório

### ⚙️ DevOps / Infra

* Deployment Manager – ❌ Não vale a pena
* Terraform – ✅ Obrigatório
* Cloud Build – ⚠️ Não obrigatório
* GitHub Actions – ✅ Obrigatório

---

## ☁️ Azure – Principais Serviços

### 🧠 Fundamentos / Core

* Azure Active Directory (Entra ID) – ✅ Obrigatório
* Virtual Network (VNet) – ✅ Obrigatório
* Azure Monitor – ✅ Obrigatório
* Azure CLI – ✅ Obrigatório
* Resource Groups – ✅ Obrigatório

### 🖥️ Computação

* Virtual Machines – ✅ Obrigatório
* Azure App Service – ✅ Obrigatório
* Azure Functions – ⚠️ Não obrigatório
* Azure Container Apps – ⭐ Diferencial
* AKS (Azure Kubernetes Service) – ⭐ Diferencial
* Azure Batch – ❌ Não vale a pena

### 📦 Storage

* Blob Storage – ✅ Obrigatório
* Disk Storage – ⚠️ Não obrigatório
* File Storage – ❌ Não vale a pena
* Archive Storage – ⚠️ Não obrigatório

### 🗄️ Banco de Dados

* Azure SQL Database – ✅ Obrigatório
* Azure Database for PostgreSQL/MySQL – ⚠️ Não obrigatório
* Cosmos DB – ⭐ Diferencial
* Synapse Analytics – ⚠️ Não obrigatório

### 📬 Mensageria & Eventos

* Service Bus – ⚠️ Não obrigatório
* Event Grid – ⭐ Diferencial
* Event Hubs – ⚠️ Não obrigatório

### 🔐 Segurança

* Network Security Groups (NSG) – ✅ Obrigatório
* Key Vault – ⭐ Diferencial
* Defender for Cloud – ⚠️ Não obrigatório
* Azure WAF – ⚠️ Não obrigatório

### ⚙️ DevOps / Infra

* ARM Templates – ❌ Não vale a pena
* Bicep – ⚠️ Não obrigatório
* Terraform – ✅ Obrigatório
* Azure DevOps Pipelines – ⚠️ Não obrigatório
* GitHub Actions – ✅ Obrigatório

---

## 🎯 Stack Cloud Essencial (emprego rápido)

* Docker
* Terraform
* CI/CD com GitHub Actions
* AWS: EC2, S3, RDS, IAM, Lambda
* GCP: Cloud Run, Cloud SQL, IAM
* Azure: App Service, Blob Storage, Azure SQL, Entra ID



🎯 CRITÉRIOS QUE USEI

Um serviço entra como ❌ não vale a pena quando atende 2 ou mais desses pontos:

Pouca demanda em vagas

Substituído por solução mais moderna

Muito específico / nichado

Pouco usado em projetos novos

Alto esforço vs pouco retorno

Vendor lock-in forte

Usado mais para manutenção de legado

☁️ AWS – Por que NÃO vale a pena (agora)
❌ Elastic Beanstalk

Por quê:

Antigo

Pouco usado em projetos novos

Substituído por App Runner + ECS + Lambda

Vagas quase não pedem

📌 Mercado real prefere: Docker + CI/CD

❌ Lightsail

Por quê:

Pensado pra iniciantes

Quase nunca usado em empresas

Não escala bem

📌 Mais comum em freelas pequenos

❌ EFS

Por quê:

Casos muito específicos

Pouca cobrança em entrevistas

Alternativas melhores (S3, EBS)

❌ CodePipeline

Por quê:

Mercado usa GitHub Actions / GitLab CI

Pouca transferência de conhecimento

Preso ao ecossistema AWS

❌ Shield

Por quê:

Automático, pouco configurável

Raramente citado em vagas

Normalmente fica com time de segurança

☁️ GCP – Por que NÃO vale a pena (agora)
❌ App Engine

Por quê:

Tecnologia legada

Google empurra Cloud Run

Pouco flexível

Projetos novos quase não usam

❌ Filestore

Por quê:

Casos bem específicos

Raramente aparece em vagas

Cloud Storage resolve 90%

❌ Spanner

Por quê:

Extremamente caro

Pouquíssimas empresas usam

Complexidade absurda

📌 Só big tech / enterprise gigante

❌ Deployment Manager

Por quê:

Praticamente abandonado

Terraform virou padrão

☁️ Azure – Por que NÃO vale a pena (agora)
❌ ARM Templates

Por quê:

Verboso e difícil

Substituído por Bicep + Terraform

Baixa aceitação no mercado

❌ Azure Batch

Por quê:

HPC muito específico

Não aparece em vagas normais

❌ File Storage

Por quê:

Casos muito nichados

Blob cobre quase tudo

⚠️ IMPORTANTE (pegadinha comum)

Muita gente erra achando que:

“quanto mais serviços eu souber, melhor”

❌ Errado.

💡 Empresas contratam por stack, não por lista de serviços.

🧠 FOCO CERTO (2026)

Se você dominar:

Docker

Terraform

CI/CD

1 cloud bem

1 PaaS moderno (Cloud Run / App Runner / Container Apps)

👉 Você passa em 80% das entrevistas cloud.




####
# 🗺️ Roadmap Cloud 2026: AWS, GCP & Azure

Este guia classifica os principais serviços das três maiores nuvens por relevância de mercado e empregabilidade real.

**Legenda:**
* ✅ **Obrigatório:** Domínio essencial (Base de qualquer vaga).
* ⚠️ **Não obrigatório:** Especialidade (Depende da arquitetura da empresa).
* ⭐ **Diferencial:** Perfil Sênior / Especialista (Te destaca no processo).
* ❌ **Baixo ROI:** Pouca demanda ou tecnologias em declínio.

---

## ☁️ AWS – Amazon Web Services

| Categoria | Serviço | Classificação |
| :--- | :--- | :--- |
| **Fundamentos** | IAM, VPC, CloudWatch, AWS CLI | ✅ Obrigatório |
| **Computação** | EC2, Lambda | ✅ Obrigatório |
| **Computação** | EKS (Kubernetes), App Runner | ⭐ Diferencial |
| **Computação** | ECS, Auto Scaling, ELB | ⚠️ Não obrigatório |
| **Storage** | S3 | ✅ Obrigatório |
| **Storage** | EBS, Glacier | ⚠️ Não obrigatório |
| **Bancos de Dados** | RDS | ✅ Obrigatório |
| **Bancos de Dados** | DynamoDB, Aurora | ⭐ Diferencial |
| **DevOps/Infra** | Terraform, GitHub Actions | ✅ Obrigatório |
| **Legado/Baixo ROI** | Elastic Beanstalk, Lightsail | ❌ Não vale a pena |

---

## ☁️ GCP – Google Cloud Platform

| Categoria | Serviço | Classificação |
| :--- | :--- | :--- |
| **Fundamentos** | IAM, VPC, Cloud Monitoring, gcloud CLI | ✅ Obrigatório |
| **Computação** | Compute Engine, Cloud Run | ✅ Obrigatório |
| **Computação** | GKE (Kubernetes) | ⭐ Diferencial |
| **Computação** | Cloud Functions | ⚠️ Não obrigatório |
| **Storage** | Cloud Storage | ✅ Obrigatório |
| **Bancos de Dados** | Cloud SQL | ✅ Obrigatório |
| **Bancos de Dados** | BigQuery, Firestore | ⭐ Diferencial |
| **Segurança** | Service Accounts | ✅ Obrigatório |
| **DevOps/Infra** | Terraform, GitHub Actions | ✅ Obrigatório |
| **Legado/Baixo ROI** | App Engine, Deployment Manager | ❌ Não vale a pena |

---

## ☁️ Azure – Microsoft Cloud

| Categoria | Serviço | Classificação |
| :--- | :--- | :--- |
| **Fundamentos** | Entra ID (antigo Azure AD), VNet, Monitor | ✅ Obrigatório |
| **Computação** | Azure Virtual Machines, App Service | ✅ Obrigatório |
| **Computação** | AKS (Azure Kubernetes Service) | ⭐ Diferencial |
| **Computação** | Azure Functions, Container Instances | ⚠️ Não obrigatório |
| **Storage** | Azure Blob Storage | ✅ Obrigatório |
| **Storage** | Azure Files | ⚠️ Não obrigatório |
| **Bancos de Dados** | Azure SQL Database | ✅ Obrigatório |
| **Bancos de Dados** | Cosmos DB | ⭐ Diferencial |
| **Segurança** | Key Vault | ⭐ Diferencial |
| **DevOps/Infra** | Terraform, Bicep, GitHub Actions | ✅ Obrigatório |
| **Legado/Baixo ROI** | Cloud Services (Classic) | ❌ Não vale a pena |

---

## 🚀 Conclusão Estratégica para 2026

1. **O "Triângulo de Ouro":** Se você souber **IAM/Identidade**, **Redes (VPC/VNet)** e **Terraform**, você consegue migrar entre qualquer uma das três nuvens com facilidade.
2. **Foco em Containers:** Cloud Run (GCP), App Runner (AWS) e App Service (Azure) são o padrão atual para deploys rápidos.
3. **Especialização:** Se quiser ganhar mais, foque em dados (**BigQuery/Redshift/CosmosDB**) ou orquestração complexa (**Kubernetes**).

---











☁️ AWS – Principais Serviços
🧠 FUNDAMENTOS / CORE
Serviço	Classificação
IAM	✅ Obrigatório
VPC	✅ Obrigatório
CloudWatch	✅ Obrigatório
CloudTrail	⚠️ Não obrigatório
AWS CLI	✅ Obrigatório
🖥️ COMPUTAÇÃO
Serviço	Classificação
EC2	✅ Obrigatório
Auto Scaling	⚠️ Não obrigatório
Elastic Load Balancer (ALB/NLB)	⚠️ Não obrigatório
Lambda	✅ Obrigatório
App Runner	⭐ Diferencial
ECS	⚠️ Não obrigatório
EKS	⭐ Diferencial
Elastic Beanstalk	❌ Não vale a pena
Lightsail	❌ Não vale a pena
📦 STORAGE
Serviço	Classificação
S3	✅ Obrigatório
EBS	⚠️ Não obrigatório
EFS	❌ Não vale a pena
Glacier	⚠️ Não obrigatório
🗄️ BANCO DE DADOS
Serviço	Classificação
RDS	✅ Obrigatório
DynamoDB	⭐ Diferencial
Aurora	⭐ Diferencial
Redshift	⚠️ Não obrigatório
ElastiCache	⚠️ Não obrigatório
📬 MENSAGERIA & EVENTOS
Serviço	Classificação
SQS	⚠️ Não obrigatório
SNS	⚠️ Não obrigatório
EventBridge	⭐ Diferencial
🔐 SEGURANÇA
Serviço	Classificação
Security Groups	✅ Obrigatório
KMS	⚠️ Não obrigatório
Secrets Manager	⭐ Diferencial
WAF	⚠️ Não obrigatório
Shield	❌ Não vale a pena
⚙️ DEVOPS / INFRA
Serviço	Classificação
CloudFormation	⚠️ Não obrigatório
Terraform	✅ Obrigatório (mercado)
CodePipeline	❌ Não vale a pena
GitHub Actions	✅ Obrigatório
☁️ GCP – Principais Serviços
🧠 FUNDAMENTOS / CORE
Serviço	Classificação
IAM	✅ Obrigatório
VPC	✅ Obrigatório
Cloud Monitoring	✅ Obrigatório
Cloud Logging	⚠️ Não obrigatório
gcloud CLI	✅ Obrigatório
🖥️ COMPUTAÇÃO
Serviço	Classificação
Compute Engine	✅ Obrigatório
Cloud Run	✅ Obrigatório
Cloud Functions	⚠️ Não obrigatório
GKE	⭐ Diferencial
App Engine	❌ Não vale a pena
📦 STORAGE
Serviço	Classificação
Cloud Storage	✅ Obrigatório
Filestore	❌ Não vale a pena
Archive Storage	⚠️ Não obrigatório
🗄️ BANCO DE DADOS
Serviço	Classificação
Cloud SQL	✅ Obrigatório
Firestore	⭐ Diferencial
BigQuery	⭐ Diferencial
Spanner	❌ Não vale a pena
📬 MENSAGERIA & EVENTOS
Serviço	Classificação
Pub/Sub	⚠️ Não obrigatório
Eventarc	⭐ Diferencial
🔐 SEGURANÇA
Serviço	Classificação
Service Accounts	✅ Obrigatório
Secret Manager	⭐ Diferencial
KMS	⚠️ Não obrigatório
Cloud Armor	⚠️ Não obrigatório
⚙️ DEVOPS / INFRA
Serviço	Classificação
Deployment Manager	❌ Não vale a pena
Terraform	✅ Obrigatório
Cloud Build	⚠️ Não obrigatório
GitHub Actions	✅ Obrigatório