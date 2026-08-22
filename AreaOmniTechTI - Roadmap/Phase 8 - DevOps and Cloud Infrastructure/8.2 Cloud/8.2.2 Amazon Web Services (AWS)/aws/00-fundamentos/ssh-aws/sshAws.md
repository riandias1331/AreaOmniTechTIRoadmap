# ☁️ Guia de Acesso SSH à AWS EC2 (Windows)

Este guia descreve o processo de configuração de permissões e conexão via SSH em instâncias AWS utilizando o PowerShell.

## 1. O Problema das Permissões
O protocolo SSH exige que a chave privada (`.pem`) seja protegida. No Linux, usa-se `chmod 400`. No Windows, precisamos remover a herança de permissões e dar acesso exclusivo ao seu usuário.

## 2. Configurando o Arquivo de Chave (.pem)
Execute os comandos abaixo na pasta onde a chave está localizada:

<!-- ```powershell -->
*copie
# 1. Redefine as permissões do arquivo
icacls.exe "Aws-key-ssh.pem" /reset

# 2. Concede permissão de leitura apenas ao seu usuário atual
icacls.exe "Aws-key-ssh.pem" /grant:r "$($env:USERNAME):(R)"

# 3. Remove a herança de permissões de outros usuários/grupos
icacls.exe "Aws-key-ssh.pem" /inheritance:r

ssh -i "Aws-key-ssh.pem" ubuntu@ec2-3-136-155-17.us-east-2.compute.amazonaws.com
** copie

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