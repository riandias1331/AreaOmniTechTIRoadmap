sudo su
apt update 
apt install apache2
ls /var/www/html
echo "Hello World!"
echo "Hello World!" > /var/www/html/index.html
echo $(hostname)
echo $(hostname -i)
echo "Hello World from $(hostname)"
echo "Hello World from $(hostname) $(hostname -i)"
echo "Hello world from $(hostname) $(hostname -i)" > /var/www/html/index.html
sudo service apache2 start



1. Conectar via SSH

No Google Cloud Console:

Vá em Compute Engine → Instâncias de VM

Clique na sua instância

Clique em Conectar → SSH (abre no navegador)
ou use o terminal local:

gcloud compute ssh NOMEDAVM --zone=us-central1-a


Isso te coloca dentro da máquina Linux remota (como se fosse seu PC, mas na nuvem).

⚙️ 2. Comandos explicados

Agora, dentro da VM:

Elevar para superusuário
sudo su


👉 Transforma você em root (usuário administrador).

Atualizar pacotes
apt update


👉 Atualiza a lista de pacotes disponíveis no Ubuntu/Debian.

Instalar o Apache
apt install apache2


👉 Instala o servidor web Apache, que responde a requisições HTTP.

Ver arquivos do Apache
ls /var/www/html


👉 Mostra os arquivos que o Apache serve por padrão.
O arquivo principal é o index.html.

Criar conteúdo para o site
echo "Hello World!"


👉 Só imprime a mensagem no terminal.

echo "Hello World!" > /var/www/html/index.html


👉 Cria um novo arquivo index.html com esse conteúdo.
Se você abrir http://EXTERNAL_IP_DA_VM/ no navegador, verá "Hello World!".

Usando o hostname
echo $(hostname)


👉 Mostra o nome da máquina (ex: instance-1).

echo $(hostname -i)


👉 Mostra o IP interno da VM na rede do Google.

echo "Hello World from $(hostname)"


👉 Escreve "Hello World from instance-1".

echo "Hello World from $(hostname) $(hostname -i)"


👉 Junta hostname + IP interno.

echo "Hello world from $(hostname) $(hostname -i)" > /var/www/html/index.html


👉 Atualiza o index.html com essa mensagem personalizada.

Iniciar o Apache
sudo service apache2 start


👉 Liga o servidor Apache (caso ainda não esteja rodando).

Agora, se você acessar:

http://SEU_IP_EXTERNO_DA_VM/


vai aparecer a frase que você gravou no index.html.

🚀 O que você fez na prática

Criou uma máquina na nuvem (VM).

Conectou nela via SSH.

Instalou o Apache.

Colocou um site básico que responde pelo navegador.

Isso é o passo inicial para hospedar sites e APIs na Google Cloud.




##


#!/bin/bash
apt update 
apt -y install apache2
echo "Hello world from $(hostname) $(hostname -I)" > /var/www/html/index.html