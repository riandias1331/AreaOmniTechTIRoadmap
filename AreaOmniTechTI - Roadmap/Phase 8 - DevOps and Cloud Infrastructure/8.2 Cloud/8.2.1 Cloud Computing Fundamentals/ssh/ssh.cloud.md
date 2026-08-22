🔑 SSH para Cloud — Aula Completa
1. O que é SSH?

SSH (Secure Shell) é um protocolo que permite acesso remoto seguro a servidores (Linux geralmente).

Você usa chaves SSH (par de public/private key) ou senha (menos usado em cloud).

Porta padrão: 22.

2. Fluxo de uso de SSH na Cloud

Criar/usar um par de chaves (ssh-keygen ou gerado pela própria cloud).

Associar a chave pública à VM/instância.

Conectar com a chave privada no seu PC:

ssh -i chave.pem usuario@ip-publico

3. Comandos essenciais de SSH (funcionam em todas clouds)
📌 Geração de chave SSH
ssh-keygen -t rsa -b 4096 -C "seu_email@example.com"


Cria ~/.ssh/id_rsa (privada) e ~/.ssh/id_rsa.pub (pública).

A pública vai pra cloud, a privada fica com você.

📌 Conectar a um servidor
ssh -i ~/.ssh/minha-chave.pem usuario@ip-publico


-i → especifica a chave privada.

usuario → varia por cloud:

AWS → ec2-user (Amazon Linux) ou ubuntu (Ubuntu)

GCP → usuario do gcloud

Azure → azureuser (padrão)

📌 Copiar arquivos via SSH (SCP)
scp -i ~/.ssh/minha-chave.pem arquivo.txt usuario@ip-publico:/home/usuario/

📌 Túnel SSH (redirecionar porta)
ssh -L 8080:localhost:80 usuario@ip-publico


Abre sua porta local 8080 conectada na porta 80 do servidor.

4. Diferenças por Cloud
🌩️ AWS (EC2)

Chaves geradas ao criar instância.

Exemplo:

ssh -i minha-chave.pem ec2-user@IP_DA_INSTANCIA

🌩️ GCP (Compute Engine)

Pode gerar chave com ssh-keygen ou deixar o gcloud cuidar.

Exemplo:

gcloud compute ssh usuario@instancia --zone=us-central1-a


Também pode usar SSH padrão se já tiver chave pública associada:

ssh -i ~/.ssh/id_rsa usuario@IP

🌩️ Azure (VM)

Cria VM com chave pública.

Exemplo:

ssh -i ~/.ssh/id_rsa azureuser@IP_PUBLICO

5. Comandos obrigatórios que você deve dominar

ssh-keygen → gerar chaves

ssh -i chave.pem usuario@ip → conectar

scp → transferir arquivos

gcloud compute ssh (GCP)

az vm ssh (Azure CLI — novo)

chmod 400 chave.pem → dar permissão correta na chave (muito usado na AWS).

6. Comandos que funcionam em todas as clouds

✅ ssh-keygen
✅ ssh -i chave.pem usuario@ip
✅ scp (para enviar/baixar arquivos)
✅ ssh -L (túnel)

👉 Resumindo: se você dominar ssh-keygen, ssh -i, scp, chmod 400 e túnel SSH, você já consegue entrar em AWS, GCP e Azure sem dor de cabeça.

Quer que eu monte um checklist prático de SSH para Cloud (AWS, GCP e Azure), tipo passo a passo do que fazer em cada uma, como se fosse seu guia rápido no terminal?

Você disse:
crie um unico arquivo ssh com tudo isso
O ChatGPT disse:

Beleza, Rian! Vou montar um arquivo .md pronto para o VSCode, completo, que você pode usar como guia único de SSH para Cloud (AWS, GCP, Azure).

# SSH para Cloud (AWS, GCP, Azure)

## 1. O que é SSH
- **SSH (Secure Shell)**: protocolo de acesso remoto seguro a servidores Linux.
- Usa **chaves SSH** (par `public/private`) ou senha.
- Porta padrão: **22**.

---

## 2. Fluxo de uso de SSH na Cloud
1. Criar/usar um **par de chaves** (`ssh-keygen` ou gerado pela cloud).
2. Associar a **chave pública** à VM/instância.
3. Conectar com a **chave privada** no seu PC:
```bash
ssh -i chave.pem usuario@ip-publico

3. Comandos essenciais de SSH (funcionam em todas as clouds)
Geração de chave SSH
ssh-keygen -t rsa -b 4096 -C "seu_email@example.com"


Cria ~/.ssh/id_rsa (privada) e ~/.ssh/id_rsa.pub (pública).

A pública vai para a cloud, a privada fica com você.

Conectar a um servidor
ssh -i ~/.ssh/minha-chave.pem usuario@ip-publico


-i → especifica a chave privada.

usuario varia por cloud:

AWS → ec2-user (Amazon Linux) ou ubuntu (Ubuntu)

GCP → usuario do gcloud

Azure → azureuser (padrão)

Copiar arquivos via SSH (SCP)
scp -i ~/.ssh/minha-chave.pem arquivo.txt usuario@ip-publico:/home/usuario/

Túnel SSH (redirecionar porta)
ssh -L 8080:localhost:80 usuario@ip-publico


Abre sua porta local 8080 conectada na porta 80 do servidor.

4. Diferenças por Cloud
AWS (EC2)

Chaves geradas ao criar instância.

ssh -i minha-chave.pem ec2-user@IP_DA_INSTANCIA

GCP (Compute Engine)

Pode gerar chave com ssh-keygen ou usar o gcloud.

gcloud compute ssh usuario@instancia --zone=us-central1-a


Ou SSH padrão:

ssh -i ~/.ssh/id_rsa usuario@IP

Azure (VM)

Cria VM com chave pública.

ssh -i ~/.ssh/id_rsa azureuser@IP_PUBLICO

5. Comandos obrigatórios para dominar

ssh-keygen → gerar chaves

ssh -i chave.pem usuario@ip → conectar

scp → transferir arquivos

gcloud compute ssh → GCP

az vm ssh → Azure CLI

chmod 400 chave.pem → permissão correta da chave

6. Comandos que funcionam em todas as clouds

✅ ssh-keygen
✅ ssh -i chave.pem usuario@ip
✅ scp
✅ ssh -L

Dicas rápidas

Sempre use chmod 400 na chave privada (chmod 400 chave.pem)

Guarde a chave privada em ~/.ssh/

Teste a conexão antes de configurar scripts ou deploy

Para GCP e Azure, você também pode usar a CLI deles (gcloud, az) para simplificar