# 🚀 Guia Completo de Deploy na AWS EC2

## 📋 Pré-requisitos

- Conta AWS ativa
- Instância EC2 Ubuntu 22.04 LTS
- Domínio personalizado (opcional)
- Chave SSH para EC2

---

## 1️⃣ Criando Instância EC2

### No AWS Console

1. Vá em **EC2 → Instances → Launch Instance**
2. Escolha **Ubuntu 22.04 LTS** (free tier eligible)
3. Tipo: **t2.micro** (free tier) ou **t3.small** (recomendado)
4. Configure Security Group:
   - SSH (Port 22) - seu IP
   - HTTP (Port 80) - 0.0.0.0/0
   - HTTPS (Port 443) - 0.0.0.0/0
   - PostgreSQL (Port 5432) - seu IP (se banco interno)

5. Crie/selecione uma chave SSH
6. Baixe a chave privada (`seu-chave.pem`)
7. Launch instance

### Obtendo IP Público

```bash
# No console, copie o "Public IPv4 address" da instância
# Ex: 54.123.456.789
```

---

## 2️⃣ Conectando na Instância

```bash
# 1. Dar permissão apenas de leitura na chave
chmod 400 seu-chave.pem

# 2. Conectar via SSH
ssh -i seu-chave.pem ubuntu@seu-ip-publico
# Exemplo: ssh -i seu-chave.pem ubuntu@54.123.456.789

# 3. Aceite a mensagem de fingerprint
```

---

## 3️⃣ Instalando Dependências

```bash
# Atualizar pacotes
sudo apt update && sudo apt upgrade -y

# Instalar Docker
sudo apt install -y docker.io docker-compose git nginx curl wget

# Adicionar seu usuário ao grupo docker (sem sudo)
sudo usermod -aG docker $USER

# Aplicar grupo (faça logout e login, ou)
newgrp docker

# Verificar instalação
docker --version
docker-compose --version
```

---

## 4️⃣ Preparando a Aplicação

```bash
# 1. Clonar repositório
cd ~
git clone https://github.com/seu-usuario/barbershop-saas.git
cd barbershop-saas

# 2. Criar arquivo .env
cat > .env << 'EOF'
# Application
NODE_ENV=production
PORT=3333
API_URL=https://seu-dominio.com
FRONTEND_URL=https://seu-dominio.com

# Database
DATABASE_URL=postgresql://barbershop:senha_super_segura@postgres:5432/barbershop_db
POSTGRES_USER=barbershop
POSTGRES_PASSWORD=senha_super_segura
POSTGRES_DB=barbershop_db

# Redis
REDIS_URL=redis://redis:6379

# JWT
JWT_SECRET=sua_chave_super_secreta_minimo_32_caracteres_aqui_1234567890
JWT_REFRESH_SECRET=outra_chave_super_secreta_minimo_32_caracteres_aqui
JWT_EXPIRY=7d
JWT_REFRESH_EXPIRY=30d

# Email (opcional)
SENDGRID_API_KEY=sua_chave_sendgrid
EMAIL_FROM=noreply@seu-dominio.com

# Logging
LOG_LEVEL=info
EOF

# 3. NÃO versionem .env - está no .gitignore
# 4. Edite com suas configurações reais
nano .env
```

---

## 5️⃣ Subindo Containers

```bash
# 1. Build e iniciar
docker-compose up -d

# 2. Verificar se tudo está rodando
docker-compose ps

# 3. Ver logs
docker-compose logs -f

# 4. Rodar migrations automáticamente
docker-compose exec backend npm run migrate:prod

# 5. Seed com dados iniciais (opcional)
docker-compose exec backend npm run seed
```

---

## 6️⃣ Configurando Domínio + SSL

### DNS

1. Vá ao seu provedor de domínio (GoDaddy, Namecheap, etc)
2. Configure um **A Record** apontando para o **IP público da EC2**
   - Nome: seu-dominio.com
   - Tipo: A
   - Valor: seu-ip-publico

3. Aguarde propagação DNS (pode levar até 24h)
4. Teste com: `nslookup seu-dominio.com`

### SSL com Let's Encrypt

```bash
# 1. Instalar Certbot
sudo apt install -y certbot python3-certbot-nginx

# 2. Gerar certificado (o Certbot para o Nginx automaticamente)
sudo certbot certonly --standalone -d seu-dominio.com -d www.seu-dominio.com

# 3. Os certificados estão em:
# /etc/letsencrypt/live/seu-dominio.com/

# 4. Configurar renovação automática
sudo certbot renew --dry-run  # Testa
sudo systemctl enable certbot-renew.timer
```

---

## 7️⃣ Configurando Nginx

```bash
# 1. Backup da config padrão
sudo cp /etc/nginx/nginx.conf /etc/nginx/nginx.conf.backup

# 2. Copiar nossa configuração
sudo cp docker/nginx.conf /etc/nginx/nginx.conf

# 3. Editar arquivo de default
sudo nano /etc/nginx/conf.d/default.conf

# Adicione isto:
```

```nginx
upstream backend {
    server backend:3333;
}

upstream frontend {
    server frontend:3000;
}

# HTTP - redireciona para HTTPS
server {
    listen 80;
    server_name seu-dominio.com www.seu-dominio.com;
    return 301 https://$host$request_uri;
}

# HTTPS
server {
    listen 443 ssl http2;
    server_name seu-dominio.com www.seu-dominio.com;

    # SSL
    ssl_certificate /etc/letsencrypt/live/seu-dominio.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/seu-dominio.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    # Compressão
    gzip on;
    gzip_types text/plain text/css application/json application/javascript;

    # Frontend
    location / {
        proxy_pass http://frontend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Backend API
    location /api/ {
        proxy_pass http://backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        
        # Timeouts
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }
}
```

