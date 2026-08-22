# 🚀 Deploy em VM do Google Cloud (Compute Engine)

Guia prático e consolidado para publicar uma API Node.js (ou um projeto MERN) em uma VM do Google Compute Engine. Cobre criação da VM, acesso SSH, configuração de node, PM2, Docker, firewall e boas práticas de produção.

**Nome sugerido para a VM:** `vm-node-api-gcp` (alternativas: `vm-node-api`, `gcp-vm-node-api`).

---

## 1️⃣  Por que usar EC2 e não CloudShell/AWS Cloud9
Item	CloudShell / Cloud9	EC2 (Instância)
Persistência 24/7	❌ Temporário/Sessão	✅ Permanente
IP público fixo	❌ Não	✅ Sim (com Elastic IP)
PM2 / Docker	❌ Não persiste após sessão	✅ Sobrevive a reboot
Custo para produção	❌ Modelo de sessão	✅ Previsível (por hora)
Controle total	❌ Limitado	✅ Root/Sudo completo
AWS CloudShell e Cloud9 são para testes rápidos e desenvolvimento. Deploy real sempre deve ser feito em uma Instância EC2.


> Cloud Shell é apenas para testes rápidos. Deploy real sempre deve ser feito em uma **VM**.


---

## 2️⃣ Criando a Instância EC2

Console → EC2 Dashboard → Launch Instance

Recomendações rápidas:
- **Name:** `ec2-node-api`
- **AMI (Boot):** `Ubuntu Server 22.04 LTS (HVM)` (recomendado)
  - Alternativa: `Amazon Linux 2023` (otimizado para AWS)
- **Instance type:** `t2.micro` (teste / Free Tier) ou `t3.small` (produção leve)
- **Key pair:** crie `ec2-node-api-key` (RSA). Baixe o `.pem` (Mac/Linux) ou converta para `.ppk` para PuTTY/Windows.
- **Network:** VPC `default`, Subnet: qualquer disponível, **Auto-assign Public IP:** Enable
- **Security Group:** permitir SSH (preferencialmente `My IP`), HTTP/HTTPS (0.0.0.0/0) e **Custom TCP 3000** (0.0.0.0/0) para sua API — restrinja o SSH quando possível
- **Storage:** 8 GiB (teste / Free Tier) — 30 GiB para produção; **Volume Type:** `gp3`

Resumo em tabela:

| Campo | Valor |
| ----- | ----- |
| Name | `ec2-node-api` |
| AMI | `Ubuntu Server 22.04 LTS (HVM)` |
| Instance type | `t2.micro` (teste) / `t3.small` (produção leve) |
| Key pair | `ec2-node-api-key` — baixe o arquivo `.pem` (salve em local seguro) |
| Network | VPC: `default`; Public IP: Enabled |
| Security Group | SSH (My IP), HTTP, HTTPS, TCP:3000 |
| Storage | 8–30 GiB, `gp3` |

Observações rápidas:
- Salve o `.pem` em local seguro — sem ele você perde acesso.
- Para Windows: converta `.pem` para `.ppk` com PuTTYgen se usar PuTTY.
- Evite abrir SSH para `0.0.0.0/0` em produção; prefira seu IP.

Passo final: clique em **Launch Instance** e confirme usando o par de chaves criado.

## 3️⃣ Acessando a VM via SSH

Escolha o método que preferir — do mais simples ao profissional. Não apague nada: as três abordagens abaixo são complementares.

---

### Método rápido — Console da GCP (recomendado para iniciantes)

- Vá em: Google Cloud Console → Compute Engine → VM instances
- Clique no botão azul **SSH** ao lado da sua VM

Isso abre um terminal no navegador já autenticado — pronto, você está dentro da VM.

---

# ☁️ Guia de Acesso SSH à AWS EC2 (Windows)

Este guia descreve o processo de configuração de permissões e conexão via SSH em instâncias AWS utilizando o PowerShell.

## 1. O Problema das Permissões
O protocolo SSH exige que a chave privada (`.pem`) seja protegida. No Linux, usa-se `chmod 400`. No Windows, precisamos remover a herança de permissões e dar acesso exclusivo ao seu usuário.

## 2. Configurando o Arquivo de Chave (.pem)
Execute os comandos abaixo na pasta onde a chave está localizada:

<!-- ```powershell -->

# 1. Redefine as permissões do arquivo
icacls.exe "Aws-key-ssh.pem" /reset

# 2. Concede permissão de leitura apenas ao seu usuário atual
icacls.exe "Aws-key-ssh.pem" /grant:r "$($env:USERNAME):(R)"

# 3. Remove a herança de permissões de outros usuários/grupos
icacls.exe "Aws-key-ssh.pem" /inheritance:r

ssh -i "Aws-key-ssh.pem" ubuntu@ec2-3-136-155-17.us-east-2.compute.amazonaws.com

## Reconectar-se
PowerShell# conectar-aws.ps1
### copie
        $keyPath = "E:\USER\Documents\RIANMG\AreaTI\learn\AreaOmniTechTIRoadmap\AreaOmniTechTI\cloud\aws\Aws-key-ssh.pem"
        $instance = "ubuntu@ec2-18.223.121.246.us-east-2.compute.amazonaws.com"
# o ip muda se não deixar estático
        # Ajusta permissões (só precisa rodar uma vez, mas é seguro repetir)
        icacls.exe $keyPath /reset
        icacls.exe $keyPath /grant:r "$($env:USERNAME):(R)"
        icacls.exe $keyPath /inheritance:r

        # Conecta com SSH (usa OpenSSH do Windows)
        ssh -i $keyPath $instance


        # parte2
        $keyPath = "E:\USER\Documents\RIANMG\AreaTI\learn\AreaOmniTechTIRoadmap\AreaOmniTechTI\cloud\aws\Aws-key-ssh.pem"
        $instance = "ubuntu@18.191.248.160"   # <--- IP novo aqui (sem o DNS antigo)

        # Ajusta permissões
        icacls.exe $keyPath /reset
        icacls.exe $keyPath /grant:r "$($env:USERNAME):(R)"
        icacls.exe $keyPath /inheritance:r

        # Conecta
        ssh -i $keyPath $instance
        
## copie


# 4. Comandos Iniciais no Servidor (Ubuntu)
Uma vez dentro do servidor, é boa prática realizar a manutenção inicial:

Atualizar pacotes: sudo apt update && sudo apt upgrade -y

Verificar hardware: htop ou free -m

Sair da instância: exit



# LInux
# Navegue até a pasta da chave
cd /caminho/para/sua/chave

# Altera a permissão para que apenas o seu usuário possa ler
chmod 400 "Aws-key-ssh.pem"

# Conecta normalmente
ssh -i "Aws-key-ssh.pem" ubuntu@seu-ip-da-aws.amazonaws.com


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
- Protocols and ports: `tcp:3000`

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

## 1️⃣1️⃣ Configurar Security Group (Firewall da AWS)

No Console AWS EC2:
Vá para Security Groups
Encontre o security group da sua instância
Clique em Edit inbound rules

**VPC Network → Firewall → Create rule**

| Campo            | Valor           |
| ---------------- | --------------- |
| Tipo             | Custom TCP      |
| Porta            | 3000            |
| Origem           | 0.0.0.0/0 ou ip |
| Protocols        | TCP:3000        | -->
 


# Instalar e configurar UFW (firewall do sistema)
sudo apt install -y ufw
sudo ufw allow OpenSSH
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw allow 3000/tcp
sudo ufw --force enable
sudo ufw status



---

## 8️⃣ Teste local no ec2

```bash
npm install
nano .env (ctrl o + enter + crtl x para sair)
npm start # ou node src/server.js
curl http://0.0.0.0:3000/health
```

No navegador: `http://IP_EXTERNO:3000` (ver seção Firewall abaixo).

---


# .env (desenvolvimento)
VITE_API_URL=http://localhost:4000

# .env.production (produção - não comitar no GitHub)
VITE_API_URL=http://3.137.92.46:4000

# .env (desenvolvimento)
VITE_API_URL=http://localhost:3333

# .env.production (produção - não comitar no GitHub)
# VITE_API_URL=http://3.137.92.46:4000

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

Instalar Docker na VM (Ubuntu / Debian):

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
docker run --rm hello-world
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

>se reiniciar:  docker compose up -d    Sempre que reiniciar a VM.	Sobe os containers existentes em segundo plano


Observação: não é necessário usar `pm2` dentro do container quando cada container executa um único processo.

---

# Este comando faz o Docker iniciar automaticamente ao ligar a VM
Se você não quer ter que digitar esse comando toda vez que reiniciar a VM, adicione a instrução restart: always ou restart: unless-stopped para cada serviço dentro do seu arquivo docker-compose.yml.
restart: unless-stopped


# Este comando faz o Docker iniciar automaticamente ao ligar a VM
sudo systemctl enable docker

# Verifique se está configurado corretamente
sudo systemctl is-enabled docker  # Deve retornar: "enabled"

# Execute na sua VM após instalar o Docker:
sudo systemctl enable docker && \
docker compose down && \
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






