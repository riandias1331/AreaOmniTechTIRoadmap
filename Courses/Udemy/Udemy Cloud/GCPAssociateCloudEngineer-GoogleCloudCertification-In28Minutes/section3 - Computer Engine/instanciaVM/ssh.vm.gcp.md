Passo 1 – Acessar a VM via SSH pelo Google Cloud Console

Vá no Google Cloud Console → Compute Engine → Instâncias de VM.

Encontre a VM que você criou (vm1-curseudemy).

Clique em SSH na coluna “Conectar”.

Isso abre um terminal direto no navegador.

O Google gera automaticamente uma chave SSH para você.

✅ Agora você está logado na VM como usuário USERNAME@vm1-curseudemy.

Passo 2 – Atualizar o sistema

Sempre bom atualizar os pacotes antes de instalar algo:

sudo apt update
sudo apt upgrade -y


sudo → roda como administrador.

apt update → atualiza lista de pacotes.

apt upgrade -y → instala atualizações automaticamente.

Passo 3 – Instalar Apache (Web Server)
sudo apt install apache2 -y


Após a instalação, você pode verificar se o serviço está ativo:

sudo systemctl status apache2


Para iniciar ou reiniciar:

sudo systemctl start apache2
sudo systemctl enable apache2  # Inicia automaticamente na inicialização

Passo 4 – Testar Apache pelo navegador

Vá no Compute Engine → sua VM → Detalhes.

Copie o IP externo da VM.

Abra o navegador e acesse:

http://IP_DA_VM


Deve aparecer a página padrão do Apache: “Apache2 Debian Default Page” ✅

Passo 5 – Instalar Node.js (opcional para apps)

Adicione o repositório oficial Node.js:

curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -


Instale o Node.js:

sudo apt install -y nodejs


Verifique a instalação:

node -v
npm -v


Agora você pode rodar APIs ou apps Node.js na sua VM.

Passo 6 – Abrir portas no firewall (se não fez antes)

Se não abriu HTTP/HTTPS antes, execute:

gcloud compute firewall-rules create allow-http \
  --allow tcp:80 \
  --target-tags http-server

gcloud compute firewall-rules create allow-https \
  --allow tcp:443 \
  --target-tags https-server


Isso garante que a VM seja acessível pela web.

⚡ Resumo do que você já consegue fazer

Acessar a VM via SSH.

Atualizar o sistema.

Rodar Apache e acessar pelo navegador.

Rodar Node.js apps.

Configurar firewall para HTTP/HTTPS.