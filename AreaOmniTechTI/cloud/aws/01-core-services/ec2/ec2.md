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


#

sudo apt update && sudo apt upgrade -y

sudo apt update
sudo apt install -y nano
nano --version

## git
sudo apt install -y git curl build-essential
git --version
##

# Instala Node.js 20 (LTS atual em 2025)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Verifique
node -v   # deve mostrar v20.x.x
npm -v

##

mkdir -p ~/apps
cd ~/apps

# Clone (substitua pelo seu link)
git clone https://github.com/seu-usuario/seu-repo.git
# ou com SSH (mais seguro, veja abaixo)
git clone git@github.com:seu-usuario/seu-repo.git


Se for repositório privado, configure SSH key:

Gere uma chave SSH nova na EC2:Bashssh-keygen -t ed25519 -C "deploy@ec2"
Copie a chave pública:Bashcat ~/.ssh/id_ed25519.pub
Adicione essa chave no GitHub → Settings → SSH and GPG keys → New SSH key
Teste:Bashssh -T git@github.com

4. Entre no projeto e instale dependências
Bashcd seu-repo

# Instale dependências
npm install

# Se usar Prisma, faça migrate
npx prisma generate
npx prisma migrate deploy   # ou dev se for ambiente de teste
5. Configure variáveis de ambiente (.env)
Crie ou copie o .env:
Bashnano .env
Exemplo para uma API Node.js:
textPORT=3000
DATABASE_URL=postgresql://user:pass@seu-host:5432/dbname
NODE_ENV=production
6. Inicie a aplicação com PM2 (para manter rodando)
Bash# Instale PM2 globalmente
sudo npm install -g pm2
pm2 --version

# Inicie (substitua pelo seu comando de start)

pm2 start npm --name "minha-api" -- start

# Ou se for script específico
pm2 start src/server.js --name "minha-api"

# Salve e configure boot automático
pm2 save
pm2 startup   # cole o comando que ele gerar
ou
pm2 start src/server.js --name minha-api


pm2 list          # deve mostrar "minha-api" online
pm2 logs minha-api # veja os logs em tempo real
pm2 monit         # monitor interativo (muito legal!)


## Resumo dos comandos que você precisa rodar agora (copie e cole um por um):
sudo npm install -g pm2
pm2 --version
cd ~/nodejspostgresAws
pm2 start npm --name "minha-api" -- start
pm2 save
pm2 startup   # cole o comando longo que aparecer
pm2 list

7. Abra a porta da aplicação na Security Group da AWS

Localize o nome do security group da instancia na parte de parar ou iniciar a instância(exemplo: launch-wizard-4), Vá no console AWS → EC2 → Security Groups → selecione o da sua instância
Adicione regra de entrada:
Type: Custom TCP
Port: 3000 (ou a que você usa)
Source: 0.0.0.0/0 (para testes) ou seu IP para segurança


8. Teste se está funcionando

No seu computador local:Bashcurl http://seu-ip-publico-ec2:3000ou abra no navegador: http://seu-ip-publico-ec2:3000
Na EC2 (opcional):Bashcurl http://localhost:3000

9. Dicas finais de produção (faça depois do teste)

Use Nginx como reverse proxy (porta 80/443 + HTTPS)
Configure firewall (ufw) na EC2:Bashsudo ufw allow OpenSSH
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable
Monitore com pm2 monit
Faça deploy automático com GitHub Actions (opcional)

## Resumo dos comandos principais (cole isso num bloco de notas)
Bash# SSH na EC2
ssh -i sua-chave.pem ubuntu@seu-ip

# Dentro da EC2:
sudo apt update && sudo apt upgrade -y
sudo apt install -y git curl build-essential
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

cd ~/apps
git clone https://github.com/seu-usuario/seu-repo.git
cd seu-repo
npm install

# PM2
sudo npm i -g pm2
pm2 start npm --name "minha-api" -- start
pm2 save
pm2 startup