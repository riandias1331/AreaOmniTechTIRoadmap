# 🚀 Passo a passo Deploy em VM do Google Cloud (Compute Engine)

0  — 💳 Projeto GCP / custos / créditos
1  — 🖥️ Criar VM
2  — 🔐 Configurar SSH
3  — 🛡️ Segurança inicial
4  — 🔄 Atualizar sistema
5  — 🟢 Instalar Node.js
6  — 📦 Clonar GitHub
7  — 🔑 Configurar .env
8  — 🌐 Configurar 0.0.0.0
9  — 📥 npm install + teste
10 — 🔥 Configurar Firewall GCP
11 — 🧱 Configurar UFW
12 — ♻️ Escolher PM2 ou Docker
13 — ⚙️ PM2 (alternativa)
14 — 🐳 Instalar Docker
15 — 📄 Criar Dockerfile
16 — 🧩 Criar docker-compose.yml
17 — 🚀 Subir containers
18 — 🔄 restart: unless-stopped
19 — 🔌 Docker no boot
20 — 🌍 Frontend → Backend
21 — 🌐 Domínio + NGINX
22 — 🔒 HTTPS + Certbot
23 — 💾 Banco + Backup
24 — 📊 Logs + Monitoramento
25 — 🛡️ Segurança de produção
26 — 🤖 GitHub Actions / CI-CD
27 — 🔁 Deploy automático
28 — ☁️ Evolução para GKE/Kubernetes

0  → 💳 Projeto / custos
1  → 🖥️ VM
2  → 🔐 SSH
3  → 🛡️ Segurança
4  → 🔄 Update
5  → 🧰 Ferramentas
6  → 🟢 Node.js
7  → 📦 GitHub
8  → 🔐 Repositório privado
9  → 🔑 .env
10 → 🌐 0.0.0.0
11 → 📥 npm install
12 → 🧪 Teste
13 → 🔥 Firewall
14 → 🧱 UFW
15 → 🌍 IP público
16 → ♻️ PM2 ou Docker
17 → ⚙️ PM2
18 → 🐳 Docker
19 → 📄 Dockerfile
20 → 🧩 Docker Compose
21 → 🚀 Containers
22 → 🔄 Restart automático
23 → 🔌 Docker no boot
24 → 🌍 Frontend → Backend
25 → 🌐 Domínio
26 → 🔀 NGINX
27 → 🔒 HTTPS
28 → 💾 Banco
29 → 💾 Backup
30 → 📊 Logs
31 → 📈 Monitoramento
32 → 🛡️ Segurança final
33 → 🤖 GitHub Actions
34 → 🚀 CI/CD
35 → 🔁 Deploy automático
36 → ☁️ Kubernetes/GKE
37 → ⚖️ Load Balancer
38 → 🛡️ WAF/VPC/CDN
39 → 📊 Observabilidade
40 → 🏆 Arquitetura profissional


# 🚀 Deploy em VM do Google Cloud (Compute Engine)

Guia prático e consolidado para publicar uma API Node.js (ou um projeto MERN) em uma VM do Google Compute Engine. Cobre criação da VM, acesso SSH, configuração de node, PM2, Docker, firewall e boas práticas de produção.

**Nome sugerido para a VM:** `vm-node-api-gcp` (alternativas: `vm-node-api`, `gcp-vm-node-api`).

---

## 1️⃣ Por que usar VM e não Cloud Shell

| Item | Cloud Shell | VM (Compute Engine) |
|------|------------:|--------------------:|
| Persistência | ❌ Temporário | ✅ Permanente (24/7)
| IP público | ❌ Não | ✅ Sim
| PM2 / Docker | ❌ Não persiste | ✅ Funciona após reboot
| Produção | ❌ Nunca | ✅ Sim


> Cloud Shell é apenas para testes rápidos. Deploy real sempre deve ser feito em uma **VM**.


---

## 2️⃣ Criando a VM (Compute Engine)

Console → Compute Engine → VM Instances → Create Instance

Recomendações:
- Name: `vm-node-api-gcp`
- Region/Zone: `us-central1-c` (ou próximo a você)
- Machine type: `e2-micro` (teste) / `e2-small` (produção leve)
- Boot disk: Ubuntu 22.04 LTS ou Debian 12 (não usar versão minimal)
- Firewall: marque `Allow HTTP traffic` e `Allow HTTPS traffic`

