Existem 3 jeitos principais de conectar via SSH:

Direto pelo navegador (console da GCP)

Via terminal local (VS Code, PowerShell, ou Linux/macOS Terminal)

Via cliente SSH externo (PuTTY, MobaXterm, etc)

🚀 1️⃣ Método mais fácil — Console da GCP
✅ Passos:

Vá para o Google Cloud Console → Compute Engine → VM instances

Clique no botão azul "SSH" ao lado da sua VM.

Ele abrirá um terminal no navegador, já autenticado.

👉 Pronto! Você está dentro da máquina virtual.

💻 2️⃣ Método profissional — Conectar via terminal (VS Code ou PowerShell)

Esse é o método ideal para quem quer trabalhar com VS Code Remote SSH, deploys ou automação.

🧩 Etapa A: Verifique as credenciais da sua VM

No console da GCP:

Vá até Compute Engine → VM Instances

Clique na sua VM

Copie:

External IP

Username (geralmente seu e-mail sem @gmail.com)

Zone (ex: us-central1-a)

🧩 Etapa B: Gere ou use uma chave SSH
🔹 Se ainda não tem:

No terminal local (Windows PowerShell, Linux ou macOS):

ssh-keygen -t rsa -f ~/.ssh/gcp-key -C "rian"


Isso vai gerar:

~/.ssh/gcp-key → chave privada

~/.ssh/gcp-key.pub → chave pública

🧩 Etapa C: Adicione a chave pública no GCP

Vá em:
Compute Engine → Metadata → SSH Keys

Clique em Add SSH Key

Cole o conteúdo da sua gcp-key.pub

Salve

🧩 Etapa D: Conecte via terminal

Agora, basta executar no terminal (substitua IP e usuário):

ssh -i ~/.ssh/gcp-key rian@EXTERNAL_IP


Exemplo:

ssh -i ~/.ssh/gcp-key rian@34.123.45.67


✅ Pronto, você está dentro da sua VM pelo terminal!

🧰 3️⃣ Conectar via VS Code (modo prático para desenvolvedores)

No VS Code, instale a extensão:
🔹 Remote - SSH

Pressione Ctrl + Shift + P → digite Remote-SSH: Add New SSH Host

Adicione:

ssh -i ~/.ssh/gcp-key rian@EXTERNAL_IP


Depois clique em “Connect to Host” → “rian@EXTERNAL_IP”

VS Code abrirá uma nova janela conectada diretamente à VM GCP, como se fosse uma máquina local.

🔒 Dicas de segurança
Dica	Explicação
🔑 Use chaves SSH (nunca senha)	Muito mais seguro
🚫 Evite deixar porta 22 aberta ao público	Use firewall restrito ao seu IP
🕒 Remova chaves antigas	Mantenha acesso limpo
💾 Faça backup da chave privada	Se perder, perde o acesso
🧩 Extra: comando alternativo com gcloud

Se tiver o SDK do GCP instalado localmente:

gcloud compute ssh rian@vm-name --zone=us-central1-a


Ele usa sua conta Google automaticamente e é ótimo para automação.