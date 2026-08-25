# ☁️ 5º Semestre – Superfaculdade AreaTI Omnitech
## 🔹 Cloud Computing I (AWS, GCP, Azure Fundamentos)

Cloud Computing I apresenta os fundamentos das três grandes nuvens públicas em 2025 — AWS, Google Cloud e Microsoft Azure. O módulo foca nos serviços essenciais (Compute, Storage, Networking, IAM, Serverless) e prepara o aluno para certificações Associate/Professional, vagas de Cloud Engineer Júnior/Pleno e projetos reais em qualquer provedor.

**Roadmap**: Alinha com Seção 05-cloud e prepara para Cloud Computing II/III.

---

## 📚 Sumário
- [História e Contexto](#história-e-contexto)
- [1. Fundamentos de Cloud Computing](#1-fundamentos-de-cloud-computing)
- [2. Serviços Essenciais – Comparativo 2025](#2-serviços-essenciais--comparativo-2025)
- [3. AWS – Serviços que mais caem em entrevista](#3-aws--serviços-que-mais-caem-em-entrevista)
- [4. Google Cloud – Destaques 2025](#4-google-cloud--destaques-2025)
- [5. Microsoft Azure – Destaques 2025](#5-microsoft-azure--destaques-2025)
- [6. Exemplos Práticos](#6-exemplos-práticos)
- [7. Mini Exercícios Práticos](#7-mini-exercícios-práticos)
- [8. Respostas dos Exercícios Práticos](#8-respostas-dos-exercícios-práticos)
- [9. Respostas dos Exercícios Teóricos](#9-respostas-dos-exercícios-teóricos)
- [10. Desafios Práticos](#10-desafios-práticos)
- [11. Recursos Recomendados](#11-recursos-recomendados)
- [12. Dicas para o Sucesso](#12-dicas-para-o-sucesso)

---

## História e Contexto
A computação em nuvem explodiu a partir de 2006 com o lançamento do AWS EC2/S3. Em 2025, as três nuvens dominam mais de 70% do mercado global. Empresas brasileiras (Nubank, iFood, Magazine Luiza) e internacionais (Netflix, Spotify) rodam 100% em nuvem. Saber as três nuvens é diferencial brutal em entrevistas.

---

## 1. Fundamentos de Cloud Computing

### 📖 Definição
Infraestrutura como serviço entregue pela internet com pagamento por uso.

### 🏗️ Modelos de Serviço
- **IaaS** → Infraestrutura (EC2, Compute Engine, VM)
- **PaaS** → Plataforma (App Engine, Cloud Run, App Service)
- **SaaS** → Software (Gmail, Office 365)

### ☁️ Modelos de Nuvem
- Pública, Privada, Híbrida, Multi-cloud

### 🔒 Responsabilidade Compartilhada
Provedor cuida da infraestrutura física; você cuida de dados, configurações, IAM.

---

## 2. Serviços Essenciais – Comparativo 2025

| Categoria | AWS | Google Cloud | Microsoft Azure |
|---|---|---|---|
| **Compute (VM)** | EC2 | Compute Engine | Virtual Machines |
| **Compute (Container)** | ECS / EKS | GKE / Cloud Run | AKS / Container Instances |
| **Serverless** | Lambda | Cloud Functions / Cloud Run | Azure Functions |
| **Storage Objetos** | S3 | Cloud Storage | Blob Storage |
| **Banco Relacional** | RDS | Cloud SQL | Azure SQL Database |
| **Banco NoSQL** | DynamoDB | Firestore / Bigtable | Cosmos DB |
| **IAM** | IAM + Cognito | Cloud IAM | Azure AD + RBAC |
| **Load Balancer** | ELB / ALB | Cloud Load Balancing | Application Gateway / LB |
| **CDN** | CloudFront | Cloud CDN | Azure CDN |
| **Monitoring** | CloudWatch | Operations Suite | Azure Monitor |

### 🌟 Destaques por nuvem (2025)
- **AWS**: Ecossistema mais maduro; melhor para empresas grandes.
- **GCP**: Melhor custo-benefício em serverless (Cloud Run); excelente para Big Data (BigQuery).
- **Azure**: Ideal para empresas que usam Microsoft; Hyperscale e Durable Functions.

---

## 3. AWS – Serviços que mais caem em entrevista

- **EC2** → Instâncias, AMI, Security Groups
- **S3** → Buckets, Versioning, Lifecycle, Glacier
- **VPC** → Subnets, Route Tables, Internet Gateway, NAT
- **IAM** → Users, Roles, Policies (princípio do menor privilégio)
- **Lambda** → Event-driven, Layers, Cold Start
- **RDS** → Multi-AZ, Read Replicas

---

## 4. Google Cloud – Destaques 2025

- **Compute Engine** → Preemptible VMs (economia brutal)
- **Cloud Run** → Serverless containers (melhor custo-benefício)
- **Cloud Storage** → Classes de armazenamento (Nearline, Coldline)
- **Cloud SQL** → Failover automático
- **Cloud Functions** → HTTP triggers
- **BigQuery** → Data Warehouse serverless (bônus)

---

## 5. Microsoft Azure – Destaques 2025

- **Virtual Machines** → Scale Sets
- **Blob Storage** → Hot/Cool/Archive tiers
- **Azure Functions** → Durable Functions
- **Azure SQL** → Hyperscale
- **Azure AD** → Conditional Access, MFA

---

## 6. Exemplos Práticos (os 3 mais pedidos em entrevista)

### 🚀 Deploy de uma API Node.js em 3 nuvens (2025)

#### AWS – Lambda + API Gateway
```bash
aws lambda create-function --function-name minha-api --runtime nodejs18.x --handler index.handler --zip-file fileb://deploy.zip
```

#### GCP – Cloud Run (melhor custo 2025)
```bash
gcloud run deploy minha-api --image gcr.io/projeto/api --platform managed --allow-unauthenticated
```

#### Azure – Azure Functions
```bash
func azure functionapp publish minha-api-azure
```

---

## 7. Mini Exercícios Práticos

| # | Exercício | Dificuldade |
|---|-----------|-------------|
| **1** | Crie um bucket S3, um Cloud Storage e um Blob Storage → suba um arquivo em cada | 🟢 Fácil |
| **2** | Lance uma VM em cada nuvem (t2.micro / e2-micro / B1s) → conecte via SSH/RDP | 🟢 Fácil |
| **3** | Crie uma função serverless "Hello World" nas 3 nuvens | 🟡 Médio |
| **4** | Configure um VPC com 2 subnets públicas e 2 privadas (AWS/GCP/Azure) | 🟡 Médio |
| **5** | Crie uma política IAM que permita apenas leitura de S3/Cloud Storage/Blob | 🔴 Difícil |

---

## 8. Respostas dos Exercícios Práticos (modelo)

### ✅ Exercício 3 – Hello World Serverless

#### AWS Lambda
```javascript
exports.handler = async (event) => {
  return { statusCode: 200, body: "Hello AWS 2025!" };
};
```

#### GCP Cloud Functions
```javascript
exports.helloGCP = (req, res) => {
  res.send("Hello Google Cloud 2025!");
};
```

#### Azure Functions
```javascript
module.exports = async function (context) {
  context.res = { body: "Hello Azure 2025!" };
};
```

---

## 9. Respostas dos Exercícios Teóricos

### 🔹 Por que usar Multi-cloud em 2025?
→ Evita vendor lock-in, aproveita o melhor de cada provedor (ex: BigQuery do GCP + Lambda da AWS).

### 🔹 Qual a diferença entre Cloud Run e Lambda?
→ Cloud Run roda containers (mais flexível), Lambda só código (mais barato em escala baixa).

### 🔹 Qual nuvem tem o melhor custo-benefício em 2025?
- **GCP**: Cloud Run + BigQuery (para startups)
- **AWS**: Ecossistema mais maduro
- **Azure**: Empresas Microsoft

---

## 10. Desafios Práticos (vale vaga)

### 🎯 Desafio Final do Módulo
**Tríade Cloud 2025** — Deploy completo em 3 nuvens:

- **Site estático (React)** → S3 + CloudFront / Cloud Storage + CDN / Blob + CDN
- **API Node.js serverless** → Lambda / Cloud Run / Azure Functions
- **Banco de dados** → DynamoDB / Firestore / Cosmos DB

**Entrega**: 3 links públicos + README com custos mensais estimados.

---

## 11. Recursos Recomendados

### 📚 Livros e Cursos
- **AWS**: A Cloud Guru / Linux Academy / Free Tier
- **GCP**: Google Cloud Skills Boost (cursos grátis + créditos)
- **Azure**: Microsoft Learn + Azure Free Account
- **Livro**: "Cloud Native Patterns" (Cornelia Davis)

---

## 12. Dicas para o Sucesso

### 🎯 Ambiente Recomendado
- Use os 3 free tiers simultaneamente (US$300 AWS + US$300 GCP + US$200 Azure)
- Faça pelo menos 1 projeto real em cada nuvem
- Comece a certificação Associate no 6º semestre
- Coloque os 3 projetos no GitHub → vira portfólio matador

---

# 📤 Entrega Final

> 🎓 **Crie um repositório GitHub com**:
> - ✅ Projetos em AWS, GCP e Azure
> - ✅ README detalhado com setup e custos
> - ✅ Links públicos dos deploys
> - ✅ Certificações iniciadas
>
> **Responda com o link do repositório para validação** ✓