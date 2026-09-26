🚀 Deploy completo de uma API Node.js/MERN em VM — Google Cloud
0 — 💳 Criar conta/projeto e verificar custos ou créditos gratuitos

Antes de criar qualquer VM:

Entrar no Google Cloud.
Criar/selecionar o projeto.
Verificar se existe crédito gratuito/promocional disponível.
Conferir se o Compute Engine está habilitado.
Verificar a região/zona que será utilizada.
Entender que uma VM ligada continuamente pode gerar cobrança dependendo da configuração e da elegibilidade do projeto.

Objetivo: deixar o ambiente GCP preparado antes de criar a infraestrutura.

1 — 🖥️ Criar a VM no Google Compute Engine

Acesse:

Google Cloud Console → Compute Engine → VM instances → Create Instance

Configuração sugerida pelo material:

Configuração	Valor
Nome	vm-node-api-gcp
Região/zona	us-central1-c ou uma próxima
Máquina	e2-micro para teste / e2-small para produção leve
Sistema	Ubuntu 22.04 LTS ou Debian 12
Firewall	Allow HTTP + Allow HTTPS

O próprio material recomenda o nome vm-node-api-gcp e apresenta e2-micro como opção de teste/tier gratuito quando elegível.

Objetivo: criar o servidor Linux que ficará responsável por executar sua aplicação.

2 — 🔐 Configurar o acesso SSH à VM

Depois que a VM estiver criada, você precisa conseguir entrar nela.

Existem três formas principais no material:

2.1 — SSH pelo navegador

No Compute Engine:

VM Instances → sua VM → SSH

É a maneira mais simples para começar.

2.2 — SSH pelo terminal

Criar uma chave:

ssh-keygen -t rsa -f ~/.ssh/gcp-key -C "rian"

eval $(ssh-agent -s)

ssh-add ~/.ssh/gcp-key

Depois:

cat ~/.ssh/gcp-key.pub

Adicionar a chave pública na configuração da VM e conectar:

ssh -i ~/.ssh/gcp-key rian@EXTERNAL_IP

Exemplo:

ssh -i ~/.ssh/gcp-key rian@34.123.45.67
2.3 — VS Code Remote SSH

Instalar:

Remote - SSH

Depois:

Ctrl + Shift + P

→ Remote-SSH: Add New SSH Host

E utilizar:

ssh -i ~/.ssh/gcp-key rian@EXTERNAL_IP

Objetivo: conseguir administrar a VM de forma segura e, se quiser, trabalhar nela diretamente pelo VS Code.

3 — 🛡️ Fazer a configuração inicial de segurança

Antes de colocar a aplicação no ar, prepare o sistema.

Boas práticas indicadas no material:

utilizar chaves SSH;
evitar senha para SSH;
restringir a porta 22 quando possível;
remover chaves antigas;
manter backup da chave privada;
não executar Node como root;
manter o sistema atualizado.

A ideia é:

Internet → VM → aplicação

sem deixar portas e formas de acesso desnecessárias expostas.

4 — 🔄 Atualizar o Ubuntu/Debian e instalar ferramentas básicas

Dentro da VM:

sudo apt update && sudo apt upgrade -y

Instalar ferramentas:

sudo apt install -y git curl build-essential nano ca-certificates

Verificar Git:

git --version

Objetivo: preparar o sistema operacional para receber o projeto.

5 — 🟢 Instalar o Node.js e o npm

O material utiliza Node.js através do NodeSource.

curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -

Depois:

sudo apt install -y nodejs

Verificar:

node -v
npm -v

Agora a VM possui o ambiente necessário para executar sua API Node.js.

6 — 📦 Clonar o projeto do GitHub

Agora você traz seu código para dentro da VM.

Exemplo:

git clone https://github.com/riandias1331/vm-projectGcp-apirest.git

Entrar na pasta:

cd vm-projectGcp-apirest

Verificar arquivos:

ls

Quando houver novas alterações no GitHub:

git pull

ou:

git pull origin master

Se o repositório for privado, será necessário autenticar utilizando SSH ou token/PAT.

7 — 🔑 Configurar as variáveis de ambiente

Na raiz do projeto:

nano .env

Exemplo:

PORT=3000
MONGO_URI=mongodb://usuario:senha@host:27017/meubanco
NODE_ENV=production

O .env deve conter informações sensíveis e não deve ser enviado para o GitHub.

Para ambientes mais avançados, o material também cita o uso de Secret Manager.