Desative `OS Login` se precisar de sudo local.

#
| Campo         | Valor                                   |
| ------------- | --------------------------------------- |
| Name          | `vm-node-api`                           |
| Region / Zone | `us-central1-c` (ou mais próxima)       |
| Machine type  | `e2-micro` (tier gratuito, se elegível) |
| Boot disk     | Ubuntu 22.04 LTS ou Debian 12           |
| Firewall      | ✅ Allow HTTP / HTTPS                    |

🔹 Desative **OS Login** se aparecer (para garantir `sudo` completo). Ou não use a versão minimal

Clique em **Create**.
---

## 3️⃣ Acessando a VM via SSH

Escolha o método que preferir — do mais simples ao profissional. Não apague nada: as três abordagens abaixo são complementares.

---

### Método rápido — Console da GCP (recomendado para iniciantes)

- Vá em: Google Cloud Console → Compute Engine → VM instances
- Clique no botão azul **SSH** ao lado da sua VM

Isso abre um terminal no navegador já autenticado — pronto, você está dentro da VM.

---

### Gerar e configurar chave SSH (Git Bash / PowerShell / Terminal)

A. No seu terminal local gere a chave (se ainda não tiver):

```bash
ssh-keygen -t rsa -f ~/.ssh/gcp-key -C "rian"
eval $(ssh-agent -s)
ssh-add ~/.ssh/gcp-key
```

B. Copie a chave pública:

```bash
cat ~/.ssh/gcp-key.pub
# copie todo o conteúdo exibido
```

C. Cole no Console GCP:

Google Cloud → Compute Engine → Instância → Editar → Chaves SSH → Adicionar item → cole o conteúdo

D. Conectar via terminal:

```bash
ssh -i ~/.ssh/gcp-key rian@EXTERNAL_IP
# Exemplo:
ssh -i ~/.ssh/gcp-key rian@34.123.45.67
```

> Dica: substitua `rian` pelo seu usuário e `EXTERNAL_IP` pelo IP da VM.

---

### Método profissional — VS Code / Remote-SSH (fluxo recomendado para desenvolvimento)

1. Instale a extensão **Remote - SSH** no VS Code.
2. Pressione `Ctrl+Shift+P` → `Remote-SSH: Add New SSH Host`.
3. Adicione a entrada:

```
ssh -i ~/.ssh/gcp-key rian@EXTERNAL_IP
```

4. Then: `Remote-SSH: Connect to Host` → escolha `rian@EXTERNAL_IP`.

O VS Code abrirá uma janela remota conectada à VM — edite arquivos e rode comandos como se fosse local.

---

### Informações úteis (onde encontrar no Console)

- External IP: Compute Engine → VM Instances → coluna External IP
- Username: geralmente seu login (cheque o metadata ou a conta usada)
- Zone: ex: `us-central1-a` (necessário para `gcloud compute ssh`)

---

### Alternativa: usar o `gcloud` (SDK)

Se tiver o SDK instalado localmente:

```bash
gcloud compute ssh rian@vm-name --zone=us-central1-a
```

Ele usa sua conta Google automaticamente — útil para automação e scripts.

---

### Segurança — boas práticas rápidas

| Dica | Explicação |
|------|-----------|
| 🔑 Use chaves SSH | Muito mais seguro que senha |
| 🚫 Evite deixar 22 aberto | Restringir ao seu IP quando possível |
| 🕒 Remova chaves antigas | Reduza vetores de acesso |
| 💾 Backup da chave privada | Perder a chave = perder acesso |

---

---



## 4️⃣ Preparando o sistema (comandos principais)

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y git curl build-essential nano ca-certificates


# git
# sudo apt install -y git nano curl wget build-essential ca-certificates
sudo apt install -y git curl build-essential
git --version

# Node 
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

