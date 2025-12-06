# Deploy de API Node.js na VM do Google Cloud Platform (GCP)

Este guia mostra todo o processo para criar, configurar e manter uma aplicação Node.js rodando em uma VM do GCP, usando Git, PM2 e acessível externamente. Inclui explicações detalhadas de cada passo.

---

## 1. Entendendo os ambientes GCP

### Cloud Shell
- Terminal temporário baseado em container.
- Útil para:
  - Rodar comandos rápidos do GCP (`gcloud`)
  - Testar scripts
  - Clonar repositórios
- **Não é um servidor real para deploy**
  - Tudo é temporário e desaparece ao fechar
  - Você não pode rodar Node.js/PM2 de forma persistente
- Links como `https://3000-cs-xxxx.cloudshell.dev` são temporários e específicos do Cloud Shell.

### VM (Compute Engine)
- Um servidor real na nuvem.
- Possui:
  - IP público
  - Persistência 24/7
  - Total controle (sudo)
- É aqui que seu Node.js deve rodar para produção.

---

## 2. Criando a VM no GCP

1. Vá no **Compute Engine → VM Instances → Create Instance**  
2. Configurações recomendadas:

| Campo | Valor |
|-------|-------|
| Name | `vm-deploy` |
| Region/Zone | `us-central1-c` |
| Machine type | `e2-micro` (gratuito se elegível) |
| Boot disk | Ubuntu 22.04 ou Debian 12 |
| Firewall | Marque **Allow HTTP** e **Allow HTTPS** |

3. Desative **OS Login** se aparecer, para garantir sudo completo.  
4. Clique em **Create**.

---

## 3. Acessando a VM

- Vá em **Compute Engine → VM Instances**  
- Coluna **Connect** → clique **SSH** (botão grande)  
  - Isso abre o **SSH real da VM**, com acesso completo.
- Confirme com:

```bash
whoami
sudo apt update
Se sudo apt update funcionar, você está no SSH correto.

4. Instalando pacotes essenciais
bash
Copy code
sudo apt update
sudo apt upgrade -y

# Instalar Git
sudo apt install git -y

# Instalar editor nano
sudo apt install nano -y

# Instalar Node.js 18 LTS
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Verificar versões
node -v
npm -v
5. Clonando o projeto
bash
Copy code
git clone https://github.com/riandias1331/vm-projectGcp-apirest.git
cd vm-projectGcp-apirest
6. Criando o arquivo .env
bash
Copy code
nano .env
Exemplo de conteúdo:

ini
Copy code
PORT=3000
MONGO_URI=mongodb://usuario:senha@localhost:27017/meubanco
Salvar: CTRL + O → Enter → CTRL + X

7. Instalando dependências do Node.js
bash
Copy code
npm install
8. Ajustando o server.js para acesso externo
No seu server.js:

Antes:
js
Copy code
app.listen(port, () => {
    console.log(`Server is running in localhost:${port}`);
});
Depois (obrigatório para acesso externo):
js
Copy code
app.listen(port, "0.0.0.0", () => {
    console.log(`Server is running on 0.0.0.0:${port}`);
});
"localhost" → só funciona na VM
"0.0.0.0" → aceita conexões externas

9. Testando a API
bash
Copy code
node src/server.js
Dentro da VM:
bash
Copy code
curl http://0.0.0.0:3000
No navegador externo:
cpp
Copy code
http://EXTERNAL_IP:3000
EXTERNAL_IP = IP público da VM (Compute Engine → VM Instances)

10. Configurando PM2 para rodar em background
bash
Copy code
# Instalar PM2 globalmente
sudo npm install -g pm2

# Rodar a API com PM2
pm2 start src/server.js --name api

# Salvar processo
pm2 save

# Configurar startup automático
pm2 startup
Copie e execute o comando que o PM2 gerar.

11. Liberando a porta 3000 no firewall
Vá em VPC Network → Firewall → Create rule

Configuração:

Campo	Valor
Name	allow-node-3000
Targets	All instances
Source IP ranges	0.0.0.0/0
Protocols and ports	TCP:3000

12. Verificando PM2 e logs
bash
Copy code
# Lista processos PM2
pm2 list

# Ver logs em tempo real
pm2 logs api

# Parar ou reiniciar
pm2 stop api
pm2 restart api
13. Acessando de outros dispositivos
Use o mesmo IP público:

cpp
Copy code
http://EXTERNAL_IP:3000
Funciona em: notebook, celular, outro PC.

Não usar HTTPS ainda (Node não tem SSL configurado)

14. Reinício da VM
PM2 com startup inicia a API automaticamente após reiniciar a VM

Não é necessário rodar node src/server.js manualmente

15. Resumo de boas práticas
Sempre use SSH da VM, nunca Cloud Shell para produção

Use PM2 para manter a aplicação online

Sempre liberar portas no firewall para acesso externo

Configure server.js para 0.0.0.0 se quer acesso público

Para HTTPS real: usar NGINX + Let’s Encrypt (opcional)

Para atualizar projeto:

bash
Copy code
git pull
npm install
pm2 restart api
✅ Parabéns!
Agora você tem:

VM funcionando como servidor real

Node.js rodando 24/7

PM2 mantendo a aplicação

Firewall configurado

API acessível via IP externo

Deploy reproduzível e atualizado facilmente

yaml
Copy code

---

Se quiser, posso criar **uma versão “super prática”**, apenas com **todos os comandos prontos**, que você copia e cola na VM e já deixa tudo funcionando, sem precisar abrir manualmente arquivos `.env` e `.js`.  

Quer que eu