# 5º Semestre – Superfaculdade AreaTIOmnitech  

🔹 Engenharia de Software III — DevOps + Docker + GitHub Actions

> 5º Semestre — Superfaculdade AreaTI

🔹 Resumo: módulo avançado de engenharia de software focado em **DevOps**, **containerização com Docker**, **orquestração**, **CI/CD com GitHub Actions** e boas práticas de deployment em produção. Prepara para vagas de **DevOps Engineer** e **Cloud Engineer**.

---

## Objetivos do módulo
- Dominar containerização com Docker.  
- Implementar pipelines CI/CD com GitHub Actions.  
- Automatizar deploys e testes.  
- Entender orquestração (Kubernetes básico).  
- Monitorar e fazer troubleshooting em produção.

---

## 1. Fundamentos de DevOps

### O que é DevOps
- Metodologia que une **Development** e **Operations**.  
- Foco em automação, integração contínua, entrega contínua.  
- **IaC** (Infrastructure as Code), **CI/CD**, monitoramento.

### Ciclo DevOps
```
Code → Build → Test → Deploy → Monitor → Feedback → Code
```

### Benefícios
- Deploys mais rápidos e seguros.  
- Redução de falhas em produção.  
- Feedback rápido.  
- Escalabilidade automática.

---

## 2. Docker

### O que é Docker
- Containerização de aplicações.  
- Garante ambiente consistente (dev = prod).  
- Leve e rápido (comparado a VMs).

### Instalação
```bash
# Linux
curl -fsSL https://get.docker.com -o get-docker.sh && sh get-docker.sh

# macOS / Windows
# Baixar Docker Desktop em docker.com
```

### Conceitos
- **Image**: blueprint da aplicação (read-only).  
- **Container**: instância rodando da image.  
- **Registry**: repositório de images (Docker Hub, ECR, GCR).

### Dockerfile

```dockerfile
# Exemplo: Node.js app
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

CMD ["node", "index.js"]
```

Comandos:
```bash
# Build
docker build -t meu-app:1.0 .

# Run
docker run -p 3000:3000 meu-app:1.0

# Push (após login)
docker login
docker tag meu-app:1.0 usuario/meu-app:1.0
docker push usuario/meu-app:1.0

# Ver images
docker images

# Ver containers rodando
docker ps

# Parar container
docker stop <id>

# Remover image
docker rmi <id>
```

### Docker Compose

```yaml
version: '3.9'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DB_HOST=db
    depends_on:
      - db

  db:
    image: postgres:15-alpine
    environment:
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=password
      - POSTGRES_DB=myapp
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

volumes:
  postgres_data:
```

Comandos:
```bash
# Subir tudo
docker-compose up -d

# Ver logs
docker-compose logs -f

# Parar tudo
docker-compose down

# Rebuild
docker-compose up --build
```

### Best Practices Docker
- Use imagens base pequenas (`alpine`).  
- Multi-stage builds para reduzir tamanho final.  
- Não rode como root.  
- Use `.dockerignore` para excluir arquivos.

Exemplo multi-stage:
```dockerfile
# Stage 1: Build
FROM node:18 AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Runtime
FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
EXPOSE 3000
CMD ["node", "dist/index.js"]
```

---

## 3. Orquestração — Kubernetes (K8s) Básico

### O que é Kubernetes
- Orquestrador de containers em escala.  
- Autohealing, autoscaling, rolling updates.  
- Padrão da indústria.

### Arquitetura
- **Master/Control Plane**: gerencia cluster.  
- **Nodes**: máquinas que rodam pods.  
- **Pod**: unidade mínima (um ou mais containers).

### Objetos K8s

**Deployment** (aplicação)
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: meu-app
spec:
  replicas: 3
  selector:
    matchLabels:
      app: meu-app
  template:
    metadata:
      labels:
        app: meu-app
    spec:
      containers:
      - name: app
        image: usuario/meu-app:1.0
        ports:
        - containerPort: 3000
        env:
        - name: NODE_ENV
          value: production
```

**Service** (expose app)
```yaml
apiVersion: v1
kind: Service
metadata:
  name: meu-app-service
spec:
  type: LoadBalancer
  selector:
    app: meu-app
  ports:
  - protocol: TCP
    port: 80
    targetPort: 3000
```

Comandos:
```bash
# Apply config
kubectl apply -f deployment.yaml

# Ver deployments
kubectl get deployments

# Ver pods
kubectl get pods

# Ver logs
kubectl logs <pod-name>

