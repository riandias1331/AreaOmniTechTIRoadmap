 Deploy de Projeto Node.js na VM do Google Cloud

Sim ✅ — esse passo a passo está correto e completo para conectar seu projeto a uma instância de VM no Google Cloud e fazer o deploy manual (sem Docker ou Cloud Run).

Vamos confirmar e organizar rapidamente o fluxo completo, com observações práticas:

---

## 🚀 ETAPAS PRINCIPAIS — Deploy Manual na VM do Google Cloud

### 1. Criar e Preparar a VM
- Vá em **Compute Engine → Instâncias de VM**
- Crie uma nova instância (Ubuntu é o mais usado)
- Defina um **IP estático** (em “Rede” → “IP externo” → fixo)
- Anote:
  - IP externo
  - Nome de usuário (padrão: `user` ou o que definiu)

### 2. Gerar e Configurar Chave SSH (Git Bash ou Terminal)
```bash
ssh-keygen
eval $(ssh-agent)
ssh-add ~/.ssh/id_rsa
start ~/.ssh
Copie o conteúdo do id_rsa.pub

Cole em:
Google Cloud → Compute Engine → Instância → Editar → Chaves SSH → Adicionar item

3. Conectar à VM
bash
Copiar código
ssh <usuario>@<ip-da-vm>
# Exemplo:
ssh rian@34.233.11.122
4. Atualizar o Servidor
bash
Copiar código
sudo apt update && sudo apt upgrade -y
5. Instalar Ambiente (Node.js, Python, etc.)
Node.js exemplo:

bash
Copiar código
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
(Opcional) Instalar banco local (MongoDB ou PostgreSQL) se não usar Atlas/Cloud SQL.

6. Clonar seu Projeto
Via GitHub:

bash
Copiar código
git clone https://github.com/usuario/repositorio.git
cd repositorio
Ou enviar via SCP:

bash
Copiar código
scp -i ~/.ssh/id_rsa -r ./meu-projeto user@ip-da-vm:/home/user/
7. Instalar Dependências
bash
Copiar código
npm install
8. Configurar Variáveis de Ambiente
Criar arquivo .env:

env
Copiar código
PORT=3000
DB_URL="mongodb+srv://..."
Ou no terminal:

bash
Copiar código
export PORT=3000
export DB_URL="mongodb+srv://..."
9. Rodar e Testar
bash
Copiar código
node server.js
# ou
npm start
Acesse: http://<ip-da-vm>:3000

Se não abrir:

Google Cloud → Firewall → Adicione regra allow-http

Ou no terminal:

bash
Copiar código
sudo ufw allow 3000
10. Manter o App Rodando
bash
Copiar código
sudo npm install -g pm2
pm2 start server.js
pm2 save
pm2 startup
11. (Opcional) Configurar Proxy Reverso com Nginx
bash
Copiar código
sudo apt install nginx
Configure em /etc/nginx/sites-available/default:

nginx
Copiar código
server {
    listen 80;
    server_name seu_dominio.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
Reinicie:

bash
Copiar código
sudo systemctl restart nginx
12. (Opcional) HTTPS com Certbot
bash
Copiar código
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d seu_dominio.com
✅ Resultado Final
Projeto Node.js rodando na sua VM

Mantido com PM2

Acessível via IP público ou domínio com Nginx

Protegido com SSL (HTTPS)

Deploy Node.js + MongoDB Atlas na VM Google Cloud — Checklist
1. Criar VM
Compute Engine → Nova instância (Ubuntu)

Definir IP externo estático

Anotar IP e usuário

2. Preparar SSH
bash
Copiar código
ssh-keygen           # criar chave
eval $(ssh-agent)    # iniciar agente
ssh-add ~/.ssh/id_rsa
start ~/.ssh          # abrir pasta, copiar id_rsa.pub
Colar id_rsa.pub no Google Cloud → Instância → Editar → Chaves SSH

3. Conectar à VM
bash
Copiar código
ssh <usuario>@<ip-da-vm>
4. Atualizar a VM
bash
Copiar código
sudo apt update && sudo apt upgrade -y
5. Instalar Node.js
bash
Copiar código
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
6. Clonar ou transferir projeto
Via GitHub:

bash
Copiar código
git clone https://github.com/usuario/repositorio.git
cd repositorio
Via SCP (opcional):

bash
Copiar código
scp -i ~/.ssh/id_rsa -r ./meu-projeto user@ip-da-vm:/home/user/
7. Configurar variáveis de ambiente
Criar arquivo .env:

env
Copiar código
PORT=3000
MONGO_URI="sua-string-mongodb-atlas"
Ou no terminal:

bash
Copiar código
export PORT=3000
export MONGO_URI="sua-string-mongodb-atlas"
8. Instalar dependências
bash
Copiar código
npm install
9. Testar aplicação
bash
Copiar código
node server.js   # ou npm start
Acesse: http://<ip-da-vm>:3000

Se não abrir, liberar porta no firewall:

bash
Copiar código
sudo ufw allow 3000
10. Manter aplicação rodando
bash
Copiar código
sudo npm install -g pm2
pm2 start server.js
pm2 save
pm2 startup
✅ Pronto!
Node.js rodando na VM

Conectado ao MongoDB Atlas

Aplicação persistente com PM2

yaml
Copiar código

---

Se quiser, posso gerar **uma versão ainda mais enxuta**, com **apenas comandos de terminal prontos para copiar e colar**, perfeita para seguir sem perder tempo.  

Quer que eu faça isso?