node -v && npm -v
```

git --version
node -v && npm -v

---

## 5️⃣ Clonando o projeto

```bash
git clone https://github.com/riandias1331/vm-projectGcp-apirest.git
cd vm-projectGcp-apirest
```


--- 
rode ls 
---


> Quando fizer alterações, rode git pull ou git pull origin master.


🔐 Repositório privado? Use **SSH key** ou **GitHub Token (PAT)**.
se não tiver login, Apague a pasta atual e clone de novo:
bash

# Volte para a pasta pai
cd ~

# Apague a pasta TechShop
rm -rf TechShop

# Clone o repositório novamente
git clone https://github.com/riandias1331/TechShop.git

# Entre na pasta
cd TechShop



---
---

## 6️⃣ Variáveis de ambiente

```bash
nano .env
```

Exemplo mínimo:

```
PORT=3000
MONGO_URI=mongodb://usuario:senha@host:27017/meubanco
NODE_ENV=production
```

Proteja o `.env` com permissões restritas ou use Secret Manager.

---

## 7️⃣ Ajuste obrigatório: ouvir em 0.0.0.0

No arquivo principal (`src/server.js` ou `server.js`) troque `app.listen(port)` por:

```js
app.listen(process.env.PORT || 3000, '0.0.0.0', () => {
  console.log(`Server running on ${process.env.PORT || 3000}`);
});
```

`localhost` aceita só conexões locais; `0.0.0.0` permite acesso externo.

---

## 🔒 Firewall e UFW

No Console GCP: VPC Network → Firewall → Create rule

Exemplo (porta 3000):
- Name: `allow-node-3000`
- Targets: All instances (ou tags específicas)
- Source IP ranges: `0.0.0.0/0` (restrinja se possível)
- Protocols and ports: `tcp:3000`   // 3000, 5000

Na VM (opcional): configurar UFW

```bash
sudo apt install -y ufw
sudo ufw allow OpenSSH
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw allow 3000/tcp
sudo ufw enable
```

---

## 1️⃣1️⃣ Liberando a porta no Firewall

Caminho:
**VPC Network → Firewall → Create rule**

| Campo            | Valor           |
| ---------------- | --------------- |
| Name             | allow-node-3000 |
| Targets          | All instances   |
| Source IP ranges | 0.0.0.0/0       |
| Protocols        | TCP:3000        |


3000, 3333, 5000, 5173..... pode colocar vários usando a vírgula
3000,5000,5173,5174,3333,4000,4173

---

## 8️⃣ Teste local na VM

```bash
npm install
nano .env (ctrl o + enter + crtl x para sair)
npm start # ou node src/server.js
curl http://0.0.0.0:3000/health
```

No navegador: `http://IP_EXTERNO:3000` (ver seção Firewall abaixo).


## Frontend
# .env (desenvolvimento)
VITE_API_URL=http://localhost:4000

# .env.production (produção - não comitar no GitHub)
VITE_API_URL=http://3.137.92.46:4000

# .env (desenvolvimento)
VITE_API_URL=http://localhost:3333

# .env.production (produção - não comitar no GitHub)
# VITE_API_URL=http://3.137.92.46:4000

---

## 9️⃣ Rodando com PM2 (opção sem Docker)

```bash
sudo npm install -g pm2
pm2 start src/server.js --name vm-node-api
pm2.save || true
pm2 save
pm2 startup
# execute o comando que o pm2 startup retornar (colar e rodar)
```

Comandos úteis: `pm2 list`, `pm2 logs vm-node-api`, `pm2 restart vm-node-api`.

Nota: após reboot, o comando que o `pm2 startup` retornar precisa ser executado uma vez.

---

## 🔥 Docker (recomendado para produção)

Instalar Docker na VM (Ubuntu / Debian):   na raiz (exe: riancloudgcp@instance-20260312-000113:~$)

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y ca-certificates curl gnupg lsb-release
sudo mkdir -p /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin
sudo systemctl enable --now docker
sudo usermod -aG docker $USER
newgrp docker
docker run --rm hello-worl
docker --version

---

```

Exemplo de `Dockerfile` para Node.js:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["npm","start"]
```

Exemplo `docker-compose.yml`:

```yaml
version: '3.9'
services:
  api:
    build: .
    ports:
      - "3000:3000"
    env_file:
      - .env
    restart: unless-stopped
```

Rodar:

```bash
docker compose down -v
docker compose up --build
```


Observação: não é necessário usar `pm2` dentro do container quando cada container executa um único processo.

---

# Este comando faz o Docker iniciar automaticamente ao ligar a VM
sudo systemctl enable docker

# Verifique se está configurado corretamente
sudo systemctl is-enabled docker  # Deve retornar: "enabled"