8 — 🌐 Fazer a aplicação ouvir em 0.0.0.0

Esse é um detalhe extremamente importante.

No servidor Node:

app.listen(process.env.PORT || 3000, '0.0.0.0', () => {
    console.log(`Server running on ${process.env.PORT || 3000}`);
});
Por quê?

localhost/127.0.0.1 aceita conexões apenas localmente.

0.0.0.0 permite que a aplicação receba conexões externas, desde que o firewall também permita a porta.

O material destaca exatamente essa diferença.

9 — 📥 Instalar as dependências e testar a aplicação

Dentro da pasta do projeto:

npm install

Depois:

npm start

ou:

node src/server.js

Testar dentro da própria VM:

curl http://0.0.0.0:3000/health

Se existir uma rota /health, você deverá receber a resposta correspondente.

Objetivo: confirmar que a aplicação funciona antes de colocá-la definitivamente em produção.

10 — 🔥 Liberar a porta da aplicação no firewall da Google Cloud

Agora vem uma parte fundamental.

No Google Cloud:

VPC Network → Firewall → Create rule

Exemplo:

Name: allow-node-3000
Targets: All instances
Source IP ranges: 0.0.0.0/0
Protocols and ports: tcp:3000

O material também cita portas como:

3000
3333
5000
5173
5174
4000
4173

É possível informar múltiplas portas conforme a configuração do projeto.

⚠️ Segurança

0.0.0.0/0 significa que a porta fica acessível de qualquer endereço IPv4.

Para produção, quando possível, é melhor restringir a origem ou evitar expor diretamente a porta da aplicação, utilizando posteriormente NGINX + HTTPS.

11 — 🧱 Configurar o UFW dentro da VM

Opcionalmente:

sudo apt install -y ufw

Liberar SSH:

sudo ufw allow OpenSSH

HTTP:

sudo ufw allow 80/tcp

HTTPS:

sudo ufw allow 443/tcp

Porta da aplicação, se realmente precisar:

sudo ufw allow 3000/tcp

Ativar:

sudo ufw enable

Agora existem duas camadas relevantes:

Internet
   ↓
Google Cloud Firewall
   ↓
UFW
   ↓
Aplicação
12 — ♻️ Escolher como manter a aplicação rodando

Agora você chega a uma decisão importante.

Existem duas abordagens apresentadas no material:

Opção A — PM2

Mais simples:

VM
 ↓
Node.js
 ↓
PM2
 ↓
API
Opção B — Docker

Mais estruturada para produção:

VM
 ↓
Docker
 ↓
Container
 ↓
Node.js
 ↓
API

Se o objetivo é aprender deploy profissional, eu manteria os dois no seu material, mas trataria Docker como o fluxo principal.

13 — ⚙️ Configurar PM2 — alternativa sem Docker

Instalar:

sudo npm install -g pm2

Executar:

pm2 start src/server.js --name vm-node-api

Salvar:

pm2 save

Configurar inicialização automática:

pm2 startup

O PM2 fornecerá um comando.

Execute o comando retornado.

Ver processos:

pm2 list

Ver logs:

pm2 logs vm-node-api

Reiniciar:

pm2 restart vm-node-api

O material indica que, depois do pm2 startup, o comando retornado precisa ser executado uma vez para configurar a inicialização após reboot.

14 — 🐳 Instalar Docker na VM

Para o fluxo Docker:

sudo apt update && sudo apt upgrade -y

Dependências:

sudo apt install -y ca-certificates curl gnupg lsb-release

Criar keyring:

sudo mkdir -p /etc/apt/keyrings

Adicionar chave:

curl -fsSL https://download.docker.com/linux/ubuntu/gpg | \
sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg

Adicionar repositório:

echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | \
sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

Atualizar:

sudo apt update

Instalar:

sudo apt install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin

Ativar:

sudo systemctl enable --now docker

Adicionar seu usuário ao grupo Docker:

sudo usermod -aG docker $USER

Aplicar:

newgrp docker

Testar:

docker run --rm hello-world

Verificar:

docker --version

Esses são os passos de instalação apresentados no material.

15 — 📄 Criar o Dockerfile

Na raiz do projeto:

FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install --production

COPY . .

EXPOSE 3000

CMD ["npm","start"]

O Dockerfile descreve como transformar seu projeto Node.js em uma imagem Docker.

Fluxo:

Código
 ↓
Dockerfile
 ↓
Docker Image
 ↓
Container
 ↓
Aplicação
16 — 🧩 Criar o docker-compose.yml

Exemplo básico:

version: '3.9'

services:
  api:
    build: .
    ports:
      - "3000:3000"
    env_file:
      - .env
    restart: unless-stopped

O Compose facilita administrar os serviços da aplicação.

Em um projeto maior, você pode ter:

postgres
backend
frontend

ou:

mongodb
backend
frontend
17 — 🚀 Subir os containers

Na raiz do projeto:

docker compose up --build

Para executar em segundo plano:

docker compose up -d --build

Ver containers:

docker compose ps

Parar:

docker compose down

O material também mostra:

docker compose down -v

mas atenção: -v pode remover volumes associados ao Compose. Portanto, não deve ser usado casualmente quando houver dados persistentes.

18 — 🔄 Configurar reinicialização automática dos containers

No docker-compose.yml:

restart: unless-stopped

Exemplo:

services:

  backend:
    build: ./back
    restart: unless-stopped

  frontend:
    build: ./front/react-auth-app
    restart: unless-stopped

  postgres:
    image: postgres:15
    restart: unless-stopped

Com isso, os containers podem voltar automaticamente depois que o Docker/VM reiniciar.

O material recomenda unless-stopped para produção por oferecer controle maior do que always.

19 — 🔌 Garantir que o Docker inicia junto com a VM

Ativar:

sudo systemctl enable docker

Verificar:

sudo systemctl is-enabled docker

O resultado esperado:

enabled

Depois:

docker compose up -d

A ideia completa fica:

VM liga
   ↓
Docker inicia
   ↓
Containers reiniciam
   ↓
Backend sobe
   ↓
Frontend sobe
   ↓
Aplicação disponível
20 — 🌍 Configurar Frontend → Backend

No desenvolvimento:

VITE_API_URL=http://localhost:4000

Em produção, utilizar o endereço público correspondente à API, conforme a configuração do projeto.

Por exemplo:

VITE_API_URL=http://IP_DA_VM:4000

O material apresenta exemplos de VITE_API_URL apontando para o IP externo da VM.

21 — 🌐 Configurar domínio e NGINX

Depois que a aplicação estiver funcionando pelo IP:

http://IP_DA_VM:3000

o próximo passo profissional é colocar um domínio.

Arquitetura:

Usuário
   ↓
https://seudominio.com
   ↓
NGINX
   ↓
Backend Node.js
   ↓
Porta 3000

Instalar:

sudo apt install -y nginx certbot python3-certbot-nginx

O material utiliza:

sudo certbot --nginx -d example.com -d www.example.com

O NGINX funciona como reverse proxy, encaminhando as requisições para algo como:

http://127.0.0.1:3000

22 — 🔒 Ativar HTTPS com Certbot

Com domínio apontando para a VM:

Usuário
   ↓
HTTPS
   ↓
NGINX
   ↓
Certificado SSL/TLS
   ↓
Backend

O Certbot automatiza a emissão/configuração do certificado no NGINX.

Resultado:

❌ http://seudominio.com

✅ https://seudominio.com

23 — 💾 Configurar banco de dados e backups

Se utilizar MongoDB local:

VM
 ├── Backend
 └── MongoDB

O material cita mongodump para backup.

Outra possibilidade:

VM
 ↓
Backend
 ↓
MongoDB Atlas

Nesse modelo, o banco fica fora da VM.

O material também cita MongoDB Atlas como alternativa.

24 — 📊 Configurar logs e monitoramento

Você precisa saber:

se a aplicação está funcionando;
se o container caiu;
se existem erros;
quanto de CPU está sendo utilizado;
quanto de memória está sendo utilizado;
se a VM está saudável.

Opções citadas no material:

Sem Docker
pm2 logs
Google Cloud

Cloud Logging / Cloud Monitoring

Stack própria
Prometheus
+
Grafana
25 — 🛡️ Reforçar a segurança da produção

Checklist:

☐ SSH utilizando chave
☐ Evitar senha SSH
☐ Restringir porta 22
☐ Atualizar sistema
☐ Não executar Node como root
☐ Proteger .env
☐ Não colocar secrets no GitHub
☐ Firewall configurado
☐ HTTPS
☐ Backup
☐ Logs
☐ Monitoramento

Esses pontos aparecem no bloco de segurança e monitoramento do material.

26 — 🤖 Configurar CI/CD com GitHub Actions

Depois de dominar o deploy manual, automatize.

Fluxo:

Você
 ↓
git push
 ↓
GitHub
 ↓
GitHub Actions
 ↓
Build
 ↓
