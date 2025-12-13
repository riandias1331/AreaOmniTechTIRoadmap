# Deploy de um projeto Node.js em VM GCP (Cloud Shell)

Este guia documenta todo o processo que você seguiu para rodar seu projeto Node.js em uma VM no Google Cloud, usando PM2 para gerenciamento de processos, incluindo testes e considerações sobre acesso externo.

---

## 1. Conectar à VM

No Cloud Shell:

```bash
# Já estava usando Cloud Shell, conexão SSH automática
```

---

## 2. Clonar o projeto do GitHub

```bash
git clone https://github.com/riandias1331/vm-projectGcp-apirest.git
cd vm-projectGcp-apirest
```

> Observação: se repositório for privado, usar **SSH** ou **Token de Acesso Pessoal** (HTTPS não aceita senha).

---

## 3. Configurar variáveis de ambiente

```bash
nano .env
```

* Adicione suas variáveis de ambiente necessárias (ex: DB_USER, DB_PASSWORD).

---

## 4. Instalar dependências do Node.js

```bash
npm install
```

* Garante que todas as dependências do `package.json` sejam instaladas.

---

## 5. Testar localmente

```bash
npm start
```

* Confirme que o projeto está rodando localmente.
* Output esperado:

```
DataBase is connected
Server is running in localhost:3000
Access the dashboard at: http://localhost:3000
```

* Para parar o Node no terminal: `Ctrl + C`.

---

## 6. Instalar PM2

No Cloud Shell:

```bash
# Com sudo, pois npm global precisa de permissão
sudo npm install -g pm2
```

> Não usar `npm install -g pm2` sem sudo no Cloud Shell, pois dá erro de permissão (EACCES).

---

## 7. Rodar aplicação com PM2

```bash
pm2 start src/server.js --name "vm-projectgcp-api"
pm2 save
```

* Verifique se está rodando:

```bash
pm2 list
```

* Output esperado:

```
│ id │ name                 │ status │ cpu │ mem │
│ 0  │ vm-projectgcp-api    │ online │ 0%  │ 81MB│
```

---

## 8. Configurar PM2 para iniciar com a VM

```bash
pm2 startup
```

* Copie o comando que ele gerar, exemplo:

```bash
sudo env PATH=$PATH:/usr/bin pm2 startup systemd -u pereiradiasrian2 --hp /home/pereiradiasrian2
```

* Isso garante que o PM2 reinicie a aplicação automaticamente ao ligar a VM.

---

## 9. Testar acesso local

```bash
curl http://localhost:3000
```

* Deve retornar o conteúdo da aplicação Node.js.

---

## 10. Acesso externo (Cloud Shell Web Preview)

* O Cloud Shell gera um link do tipo:

```
https://3000-cs-<ID>-default.cs-us-east1-rtep.cloudshell.dev
```

* Esse link permite acessar a aplicação via navegador.
* Limitação: funciona **enquanto a sessão do Cloud Shell estiver ativa**, não é ideal para produção.

---

## 11. Considerações sobre parar e reiniciar a VM

* **Se parar a VM** → tudo para, link do Cloud Shell não funciona.
* **Ao ligar novamente** → PM2 reinicia automaticamente a aplicação se `pm2 startup` e `pm2 save` estiverem configurados.
* **IP externo pode mudar** se for dinâmico → use Static IP se quiser acesso consistente.

---

## 12. Observações gerais

* **Node.js / npm**: verificar compatibilidade entre versões do Node e npm.
* **Firewall**: para VMs normais, abrir portas TCP para permitir acesso externo (não necessário para Cloud Shell Web Preview).
* **PM2**: mantém a aplicação online mesmo que a sessão SSH seja encerrada.

---

### ✅ Resumo do fluxo de trabalho

1. Clonar repositório
1.5 cd name-repositório
2. Configurar `.env` + nano
3. Instalar dependências (`npm install`)
4. Testar com `npm start`
5. Parar Node (`Ctrl+C`)
6. Instalar PM2 (`sudo npm install -g pm2`)
7. Rodar com PM2 (`pm2 start ...` + `pm2 save`)
8. Configurar startup (`pm2 startup`)
9. Testar localmente (`curl localhost:3000`)
10. Acessar via Web Preview ou configurar firewall/IP externo
11. R
