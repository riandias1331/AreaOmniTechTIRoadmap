#!/bin/bash
apt update 
apt -y install apache2
echo "Hello world from $(hostname) $(hostname -I)" > /var/www/html/index.html



##



#!/bin/bash
# Atualiza pacotes
apt update -y && apt upgrade -y

# Instala Apache2 se não estiver instalado
if ! dpkg -l | grep -qw apache2; then
    apt -y install apache2
fi

# Cria página inicial
echo "Hello world from $(hostname) $(hostname -I)" > /var/www/html/index.html

# Reinicia Apache para garantir que está rodando
systemctl restart apache2
systemctl enable apache2
