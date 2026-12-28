#!/bin/bash
apt update -y
apt install -y nginx
systemctl start nginx
echo "Servidor iniciado com sucesso!" > /var/www/html/index.html


##

Automation (in vm gcp)
Startup script
#!/bin/bash
apt update -y
apt install -y nginx
systemctl start nginx
echo "Servidor iniciado com sucesso!" > /var/www/html/index.html

You can choose to specify a startup script that will run when your instance boots up or restarts. Startup scripts can be used to install software and updates, and to ensure that services are running within the virtual machine. Learn more 
Sole tenancy