Docker Image
 ↓
Registry
 ↓
VM
 ↓
docker pull
 ↓
docker compose up -d

O material apresenta um workflow que faz:

checkout do código;
build da imagem;
login no Docker Hub;
push da imagem;
posteriormente, SSH na VM;
docker pull;
atualização dos containers.
27 — 🔁 Criar o ciclo profissional de deploy

Depois do CI/CD, seu processo deixa de ser:

Alterar código
↓
Entrar na VM
↓
git pull
↓
npm install
↓
reiniciar

e passa a ser:

Alterar código
        ↓
git commit
        ↓
git push
        ↓
GitHub Actions
        ↓
Build
        ↓
Docker Image
        ↓
Registry
        ↓
VM
        ↓
Pull da nova imagem
        ↓
Docker Compose
        ↓
Nova versão em produção

Esse é o ponto em que você começa a sair de um deploy manual para um fluxo de DevOps/CI/CD.

28 — 🧠 Evoluir para uma arquitetura mais profissional

O próprio material coloca como próximos passos:

VM
 ↓
Docker
 ↓
Docker Compose
 ↓
NGINX
 ↓
HTTPS
 ↓
CI/CD

Depois:

Google Cloud
      ↓
     GKE
      ↓
 Kubernetes
      ↓
    Helm

Também são citados:

Load Balancer HTTP(S);
certificados gerenciados;
Cloud Build;
ArgoCD;
GitHub Actions;
Prometheus;
Grafana;
WAF;
Cloud CDN;
políticas de rede/VPC.
🏆 MAPA FINAL — DO ZERO ATÉ PRODUÇÃO

Se você quiser decorar a ordem, é esta:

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
🎯 A arquitetura que você deve ter na cabeça
                    ☁️ GOOGLE CLOUD
                          │
                          ▼
                  ┌───────────────┐
                  │       VM      │
                  │ Compute Engine│
                  └───────┬───────┘
                          │
                          ▼
                     ┌─────────┐
                     │ Docker  │
                     └────┬────┘
                          │
             ┌────────────┼────────────┐
             ▼            ▼            ▼
          Frontend     Backend      Database
          React        Node.js      Mongo/Postgres
             │            │
             └──────┬─────┘
                    ▼
                  NGINX
                    │
                    ▼
                 HTTPS
                    │
                    ▼
               🌎 Usuário

Regra prática: primeiro faça funcionar VM → Node → API → Firewall. Depois coloque Docker → Compose → NGINX → HTTPS → CI/CD. Não tente montar toda a arquitetura profissional de uma vez.

Para organizar as etapas do ITIL com CMDB, um software de ITSM pode servir.

ManageEngine

ITIL Configuration Management

Organize all your CIs centrally and improve your business outcomes. Try ServiceDesk Plus!

Ad
More options
gostei

ma quero assim:

🚀 Deploy completo de uma API Node.js/MERN em VM — Google Cloud
0 — 💳 Criar conta/projeto e verificar custos ou créditos gratuitos

1 — 🖥️ Criar a VM no Google Compute Engine

2 — 🔐 Configurar o acesso SSH à VM


2.1 — SSH pelo navegador


2.2 — SSH pelo terminal

....contiunue
🚀 Deploy completo de uma API Node.js/MERN em VM — Google Cloud
0 — 💳 Criar conta/projeto e verificar custos ou créditos gratuitos
0.1 — Criar/acessar sua conta Google Cloud
0.2 — Criar um projeto no Google Cloud
0.3 — Verificar se o faturamento está configurado
0.4 — Verificar créditos/promos ou elegibilidade para camada gratuita
0.5 — Conferir a região/zona que será utilizada
1 — 🖥️ Criar a VM no Google Compute Engine
1.1 — Acessar o Compute Engine

Google Cloud Console → Compute Engine → VM instances

1.2 — Clicar em Create Instance
1.3 — Definir o nome da VM

Exemplo:

vm-node-api-gcp
1.4 — Escolher região e zona

Exemplo:

us-central1-c
1.5 — Escolher o tipo de máquina

Exemplo:

e2-micro → testes
e2-small → produção leve
1.6 — Escolher o sistema operacional

Exemplo:

Ubuntu 22.04 LTS

ou:

Debian 12
1.7 — Configurar o disco de inicialização
1.8 — Liberar HTTP e HTTPS

Marcar:

☑ Allow HTTP traffic
☑ Allow HTTPS traffic
1.9 — Revisar a configuração
1.10 — Criar a VM

Clicar em:

Create

2 — 🔐 Configurar o acesso SSH à VM
2.1 — SSH pelo navegador
2.1.1 — Acessar Compute Engine → VM Instances
2.1.2 — Localizar sua VM
2.1.3 — Clicar em SSH
2.1.4 — Aguardar o terminal abrir
2.1.5 — Confirmar que você está dentro da VM

Agora você estará trabalhando diretamente no servidor.

2.2 — SSH pelo terminal
2.2.1 — Criar uma chave SSH
ssh-keygen -t rsa -f ~/.ssh/gcp-key -C "rian"
2.2.2 — Iniciar o SSH Agent
eval $(ssh-agent -s)
2.2.3 — Adicionar a chave
ssh-add ~/.ssh/gcp-key
2.2.4 — Copiar a chave pública
cat ~/.ssh/gcp-key.pub
2.2.5 — Adicionar a chave no Google Cloud

Google Cloud → Compute Engine → VM → Edit → SSH Keys → Add item

2.2.6 — Conectar na VM
ssh -i ~/.ssh/gcp-key rian@EXTERNAL_IP

Exemplo:

ssh -i ~/.ssh/gcp-key rian@34.123.45.67
2.3 — SSH pelo VS Code / Remote SSH
2.3.1 — Instalar a extensão Remote - SSH
2.3.2 — Abrir a Command Palette
Ctrl + Shift + P
2.3.3 — Selecionar:
Remote-SSH: Add New SSH Host
2.3.4 — Adicionar:
ssh -i ~/.ssh/gcp-key rian@EXTERNAL_IP
2.3.5 — Conectar

Selecionar:

Remote-SSH: Connect to Host
2.3.6 — Abrir o projeto dentro da VM

Agora você pode trabalhar no servidor utilizando o VS Code.

2.4 — SSH utilizando o gcloud

Se o Google Cloud SDK estiver instalado:

gcloud compute ssh rian@vm-name --zone=us-central1-a
3 — 🛡️ Configurar a segurança inicial da VM
3.1 — Utilizar chaves SSH

Evitar autenticação por senha sempre que possível.

3.2 — Evitar deixar a porta SSH aberta para qualquer origem

A porta padrão:

22

deve ser restringida quando possível.

3.3 — Remover chaves SSH antigas

Manter apenas as chaves necessárias.

3.4 — Fazer backup da chave privada

A chave privada deve ser protegida.

3.5 — Não executar a aplicação como root

A aplicação Node.js não deve funcionar desnecessariamente com privilégios administrativos.

4 — 🔄 Atualizar o sistema operacional
4.1 — Atualizar a lista de pacotes
sudo apt update
4.2 — Atualizar os pacotes instalados
sudo apt upgrade -y
4.3 — Fazer atualização completa
sudo apt update && sudo apt upgrade -y
5 — 🧰 Instalar ferramentas básicas
5.1 — Instalar Git
sudo apt install -y git
5.2 — Instalar Curl
sudo apt install -y curl
5.3 — Instalar ferramentas de compilação
sudo apt install -y build-essential
5.4 — Instalar Nano
sudo apt install -y nano
5.5 — Instalar certificados
sudo apt install -y ca-certificates
5.6 — Instalação completa
sudo apt install -y git curl build-essential nano ca-certificates
5.7 — Verificar o Git
git --version
6 — 🟢 Instalar Node.js e npm
6.1 — Adicionar o NodeSource
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
6.2 — Instalar Node.js
sudo apt install -y nodejs
6.3 — Verificar Node.js
node -v
6.4 — Verificar npm
npm -v
6.5 — Confirmar o ambiente
node -v && npm -v
7 — 📦 Clonar o projeto do GitHub
7.1 — Clonar o repositório
git clone https://github.com/riandias1331/vm-projectGcp-apirest.git
7.2 — Entrar na pasta
cd vm-projectGcp-apirest
7.3 — Listar os arquivos
ls
7.4 — Verificar o status do Git
git status
7.5 — Atualizar o projeto posteriormente
git pull

ou:

git pull origin master
8 — 🔐 Configurar acesso a repositório privado
8.1 — Verificar se o repositório é privado
8.2 — Escolher método de autenticação

Opções:

SSH

ou:

GitHub Token / PAT
8.3 — Configurar autenticação
8.4 — Clonar o repositório autenticado
9 — 🔑 Configurar as variáveis de ambiente
9.1 — Entrar na raiz do projeto
cd vm-projectGcp-apirest
9.2 — Criar/editar o .env
nano .env
9.3 — Adicionar as variáveis