# Execute na sua VM a
sudo systemctl enable docker && \
docker compose down  && \
docker compose up -d --build && \
echo "✅ Docker habilitado no boot e containers iniciados" && \
echo "🔍 Verificando status:" && \
sleep 3 && \
docker compose ps

## Diferença entre unless-stopped vs always
Política	Comportamento	Quando usar
-unless-stopped	Reinicia sempre, exceto se você parar manualmente com docker stop	✅ RECOMENDADO - Mais controle
-always	Reinicia SEMPRE, mesmo após docker stop	Use apenas para serviços críticos
-on-failure	Só reinicia se sair com erro (código ≠ 0)	Para debugging
-no	Nunca reinicia (padrão)	Apenas desenvolvimento
Para produção, use unless-stopped.

sudo systemctl enable docker  # Configura Docker para iniciar no boot
docker compose up -d          # Inicia os containers em background
---

> Atenção: aperte D para detach e 'liberar o terminal'

---

quando parar a instância, rodar:

cd ~/TechShop
docker compose up -d

---

fazer subir automaticamente ao ligar a VM (RECOMENDADO)
Usar restart: unless-stopped no docker-compose.yml

No seu docker-compose.yml, em cada serviço, adicione:

services:
  backend:
    restart: unless-stopped

  frontend:
    restart: unless-stopped

  postgres:
    restart: unless-stopped


Exemplo completo (trecho):

services:
  postgres:
    image: postgres:15
    restart: unless-stopped

  backend:
    build: ./back
    restart: unless-stopped
    depends_on:
      - postgres

  frontend:
    build: ./front/react-auth-app
    restart: unless-stopped




## HTTPS (NGINX + Certbot)

Instalar NGINX e Certbot, depois usar Certbot para emitir certs:

```bash
sudo apt install -y nginx certbot python3-certbot-nginx
sudo certbot --nginx -d example.com -d www.example.com
```

Usar NGINX como reverse-proxy para o backend (proxy_pass para `http://127.0.0.1:3000`).

---

## Backup, monitoramento e segurança

- Backups: `mongodump` para Mongo local ou usar MongoDB Atlas.
- Logs: usar `pm2 logs` (sem-Docker) ou enviar logs para Cloud Logging.
- Monitoramento: Cloud Monitoring, Prometheus+Grafana ou SaaS.
- Segurança: SSH keys, desabilitar senha, `fail2ban`, atualizar sistema, não rodar Node como root.

---

## CI/CD (exemplo rápido GitHub Actions)

Workflow simples que builda e publica uma imagem Docker:

```yaml
name: Build and Push
on: [push]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Build Docker image
        run: |
          docker build -t youruser/yourapp:latest .
      - name: Push
        uses: docker/login-action@v2
        with:
          username: ${{ secrets.DOCKERHUB_USER }}
          password: ${{ secrets.DOCKERHUB_TOKEN }}
      - run: docker push youruser/yourapp:latest
```

No final do job você pode executar um `ssh` para a VM e rodar `docker pull` + `docker compose up -d --build`.

---


## . Próximos passos / roadmap (futuros)
- Dockerize completamente backend e frontend.
- Criar `docker-compose` de produção e secrets com `env_file`/Vault.
- Migrar para Kubernetes (GKE) + Helm.
- Usar Load Balancer HTTP(S) e certificados gerenciados.
- Implementar CI/CD com deploy automatizado (Cloud Build / ArgoCD / GitHub Actions).
- Monitoramento: Prometheus + Grafana + alerting.
- Implementar WAF, CDN (Cloud CDN), e políticas de rede (VPC) para segurança.


---

## Resumo rápido (copiar e colar na VM)

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y git curl build-essential
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

git clone https://github.com/riandias1331/vm-projectGcp-apirest.git
cd vm-projectGcp-apirest
nano .env
npm install

# opção 1 - PM2
sudo npm install -g pm2
pm2 start src/server.js --name vm-node-api
pm2 save
pm2 startup

# opção 2 - Docker
docker compose up -d --build
```

---

## Próximos passos que posso fazer por você

- Gerar `Dockerfile` e `docker-compose.yml` prontos para o repositório
- Criar workflow do GitHub Actions para build+deploy
- Gerar playbook NGINX + Certbot para domínio real

Diga qual desses você quer que eu gere primeiro.