# Escalar
kubectl scale deployment meu-app --replicas=5

# Atualizar imagem
kubectl set image deployment/meu-app app=usuario/meu-app:2.0
```

---

## 4. CI/CD com GitHub Actions

### O que é GitHub Actions
- Automação nativa do GitHub.  
- Trigger: push, PR, schedule.  
- Workflows em YAML.

### Estrutura
```
.github/workflows/
├── ci.yml
├── deploy.yml
└── tests.yml
```

### Workflow de CI básico

`.github/workflows/ci.yml`:
```yaml
name: CI

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
    - uses: actions/checkout@v3

    - name: Setup Node
      uses: actions/setup-node@v3
      with:
        node-version: '18'

    - name: Install dependencies
      run: npm install

    - name: Lint
      run: npm run lint

    - name: Test
      run: npm test

    - name: Build
      run: npm run build

    - name: Upload artifacts
      uses: actions/upload-artifact@v3
      with:
        name: build
        path: dist/
```

### Workflow de CD (Deploy)

`.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    needs: build  # aguarda CI passar

    steps:
    - uses: actions/checkout@v3

    - name: Build Docker image
      run: docker build -t usuario/meu-app:${{ github.sha }} .

    - name: Login to Docker Hub
      uses: docker/login-action@v2
      with:
        username: ${{ secrets.DOCKER_USERNAME }}
        password: ${{ secrets.DOCKER_PASSWORD }}

    - name: Push to Docker Hub
      run: docker push usuario/meu-app:${{ github.sha }}

    - name: Deploy to Kubernetes
      run: |
        kubectl set image deployment/meu-app \
          app=usuario/meu-app:${{ github.sha }}

    - name: Verify rollout
      run: kubectl rollout status deployment/meu-app
```

### Secrets e Environment Variables

```yaml
env:
  NODE_ENV: production
  
jobs:
  build:
    runs-on: ubuntu-latest
    environment: production  # environment com secrets
    
    steps:
    - name: Use secrets
      env:
        DB_PASSWORD: ${{ secrets.DB_PASSWORD }}
        API_KEY: ${{ secrets.API_KEY }}
      run: echo "Conectando ao banco..."
```

### Matriz de testes (testar múltiplas versões)

```yaml
jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node-version: [16, 18, 20]
        os: [ubuntu-latest, macos-latest, windows-latest]
    
    steps:
    - uses: actions/checkout@v3
    - uses: actions/setup-node@v3
      with:
        node-version: ${{ matrix.node-version }}
    - run: npm test
```

---

## 5. Pipeline CI/CD Completo (Exemplo)

```yaml
name: CI/CD Pipeline

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  # ============ CI ============
  ci:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - uses: actions/setup-node@v3
      with:
        node-version: '18'
    
    - run: npm install
    - run: npm run lint
    - run: npm test -- --coverage
    - run: npm run build
    
    - uses: actions/upload-artifact@v3
      with:
        name: coverage
        path: coverage/

  # ============ Build Docker ============
  docker-build:
    needs: ci
    runs-on: ubuntu-latest
    if: github.event_name == 'push'  # apenas em push
    
    steps:
    - uses: actions/checkout@v3
    
    - uses: docker/setup-buildx-action@v2
    
    - uses: docker/login-action@v2
      with:
        username: ${{ secrets.DOCKER_USERNAME }}
        password: ${{ secrets.DOCKER_PASSWORD }}
    
    - uses: docker/build-push-action@v4
      with:
        context: .
        push: true
        tags: usuario/meu-app:${{ github.sha }},usuario/meu-app:latest
        cache-from: type=gha
        cache-to: type=gha,mode=max

  # ============ Deploy ============
  deploy:
    needs: docker-build
    runs-on: ubuntu-latest
    if: github.event_name == 'push'
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Deploy to production
      env:
        KUBE_CONFIG: ${{ secrets.KUBE_CONFIG }}
      run: |
        mkdir -p $HOME/.kube
        echo "$KUBE_CONFIG" | base64 -d > $HOME/.kube/config
        kubectl set image deployment/meu-app \
          app=usuario/meu-app:${{ github.sha }} \
          -n production
        kubectl rollout status deployment/meu-app -n production
