# ☁️ 6º Semestre – Superfaculdade AreaTIOmnitech

## 📦 Cloud Computing II (Docker avançado, Kubernetes básico, Serverless)

---

## 1️⃣ Docker Avançado

### Técnicas Essenciais

| Técnica | Benefício |
|---------|----------|
| **Multi-stage builds** | Reduz tamanho da imagem em até 70% |
| **Docker Compose com redes** | Orquestra múltiplos containers |

### Exemplo: Multi-stage Dockerfile

```dockerfile
# Stage 1: Build
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

# Stage 2: Runtime
FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
```

---

## 2️⃣ Kubernetes Básico

### Deployment Essencial

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: minha-api
  labels:
    app: api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: api
  template:
    metadata:
      labels:
        app: api
    spec:
      containers:
      - name: api-container
        image: minha-api:latest
        ports:
        - containerPort: 3000
        resources:
          requests:
            cpu: 100m
            memory: 128Mi
          limits:
            cpu: 500m
            memory: 512Mi
```

**Conceitos-chave:**
- `replicas: 3` - Escalabilidade automática
- `Service` - Load balancing entre pods
- `ConfigMap` - Variáveis de ambiente

---

## 3️⃣ Serverless Real

### Plataformas Principais

| Plataforma | Melhor Para | Preço |
|-----------|-----------|-------|
| **AWS Lambda** | Enterprise, alto volume | Pay-per-execution |
| **GCP Cloud Run** | Containers, flexibilidade | Pay-per-request |
| **Azure Functions** | Integração Microsoft | Muito competitivo |

### Comparação Prática

```
AWS Lambda: Melhor suporte, comunidade gigante
↓
GCP Cloud Run: Containers, mais simples
↓
Escolher baseado em: arquitetura, provider, orçamento
```

---

## 4️⃣ Projeto Prático OBRIGATÓRIO

> 🎯 **Pipeline Completo de Deploy**
>
> **Objetivo:** Criar e deployar uma API em múltiplos ambientes
>
> **Etapas:**
> 1. API Node.js com Express + banco de dados
> 2. Containerizar com Docker (multi-stage)
> 3. Deploy no Kubernetes (Kind local)
> 4. Deploy serverless no Cloud Run (GCP)
> 5. CI/CD com GitHub Actions
>
> **Entregáveis:**
> - Dockerfile otimizado
> - manifesto Kubernetes funcional
> - API rodando em 2+ ambientes
> - Pipeline automatizado

---

## 📚 Roadmap de Aprendizado

1. **Semana 1-2:** Docker avançado + Docker Compose
2. **Semana 3-4:** Kubernetes (Kind local)
3. **Semana 5:** Serverless (Lambda / Cloud Run)
4. **Semana 6:** Integração completa + CI/CD