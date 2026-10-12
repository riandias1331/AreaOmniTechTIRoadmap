# Comandos Linux

Abaixo estão alguns comandos básicos do Linux para ajudar no dia a dia:

## Comandos de Navegação
- `pwd` - Mostra o diretório atual.
- `ls` - Lista arquivos e diretórios.
- `cd [diretório]` - Navega para o diretório especificado.


## Comandos de Manipulação de Arquivos
- `touch [arquivo]` - Cria um arquivo vazio.
- `cp [origem] [destino]` - Copia arquivos ou diretórios.
- `mv [origem] [destino]` - Move ou renomeia arquivos/diretórios.
- `rm [arquivo]` - Remove arquivos.
- `rm -r [diretório]` - Remove diretórios recursivamente.

## Comandos de Sistema
- `uname -a` - Mostra informações do sistema.
- `df -h` - Exibe o uso de disco.
- `top` - Monitora processos em tempo real.

## Permissões
- `chmod [permissões] [arquivo]` - Altera permissões de arquivos.
- `chown [usuário:grupo] [arquivo]` - Altera o proprietário de um arquivo.

## Rede
- `ping [endereço]` - Testa conectividade com um host.
- `ifconfig` ou `ip addr` - Exibe configurações de rede.

## Outros
- `man [comando]` - Mostra o manual de um comando.
- `echo [texto]` - Exibe texto no terminal.
- `grep [padrão] [arquivo]` - Busca por padrões em arquivos.

> **Nota:** Use `sudo` antes de comandos para executar como administrador, se necessário.


linux_skills:
  - task: "Navigate directories"
    completed: true
    commands:
      - "cd nome_da_pasta"
      - "ls"
      - "ls -la"
      - "mkdir nova_pasta"

  - task: "Create and delete files"
    completed: false
    commands:
      - "touch novo_arquivo.txt"
      - "rm arquivo.txt"
      - "rm -r pasta"  # Remove diretório

  - task: "Modify permissions with chmod and use sudo"
    completed: false
    commands:
      - "chmod +x script.sh"      # Torna executável
      - "chmod 755 arquivo"       # Permissões rwxr-xr-x
      - "sudo comando"            # Executa como root
      - "sudo apt update"         # Exemplo com apt

  - task: "Monitor processes"
    completed: false
    commands:
      - "ps aux"                  # Lista todos os processos
      - "top"                     # Monitor em tempo real
      - "kill PID"                # Encerra processo com PID
      - "kill -9 PID"             # Força encerramento

  - task: "Write a simple Bash script"
    completed: false
    commands:
      - |
        echo '#!/bin/bash' > meu_script.sh
        echo 'echo \"Olá, mundo!\"' >> meu_script.sh
        chmod +x meu_script.sh
        ./meu_script.sh

  - task: "Set up environment variables in a .env file"
    completed: false
    commands:
      - |
        echo "API_KEY=123456" > .env
        echo "DB_HOST=localhost" >> .env
      - "cat .env"
      - "export $(cat .env | xargs)"  # Carrega as variáveis no shell atual

  - resource: "Complete 'Linux Basics: The Command Line Interface' on Coursera"
    completed: false
    link: "https://www.coursera.org/learn/linux-basics"

  - resource: "OverTheWire Bandit (terminal practice)"
    completed: false
    link: "https://overthewire.org/wargames/bandit/"

  - resource: "The Linux Command Line by William Shotts"
    completed: false
    link: "http://linuxcommand.org/tlcl.php"