```

---

## 6. Monitoramento e Logging

### Ferramentas populares
- **Prometheus** (métricas).  
- **Grafana** (dashboards).  
- **ELK Stack** (logs: Elasticsearch, Logstash, Kibana).  
- **Jaeger** (tracing distribuído).  
- **Sentry** (error tracking).

### Exemplo: Prometheus + Grafana (docker-compose)

```yaml
version: '3.9'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - PROMETHEUS_ENABLED=true

  prometheus:
    image: prom/prometheus:latest
    volumes:
      - ./prometheus.yml:/etc/prometheus/prometheus.yml
    ports:
      - "9090:9090"
    command:
      - '--config.file=/etc/prometheus/prometheus.yml'

  grafana:
    image: grafana/grafana:latest
    ports:
      - "3001:3000"
    environment:
      - GF_SECURITY_ADMIN_PASSWORD=admin
    volumes:
      - grafana-storage:/var/lib/grafana

volumes:
  grafana-storage:
```

`prometheus.yml`:
```yaml
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: 'app'
    static_configs:
      - targets: ['localhost:3000']
```

---

## 7. Infrastructure as Code (IaC)

### Terraform (exemplo: AWS)

```hcl
# main.tf
provider "aws" {
  region = "us-east-1"
}

resource "aws_instance" "app" {
  ami           = "ami-0c55b159cbfafe1f0"
  instance_type = "t3.micro"
  
  tags = {
    Name = "meu-app"
  }
}

resource "aws_security_group" "app" {
  name = "app-sg"
  
  ingress {
    from_port   = 3000
    to_port     = 3000
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

output "instance_ip" {
  value = aws_instance.app.public_ip
}
```

Comandos:
```bash
terraform init
terraform plan
terraform apply
terraform destroy
```

---

## 8. Boas práticas DevOps

- ✅ **Automatize tudo**: testes, build, deploy.  
- ✅ **Versionamento**: código e infraestrutura.  
- ✅ **Imutabilidade**: containers e infra.  
- ✅ **Monitoramento**: logs, métricas, alertas.  
- ✅ **Segurança**: secrets, RBAC, scanning.  
- ✅ **Documentação**: runbooks, wikis.  
- ✅ **Feedback loops**: rápidos e frequentes.

---

## 9. Projeto Integrador (Portfólio)

### Ideias
1. **App multi-tier com Docker Compose**: frontend + backend + banco.  
2. **Pipeline CI/CD completo**: GitHub Actions → Docker Hub → Kubernetes.  
3. **IaC com Terraform**: provisionar infra na AWS/GCP/Azure.  
4. **Monitoramento end-to-end**: Prometheus + Grafana + ELK.

### Checklist
- ✅ Dockerfile e docker-compose.yml otimizados.  
- ✅ GitHub Actions CI/CD pipeline (lint, test, build, push, deploy).  
- ✅ Kubernetes manifests (Deployment, Service, ConfigMap).  
- ✅ Monitoramento (métricas e logs).  
- ✅ IaC (Terraform ou CloudFormation).  
- ✅ README com instruções claras.  
- ✅ GitHub com bom histórico de commits.

### Exemplo de estrutura
```
repo/
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── deploy.yml
├── k8s/
│   ├── deployment.yaml
│   ├── service.yaml
│   └── ingress.yaml
├── terraform/
│   ├── main.tf
│   ├── variables.tf
│   └── outputs.tf
├── docker-compose.yml
├── Dockerfile
├── package.json
└── README.md
```

---

## 10. Ferramentas essenciais

| Ferramenta | Uso |
|---|---|
| **Docker** | Containerização |
| **Docker Compose** | Orquestração local |
| **Kubernetes (K8s)** | Orquestração produção |
| **GitHub Actions** | CI/CD |
| **Terraform** | IaC |
| **Prometheus** | Métricas |
| **Grafana** | Dashboards |
| **ELK Stack** | Logs |
| **Helm** | Package manager K8s |
| **ArgoCD** | GitOps CD |

---

## Recursos úteis
- Docker: [docker.com](https://docker.com)  
- Kubernetes: [kubernetes.io](https://kubernetes.io)  
- GitHub Actions: [github.com/features/actions](https://github.com/features/actions)  
- Terraform: [terraform.io](https://terraform.io)  
- DevOps Roadmap: [roadmap.sh/devops](https://roadmap.sh/devops)

---

## Próximos passos
1. Domine Docker e Docker Compose.  
2. Construa pipeline CI/CD com GitHub Actions.  
3. Estude Kubernetes (minikube local).  
4. Explore IaC (Terraform).  
5. Publique projetos no GitHub.  
6. Estude para certificações: **CKA** (Kubernetes), **AWS DevOps Engineer**, **Terraform Associate**.

---

Arquivo: `engenharia-software-iii.md` — localização: faculdade/5-semestre/