Exemplo:

PORT=3000
MONGO_URI=mongodb://usuario:senha@host:27017/meubanco
NODE_ENV=production
9.4 — Salvar o arquivo

No Nano:

Ctrl + O
Enter
Ctrl + X
9.5 — Proteger o .env

O arquivo contém informações sensíveis.

9.6 — Não enviar o .env para o GitHub

Adicionar ao .gitignore:

.env
9.7 — Alternativa profissional

Utilizar um sistema de gerenciamento de secrets, como o Secret Manager.

10 — 🌐 Configurar a aplicação para aceitar conexões externas
10.1 — Localizar o arquivo principal

Exemplo:

src/server.js

ou:

server.js
10.2 — Localizar o app.listen()

Exemplo:

app.listen(port);
10.3 — Alterar para 0.0.0.0
app.listen(process.env.PORT || 3000, '0.0.0.0', () => {
    console.log(`Server running on ${process.env.PORT || 3000}`);
});
10.4 — Entender a diferença
localhost
↓
somente conexões locais

Enquanto:

0.0.0.0
↓
permite conexões externas

desde que o firewall permita.

11 — 📥 Instalar as dependências do projeto
11.1 — Confirmar que está na pasta do projeto
pwd
11.2 — Instalar dependências
npm install
11.3 — Verificar se a instalação terminou sem erros
12 — 🧪 Testar a aplicação diretamente na VM
12.1 — Iniciar a aplicação
npm start

ou:

node src/server.js
12.2 — Testar a API localmente
curl http://0.0.0.0:3000/health
12.3 — Verificar a resposta

Se houver uma rota /health, ela deverá responder.

12.4 — Parar a aplicação
Ctrl + C
13 — 🔥 Configurar o Firewall da Google Cloud
13.1 — Acessar o VPC Network
VPC Network
↓
Firewall
↓
Create rule
13.2 — Criar regra para a API

Exemplo:

Name: allow-node-3000
13.3 — Definir os alvos
All instances

ou utilizar tags específicas.

13.4 — Definir origem

Exemplo:

0.0.0.0/0
13.5 — Liberar a porta
TCP: 3000
13.6 — Outras portas possíveis

Dependendo da aplicação:

3000
3333
4000
5000
5173
5174
4173
13.7 — Criar a regra
14 — 🧱 Configurar o UFW dentro da VM
14.1 — Instalar UFW
sudo apt install -y ufw
14.2 — Liberar SSH
sudo ufw allow OpenSSH
14.3 — Liberar HTTP
sudo ufw allow 80/tcp
14.4 — Liberar HTTPS
sudo ufw allow 443/tcp
14.5 — Liberar a porta da API, se necessário
sudo ufw allow 3000/tcp
14.6 — Ativar UFW
sudo ufw enable
15 — 🌍 Testar a API pelo IP público
15.1 — Encontrar o External IP

No Compute Engine:

VM Instances
↓
External IP
15.2 — Acessar a aplicação

Exemplo:

http://IP_DA_VM:3000
15.3 — Testar uma rota específica

Exemplo:

http://IP_DA_VM:3000/health
15.4 — Confirmar que:
Internet
↓
Google Cloud Firewall
↓
VM
↓
Node.js
↓
API

está funcionando.

16 — ♻️ Escolher o método para manter a aplicação rodando

Você agora tem duas opções principais:

16.1 — PM2
VM
↓
Node.js
↓
PM2
↓
API
16.2 — Docker
VM
↓
Docker
↓
Container
↓
Node.js
↓
API

O material apresenta PM2 como alternativa sem Docker e Docker como opção recomendada para produção.

17 — ⚙️ Configurar PM2 — alternativa sem Docker
17.1 — Instalar PM2
sudo npm install -g pm2
17.2 — Iniciar a aplicação
pm2 start src/server.js --name vm-node-api
17.3 — Ver processos
pm2 list
17.4 — Ver logs
pm2 logs vm-node-api
17.5 — Reiniciar
pm2 restart vm-node-api
17.6 — Salvar processos
pm2 save
17.7 — Configurar inicialização automática
pm2 startup
17.8 — Executar o comando fornecido pelo PM2

O pm2 startup retornará um comando que deverá ser executado uma vez.