```bash
# 4. Testar configuração
sudo nginx -t

# 5. Recarregar Nginx
sudo systemctl reload nginx

# 6. Verificar status
sudo systemctl status nginx
```

---

## 8️⃣ Configurando GitHub Actions (CI/CD)

### Criando SSH Key no EC2

```bash
# Gerar chave SSH (no EC2)
ssh-keygen -t ed25519 -f ~/.ssh/github -N ""

# Ver conteúdo da chave privada
cat ~/.ssh/github
```

### No GitHub

1. Vá em **Settings → Secrets and variables → Actions**

2. Adicione os seguintes secrets:

```
EC2_HOST = seu-ip-publico
EC2_USER = ubuntu
EC2_PRIVATE_KEY = [conteúdo da chave privada gerada acima]
JWT_SECRET = [sua chave JWT super segura]
JWT_REFRESH_SECRET = [sua chave refresh super segura]
DATABASE_URL = [sua DATABASE_URL do .env]
VITE_API_URL = https://seu-dominio.com
```

---

## 9️⃣ Testando Deploy Automático

```bash
# 1. Faça uma mudança no código
nano backend/src/index.ts
# Adicione um comentário

# 2. Commit e push
git add .
git commit -m "test: CI/CD test"
git push origin main

# 3. Vá em GitHub → Actions
# Veja o pipeline executando

# 4. Depois de alguns minutos, o código está atualizado em produção!
```

---

## 🔟 Monitoramento

### Logs em Produção

```bash
# Logs em tempo real
docker-compose logs -f backend

# Logs de um serviço específico
docker-compose logs backend
docker-compose logs frontend
docker-compose logs postgres

# Ver últimas 100 linhas
docker-compose logs --tail 100 backend
```

### Health Check

```bash
# Testar API
curl https://seu-dominio.com/api/health

# Testar Frontend
curl https://seu-dominio.com

# Ver status dos containers
docker-compose ps
```

### Backups de Banco

```bash
# Fazer backup manual
docker-compose exec postgres pg_dump -U barbershop barbershop_db > backup-$(date +%Y%m%d).sql

# Restaurar backup
docker-compose exec -T postgres psql -U barbershop barbershop_db < seu-backup.sql

# Backup automático (cron)
# Adicione ao crontab:
# 0 2 * * * cd /home/ubuntu/barbershop-saas && docker-compose exec -T postgres pg_dump -U barbershop barbershop_db > ~/backups/backup-$(date +%Y%m%d).sql
```

---

## 1️⃣1️⃣ Troubleshooting

### Erro: "Connection refused"
```bash
# Verificar se o backend está rodando
docker-compose ps

# Verificar logs
docker-compose logs backend

# Restart
docker-compose restart backend
```

### Erro: "502 Bad Gateway"
```bash
# Nginx não consegue alcançar backend
# Verifique:
docker-compose ps  # Está rodando?
docker-compose logs backend  # Há erros?

# Reiniciar Nginx
sudo systemctl restart nginx
```

### Erro: "SSL certificate problem"
```bash
# Verificar certificado
sudo certbot certificates

# Renovar (não deveria ser necessário)
sudo certbot renew --force-renewal

# Recarregar Nginx
sudo systemctl reload nginx
```

### Erro: "Database connection failed"
```bash
# Verificar variável de ambiente
docker-compose exec backend env | grep DATABASE

# Verificar se PostgreSQL está rodando
docker-compose ps postgres

# Ver logs do banco
docker-compose logs postgres

# Recriar banco
docker-compose down -v
docker-compose up -d
docker-compose exec backend npm run migrate:prod
```

---

## 1️⃣2️⃣ Segurança (Checklist)

- ✅ Alterar senha do .env (JWT_SECRET, senha banco)
- ✅ Configurar firewall AWS (Security Group)
- ✅ Usar HTTPS (Let's Encrypt SSL)
- ✅ Manter sistema atualizado (`apt update && apt upgrade`)
- ✅ Configurar backups automáticos
- ✅ Monitorar logs
- ✅ Usar variáveis de ambiente (não hardcode senhas)
- ✅ Configurar CI/CD seguro (GitHub Secrets)
- ✅ Usar chaves SSH (não senhas)
- ✅ Limitar acesso SSH (Security Group)

---

## 1️⃣3️⃣ Próximos Passos

1. **Monitoramento (CloudWatch, Datadog)**
   - Alertas de CPU/memória
   - Logs centralizados
   - Uptime monitoring

2. **Load Balancing (AWS ELB)**
   - Múltiplas instâncias
   - Auto-scaling

3. **CDN (CloudFront)**
   - Cachear assets estáticos
   - Distribuição global

4. **Banco de dados gerenciado (RDS)**
   - PostgreSQL em RDS
   - Backup automático
   - Multi-AZ

5. **Email (SES/SendGrid)**
   - Confirmação de agendamento
   - Notificações

---

## 📞 Suporte

Se houver dúvidas:
1. Verifique logs: `docker-compose logs -f`
2. Teste health check: `curl https://seu-dominio.com/api/health`
3. Abra issue no GitHub
4. Consulte documentação AWS

---

**🎉 Parabéns! Seu SaaS está em produção! 🎉**
