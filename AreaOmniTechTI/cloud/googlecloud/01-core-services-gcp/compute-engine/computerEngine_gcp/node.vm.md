# Deploy de API Node.js em VM no Google Cloud Platform (GCP)

Este guia unifica as melhores práticas para um deploy real e persistente em uma VM do Compute Engine (não no Cloud Shell temporário). Cobre desde a criação da VM até o acesso externo e usa PM2 para manter a aplicação rodando 24/7.

## 1. Diferença entre Cloud Shell e VM (Importante!)

| Ambiente | Cloud Shell | VM (Compute Engine) |
|---|---:|---:|
| Persistência | Temporário (desaparece ao fechar) | Permanente (roda 24/7) |
| IP externo | Não tem (usa preview temporário) | Tem IP público |
| PM2 persistente | Não funciona após fechar sessão | Funciona mesmo após reboot |
| Recomendado para produção | Não | Sim |

**Conclusão:** use apenas a VM para deploy real.

## 2. Criando a VM no GCP

1. Acesse: Console → Compute Engine → VM instances → Create Instance.
2. Configurações recomendadas:
	- Name: `vm-node-api` ou `vm-projectgcp`
	- Region / Zone: `us-central1-c` (ou região mais próxima)
	- Machine type: `e2-micro` (elegível para tier gratuito)
	- Boot disk: Ubuntu 22.04 LTS ou Debian 12
	- Firewall: marque `Allow HTTP traffic` e `Allow HTTPS traffic`
	- Outros: desative OS Login se aparecer (para sudo completo)
3. Clique em Create.

## 3. Acessando a VM via SSH

- Na lista de VMs → clique em SSH na coluna "Connect".
- Isso abre um terminal direto na VM (com acesso sudo completo).

Verificações iniciais:
```bash
whoami
sudo apt update
```

## 4. Instalando pacotes essenciais na VM

```bash
sudo apt update && sudo apt upgrade -y

# Instala ferramentas básicas
sudo apt install -y git nano curl wget build-essential ca-certificates

sudo apt install git -y

# Instalar editor nano
sudo apt install nano -y

# Instala Node.js 18 LTS (recomendado)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Opção A — NodeSource (instala a versão atual globalmente via apt):
curl -fsSL https://deb.nodesource.com/setup_current.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verifica versões
node -v   # ex: v18.x.x
npm -v    # ex: 9.x.x ou superior
```

> ou depois de dar git clone, rodar npm install.



## 5. Clonando o projeto

```bash
git clone https://github.com/riandias1331/vm-projectGcp-apirest.git
cd vm-projectGcp-apirest
```

Dica: se o repositório for privado, use chave SSH ou token PAT no lugar de HTTPS.

## 6. Configurando variáveis de ambiente

```bash
nano .env
```

Exemplo de conteúdo:
```
PORT=3000
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
MONGO_URI=mongodb://usuario:senha@host:27017/nome_banco
# Outras variáveis necessárias
```

Salvar: Ctrl + O → Enter → Ctrl + X

## 7. Instalando dependências

```bash
npm install
```

## 8. Ajustando o `server.js` para acesso externo (OBRIGATÓRIO)

Abra o arquivo principal:
```bash
nano src/server.js
```
Procure a linha do `app.listen` e altere de:
```javascript
app.listen(3000, () => { ... });
// ou
app.listen(port, () => { ... });
```
Para:
```javascript
app.listen(3000, '0.0.0.0', () => {
  console.log('Server is running on port 3000 (accessible externally)');
});
// ou usando variável
app.listen(process.env.PORT || 3000, '0.0.0.0', () => { ... });
```

Salvar e sair.

Por quê? `localhost` só aceita conexões internas da VM. `0.0.0.0` permite conexões externas.

## 9. Testando localmente na VM

```bash
npm start    # ou node src/server.js
```

Verifique:
```bash
curl http://localhost:3000
# ou
curl http://0.0.0.0:3000
```

Pare com Ctrl + C.

## 10. Instalando e configurando PM2 (para rodar em background)

```bash
# Instalar globalmente (use sudo se necessário)
sudo npm install -g pm2

# Iniciar a aplicação
pm2 start src/server.js --name "vm-projectgcp-api"

# Salvar configuração atual
pm2 save

# Configurar inicialização automática na boot da VM
pm2 startup
# → Copie e execute o comando que o PM2 gerar (ex: sudo env PATH=... pm2 startup systemd ...)
```

Verificações:
```bash
pm2 list          # deve mostrar status "online"
pm2 logs          # logs em tempo real
pm2.restart vm-projectgcp-api   # reiniciar se necessário
```

## 11. Liberando a porta 3000 no Firewall do GCP

1. Console → VPC network → Firewall → Create firewall rule
2. Configuração sugerida:
	- Name: `allow-node-3000`
	- Network: `default`
	- Targets: `All instances in the network`
	- Source IP ranges: `0.0.0.0/0`
	- Protocols and ports: `tcp:3000`
3. Clique em Create.

## 12. Obtendo o IP externo e acessando a API

- Na lista de VMs → coluna External IP.
- Acesse:
```
http://SEU_IP_EXTERNO:3000
```

Funciona de qualquer dispositivo. Atenção: o IP pode mudar ao parar/ligar a VM. Para IP fixo: transforme em Static IP (custo extra).

## 13. Atualizando o projeto no futuro

```bash
cd vm-projectGcp-apirest
git pull
npm install          # se houver novas dependências
pm2 restart vm-projectgcp-api
```

## 14. Boas práticas e dicas finais

- Nunca use Cloud Shell para rodar a aplicação em produção.
- PM2 mantém tudo rodando mesmo se você fechar o SSH.
- Após reboot da VM, o PM2 inicia automaticamente (após executar o comando gerado por `pm2 startup`).
- Para HTTPS: instale NGINX como reverse proxy + Certificado Let's Encrypt.
- Monitore com `pm2 monit` ou logs do GCP.
- Use `pm2 stop all` e `pm2 delete all` para limpar se necessário.

## Itens que podem ser adicionados para aumentar a segurança/robustez

- Criar um usuário não-root para rodar a aplicação (evitar executar Node como root).
- Proteger o `.env` (permissões restritas) ou usar Secret Manager do GCP.
- Habilitar `unattended-upgrades` e políticas de atualização/backup.
- Incluir instruções explícitas do comando que `pm2 startup` retorna (o usuário precisa colar e executar).
- Exemplo de configuração NGINX como reverse proxy e passos para obter certificado com `certbot`.
- Reservar um External Static IP pelo Console para evitar mudanças de IP.
- Monitoramento integrado com Cloud Monitoring / Stackdriver.

## Resumo rápido dos comandos principais (copie e cole na VM)

```bash
# Após SSH na VM
sudo apt update && sudo apt upgrade -y
sudo apt install -y git nano
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

git clone https://github.com/riandias1331/vm-projectGcp-apirest.git
cd vm-projectGcp-apirest

nano .env                     # configure suas variáveis
npm install

# Edite src/server.js → app.listen(3000, '0.0.0.0', ...)
nano src/server.js

sudo npm install -g pm2
pm2 start src/server.js --name "vm-projectgcp-api"
pm2 save
pm2 startup                   # execute o comando gerado

# Crie regra de firewall no Console (porta 3000)
# Acesse via http://IP_EXTERNO:3000
```

---

**Status:** Conteúdo convertido e gravado neste arquivo.