18 — 🐳 Instalar Docker na VM
18.1 — Atualizar o sistema
sudo apt update && sudo apt upgrade -y
18.2 — Instalar dependências
sudo apt install -y ca-certificates curl gnupg lsb-release
18.3 — Criar diretório de chaves
sudo mkdir -p /etc/apt/keyrings
18.4 — Adicionar chave do Docker
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
18.5 — Adicionar repositório
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
18.6 — Atualizar repositórios
sudo apt update
18.7 — Instalar Docker
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin
18.8 — Ativar Docker
sudo systemctl enable --now docker
18.9 — Adicionar usuário ao grupo Docker
sudo usermod -aG docker $USER
18.10 — Atualizar a sessão
newgrp docker
18.11 — Testar Docker
docker run --rm hello-world
18.12 — Verificar versão
docker --version
19 — 📄 Criar o Dockerfile
19.1 — Criar o arquivo

Na raiz:

Dockerfile
19.2 — Definir imagem base
FROM node:18-alpine
19.3 — Definir diretório da aplicação
WORKDIR /app
19.4 — Copiar arquivos de dependências
COPY package*.json ./
19.5 — Instalar dependências
RUN npm install --production
19.6 — Copiar o projeto
COPY . .
19.7 — Expor a porta
EXPOSE 3000
19.8 — Definir comando de inicialização
CMD ["npm","start"]
20 — 🧩 Criar o Docker Compose
20.1 — Criar o arquivo
docker-compose.yml
20.2 — Definir o serviço da API
services:
  api:
    build: .
20.3 — Mapear a porta
ports:
  - "3000:3000"
20.4 — Carregar .env
env_file:
  - .env
20.5 — Configurar reinicialização
restart: unless-stopped
20.6 — Exemplo completo
version: '3.9'

services:
  api:
    build: .
    ports:
      - "3000:3000"
    env_file:
      - .env
    restart: unless-stopped
21 — 🚀 Criar e iniciar o container
21.1 — Fazer o build
docker compose up --build
21.2 — Executar em background
docker compose up -d --build
21.3 — Verificar containers
docker compose ps
21.4 — Ver logs
docker compose logs
21.5 — Parar containers
docker compose down
22 — 🔄 Configurar containers para reiniciarem automaticamente
22.1 — Utilizar unless-stopped
restart: unless-stopped
22.2 — Configurar no backend
backend:
  restart: unless-stopped
22.3 — Configurar no frontend
frontend:
  restart: unless-stopped
22.4 — Configurar no banco
postgres:
  restart: unless-stopped
23 — 🔌 Fazer o Docker iniciar automaticamente com a VM
23.1 — Habilitar Docker no boot
sudo systemctl enable docker
23.2 — Verificar
sudo systemctl is-enabled docker

Resultado esperado:

enabled
23.3 — Subir os containers
docker compose up -d
24 — 🌍 Configurar Frontend → Backend
24.1 — .env de desenvolvimento

Exemplo:

VITE_API_URL=http://localhost:4000
24.2 — .env.production

Exemplo:

VITE_API_URL=http://IP_DA_VM:4000
24.3 — Rebuild do frontend

Depois de alterar variáveis de produção, reconstruir a aplicação.

25 — 🌐 Configurar domínio
25.1 — Comprar/possuir um domínio

Exemplo:

api.seudominio.com
25.2 — Apontar DNS para o IP da VM
api.seudominio.com
        ↓
IP público da VM
25.3 — Confirmar propagação
25.4 — Testar o domínio
http://api.seudominio.com
26 — 🔀 Instalar e configurar NGINX
26.1 — Instalar NGINX
sudo apt install -y nginx
26.2 — Instalar Certbot
sudo apt install -y certbot python3-certbot-nginx
26.3 — Configurar NGINX como Reverse Proxy

Fluxo:

Usuário
   ↓
api.seudominio.com
   ↓
NGINX :80/:443
   ↓
Node.js :3000
26.4 — Configurar proxy_pass

Exemplo:

http://127.0.0.1:3000
27 — 🔒 Configurar HTTPS com Certbot
27.1 — Emitir certificado
sudo certbot --nginx -d example.com -d www.example.com
27.2 — Configurar HTTPS
27.3 — Testar
https://seudominio.com

O material utiliza NGINX + Certbot para HTTPS e reverse proxy.

28 — 💾 Configurar banco de dados
28.1 — Escolher onde o banco ficará

Exemplo:

MongoDB na VM

ou:

MongoDB Atlas

ou:

PostgreSQL
28.2 — Configurar a DATABASE_URL/MONGO_URI
28.3 — Testar conexão
28.4 — Criar estratégia de backup

O material cita mongodump para MongoDB local e MongoDB Atlas como alternativa.

