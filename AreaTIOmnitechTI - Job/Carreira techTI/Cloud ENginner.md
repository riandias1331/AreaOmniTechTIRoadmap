Melhoria do visual: reorganiza em títulos, TOC, checklist, planos, comandos e recursos.

# ☁️ Roadmap: Cloud Engineer — Guia completo

![badge](https://img.shields.io/badge/role-Cloud%20Engineer-blue)
![aws](https://img.shields.io/badge/cloud-AWS-orange)
![study](https://img.shields.io/badge/level-Junior%20%E2%86%92%20Senior-green)

Breve roteiro prático e visual para virar (ou evoluir como) Cloud Engineer: fundamentos, ferramentas, projetos e certificações. Foco em AWS como exemplo, mas aplicável a Azure/GCP.

## Sumário

- [Visão Geral](#visão-geral)
- [10 Passos Essenciais](#10-passos-essenciais)
- [Checklist por Nível](#checklist-por-nível)
- [Projetos Recomendados (portfólio)](#projetos-recomendados-portfólio)
- [Plano de Estudo: 90 dias](#plano-de-estudo-90-dias)
- [Ferramentas e Comandos úteis](#ferramentas-e-comandos-úteis)
- [Certificações e Recursos](#certificações-e-recursos)
- [Modelos de bullets para currículo](#modelos-de-bullets-para-currículo)

---

## Visão Geral

Objetivo: aprender fundamentos, dominar serviços essenciais, automatizar infra e construir projetos reais para demonstrar habilidades.

Princípios: praticar com pequenas entregas, documentar no GitHub e iterar. Custo: usar free-tiers e contas estudantis quando possível.

---

## 10 Passos Essenciais

1. Fundamentos de TI: Linux, redes (IP, DNS, HTTP/HTTPS), bancos de dados (SQL/NoSQL).
2. Git e controle de versões.
3. Design de sistemas: load balancers, cache, escalabilidade, microsserviços.
4. Conceitos de nuvem: IaaS/PaaS/SaaS, pilares de arquitetura (segurança, custo, confiabilidade).
5. Escolha uma nuvem (recomendo começar por AWS).
6. Domine serviços principais: EC2, S3, IAM, VPC, RDS, Lambda.
7. Segurança: responsabilidade compartilhada, criptografia, IAM, Secrets.
8. Projetos práticos: site estático, app dockerizado, infra com Terraform.
9. IaC & CI/CD: Terraform, CloudFormation, GitHub Actions.
10. Serviços avançados: Serverless (Lambda), orquestração (ECS/EKS), Observability.

---

## Checklist por Nível

- **Júnior**
	- Linux básico, comandos shell
	- Git, S3 estático, EC2, conceitos de VPC/IAM
	- Docker básico
	- Projeto: site pessoal no S3
	- Certificação sugerida: AWS Cloud Practitioner

- **Pleno**
	- Terraform (módulos, state), AutoScaling, Load Balancer
	- RDS/DynamoDB, backups, DR
	- CI/CD: GitHub Actions + testes automatizados
	- Kubernetes básico (EKS)
	- Certificação: AWS Solutions Architect Associate

- **Sênior**
	- Arquitetura multi-region, alta disponibilidade, FinOps
	- Segurança avançada (Zero Trust, auditoria, compliance)
	- Liderança técnica e decisões arquiteturais
	- Certificação: AWS Solutions Architect Professional

---

## Projetos Recomendados (portfólio)

- Site estático no S3 + CloudFront (HTTPS)
- API em Lambda + API Gateway (serverless)
- Aplicação web containerizada com RDS (EC2/ECS)
- Infra inteira provisionada com Terraform (incl. CI)

Cada projeto: roteiro curto (README), infra como código, pipeline CI/CD, monitoramento e estimativa de custo.

---

## Plano de Estudo: 90 dias (exemplo)

| Semana | Foco |
|---:|---|
| 1-2 | Linux, redes, Git |
| 3-4 | AWS: S3, EC2, IAM, primeiro deploy |
| 5-6 | Docker + CI básico (GitHub Actions) |
| 7-9 | Terraform + infra reproducível |
| 10-12 | Serverless + Observability |
| 13 | Revisão, portfólio, aplicar para vagas |

---

## Ferramentas e Comandos úteis

- Criar bucket S3 (exemplo):

```bash
aws s3 mb s3://meu-portfolio --region us-east-1
aws s3 sync ./site s3://meu-portfolio --acl public-read
```

- Inicializar Terraform:

```bash
terraform init
terraform plan -out plan.tf
terraform apply plan.tf
```

- Login AWS CLI:

```bash
aws configure
```

---

## Certificações & Recursos

- Cursos rápidos: AWS Cloud Practitioner, Architect Associate
- Livros/Leituras: "Designing Data-Intensive Applications" (para sistemas)
- Sites: AWS docs, HashiCorp Learn, Kubernetes docs

---

## Modelos de bullets para currículo

- "Projetou e implementou infraestrutura escalável usando Terraform e AWS, reduzindo tempo de deploy em X%."
- "Automatizou pipelines CI/CD com GitHub Actions, garantindo deploys repetíveis e reversíveis."
- "Implementou observability (CloudWatch + logs centralizados) para detectar e reduzir tempo médio de recuperação."

---

## Dicas finais (rápidas)

- Documente tudo no GitHub — commits e README contam muito.
- Monte um projeto pequeno e entregue-o: resultado > teoria.
- Gerencie custos: sempre use orçamentos e alerts.

---

Se quiser, eu posso:

- Gerar um README detalhado para um dos projetos listados.
- Criar templates Terraform + CI para deploy automático.
- Renomear o arquivo para um nome padronizado (ex: "Cloud Engineer.md") ou inserir diagramas (mermaid).