29 — 💾 Configurar backups
29.1 — Definir o que será salvo
banco de dados;
arquivos importantes;
configurações;
secrets, de forma segura.
29.2 — Criar rotina de backup
29.3 — Testar restauração

Backup que nunca foi restaurado/testado não deve ser considerado uma estratégia validada.

30 — 📊 Configurar logs
30.1 — PM2
pm2 logs
30.2 — Docker
docker compose logs
30.3 — Google Cloud

Utilizar Cloud Logging/Cloud Monitoring.

31 — 📈 Configurar monitoramento

Monitorar:

CPU
RAM
Disco
Rede
Status da VM
Status da aplicação
Logs
Erros

Opções citadas no material:

Cloud Monitoring
Prometheus
Grafana
SaaS

32 — 🛡️ Fazer checklist de segurança de produção
☐ SSH por chave
☐ Porta 22 restringida quando possível
☐ Sistema atualizado
☐ .env protegido
☐ Secrets fora do GitHub
☐ Não executar Node como root
☐ Firewall configurado
☐ UFW configurado
☐ HTTPS ativo
☐ Banco protegido
☐ Backup configurado
☐ Logs funcionando
☐ Monitoramento funcionando
33 — 🤖 Criar CI/CD com GitHub Actions
33.1 — Criar workflow
.github/
└── workflows/
    └── deploy.yml
33.2 — Fazer checkout do projeto
- uses: actions/checkout@v4
33.3 — Fazer build da imagem Docker
docker build -t youruser/yourapp:latest .
33.4 — Fazer login no Docker Hub

Utilizar secrets:

DOCKERHUB_USER
DOCKERHUB_TOKEN
33.5 — Fazer push da imagem
docker push youruser/yourapp:latest
34 — 🚀 Automatizar o deploy na VM

Fluxo:

git push
   ↓
GitHub Actions
   ↓
Build Docker
   ↓
Push da imagem
   ↓
SSH na VM
   ↓
docker pull
   ↓
docker compose
   ↓
Nova versão

O material descreve esse fluxo como continuação do workflow de build/push.

35 — 🔁 Criar o fluxo profissional de atualização

Depois de tudo configurado:

1. Alterar código
       ↓
2. git add .
       ↓
3. git commit
       ↓
4. git push
       ↓
5. GitHub Actions
       ↓
6. Build
       ↓
7. Docker Image
       ↓
8. Registry
       ↓
9. VM
       ↓
10. Pull
       ↓
11. Container atualizado
       ↓
12. Aplicação nova em produção
36 — ☁️ Evoluir de VM para Kubernetes/GKE

Depois de dominar:

VM
↓
Docker
↓
Docker Compose
↓
NGINX
↓
HTTPS
↓
CI/CD

o próximo nível apresentado no material é:

Google Cloud
↓
GKE
↓
Kubernetes
↓
Helm
37 — ⚖️ Evoluir para Load Balancer

Adicionar:

Load Balancer HTTP(S)

Arquitetura:

Usuário
   ↓
Load Balancer
   ↓
VMs / Containers
   ↓
Backend
38 — 🛡️ Evoluir segurança da infraestrutura

Próximos recursos citados no material:

WAF
VPC
Políticas de rede
Cloud CDN
39 — 📊 Evoluir observabilidade

Arquitetura possível:

Aplicação
   ↓
Logs
   ↓
Prometheus
   ↓
Grafana
   ↓
Alertas
40 — 🏆 Arquitetura final do projeto

Ao final do roadmap, você sai de:

Código local

para:

                         🌎 USUÁRIO
                              │
                              ▼
                       🌐 HTTPS / DNS
                              │
                              ▼
                         🔀 NGINX
                              │
                              ▼
                    🐳 Docker / Compose
                              │
                 ┌────────────┼────────────┐
                 ▼            ▼            ▼
             Frontend      Backend       Banco
               React        Node.js      Mongo/Postgres
                              │
                              ▼
                       📊 Logs/Monitor
                              │
                              ▼
                       ☁️ Google Cloud
                              │
                              ▼
                       🖥️ Compute Engine
                              │
                              ▼
                       🤖 GitHub Actions
                              │
                              ▼
                          CI/CD
🧠 Ordem para memorizar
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

Essa organização preserva o conteúdo do seu material, mas transforma a sequência em um roadmap numerado de 0 → 40, com subetapas (2.1, 2.2, 2.3...) onde realmente existe mais de uma maneira de executar a etapa.