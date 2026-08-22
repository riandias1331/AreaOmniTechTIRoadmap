# 🐧 100 Comandos Linux Essenciais

Guia prático com exemplos reais para dominar o terminal Linux.

---

## 📂 Navegação e Filesystem

### 1. `pwd` — Print Working Directory
```bash
pwd
# /home/usuario/projetos
```

### 2. `ls` — List directory
```bash
ls                    # Listar arquivos
ls -la                # Listar tudo com detalhes
ls -lh                # Com tamanho legível (human-readable)
ls -S                 # Ordenar por tamanho
ls -t                 # Ordenar por data
ls ~/Documents        # Listar pasta específica
```

### 3. `cd` — Change directory
```bash
cd ~/Documents        # Ir para Documents
cd ..                 # Subir um nível
cd -                  # Voltar para pasta anterior
cd /                  # Ir para raiz
cd ~                  # Ir para home
```

### 4. `mkdir` — Make directory
```bash
mkdir minha_pasta
mkdir -p a/b/c/d      # Criar aninhados
```

### 5. `rmdir` — Remove directory (vazio)
```bash
rmdir pasta_vazia
```

### 6. `rm` — Remove arquivo/pasta
```bash
rm arquivo.txt
rm -r pasta/          # Remover recursivamente
rm -f arquivo         # Força sem confirmar
rm -rf pasta/         # Força recursivo (CUIDADO!)
```

### 7. `cp` — Copy
```bash
cp arquivo.txt backup.txt
cp -r pasta/ copia_pasta/   # Copiar pasta recursiva
cp arquivo.txt ~/Documents/ # Copiar para outra pasta
```

### 8. `mv` — Move/Rename
```bash
mv arquivo_antigo.txt arquivo_novo.txt
mv arquivo.txt ~/Documents/
mv pasta/ nova_localizacao/
```

### 9. `touch` — Create empty file / update timestamp
```bash
touch novo_arquivo.txt
touch -t 202301011200 arquivo.txt  # Atualizar timestamp
```

### 10. `file` — Determine file type
```bash
file documento.pdf
# documento.pdf: PDF document, version 1.4
```

---

## 📄 Visualização de Arquivos

### 11. `cat` — Concatenate and display
```bash
cat arquivo.txt
cat file1.txt file2.txt         # Exibir múltiplos
cat arquivo.txt | less          # Paginar
```

### 12. `less` / `more` — Paginador
```bash
less arquivo_grande.txt
# Navegar: Space (próxima página), q (sair), / (buscar)
```

### 13. `head` — Show first lines
```bash
head arquivo.txt                # Primeiras 10 linhas
head -n 20 arquivo.txt          # 20 linhas
head -c 100 arquivo.txt         # Primeiros 100 bytes
```

### 14. `tail` — Show last lines
```bash
tail arquivo.txt
tail -n 50 arquivo.txt          # Últimas 50 linhas
tail -f arquivo.log             # Follow (monitorar em tempo real)
```

### 15. `wc` — Word/line count
```bash
wc arquivo.txt                  # Linhas, palavras, bytes
wc -l arquivo.txt               # Apenas linhas
wc -w arquivo.txt               # Apenas palavras
```

### 16. `grep` — Search text
```bash
grep "palavra" arquivo.txt
grep -i "palavra" arquivo.txt   # Case-insensitive
grep -r "palavra" pasta/        # Recursivo
grep -E "regex_pattern" arquivo.txt
grep -v "palavra" arquivo.txt   # Inverter (tudo MENOS)
grep -c "palavra" arquivo.txt   # Contar matches
```

### 17. `find` — Search files
```bash
find . -name "*.txt"
find / -type f -name "arquivo.txt"
find . -type d -name pasta
find . -size +100M              # Arquivos maiores que 100MB
find . -mtime -7                # Modificados nos últimos 7 dias
find . -name "*.log" -delete    # Deletar matches
```

### 18. `locate` — Quick file search
```bash
locate arquivo.txt
updatedb                        # Atualizar database
```

### 19. `diff` — Compare files
```bash
diff arquivo1.txt arquivo2.txt
diff -u arquivo1.txt arquivo2.txt  # Unified format
diff -r pasta1/ pasta2/            # Comparar pastas
```

### 20. `sed` — Stream editor
```bash
sed 's/antigo/novo/' arquivo.txt           # Substituir (primeira ocorrência)
sed 's/antigo/novo/g' arquivo.txt          # Substituir todas
sed '5d' arquivo.txt                       # Deletar linha 5
sed -i 's/antigo/novo/g' arquivo.txt       # Editar in-place
```

---

## 🔍 Busca e Filtros

### 21. `awk` — Text processing
```bash
awk '{print $1}' arquivo.txt                # Imprimir primeira coluna
awk -F: '{print $1}' /etc/passwd            # Usar : como separator
awk '{sum+=$1} END {print sum}' numeros.txt # Somar coluna
```

### 22. `cut` — Extract columns
```bash
cut -d: -f1 /etc/passwd         # Campo 1, delimiter :
cut -c1-10 arquivo.txt          # Caracteres 1-10
```

### 23. `sort` — Sort lines
```bash
sort arquivo.txt
sort -r arquivo.txt             # Reverse
sort -n numeros.txt             # Numeric sort
sort -u arquivo.txt             # Unique (remove duplicados)
sort -k2 arquivo.txt            # Sort by field 2
```

### 24. `uniq` — Remove duplicates
```bash
uniq arquivo.txt                # Remove linhas duplicadas adjacentes
uniq -c arquivo.txt             # Count ocorrências
uniq -d arquivo.txt             # Mostrar apenas duplicatas
```

### 25. `tr` — Translate characters
```bash
tr 'a-z' 'A-Z' < arquivo.txt    # Minúscula → maiúscula
tr -d '0-9' < arquivo.txt       # Remover números
```

---

## 🔐 Permissões e Ownership

### 26. `chmod` — Change mode (permissões)
```bash
chmod 755 script.sh             # rwxr-xr-x
chmod 644 arquivo.txt           # rw-r--r--
chmod u+x script.sh             # Adicionar execute ao owner
chmod -R 755 pasta/             # Recursivo
```

**Tabela de permissões:**
```
r (read) = 4
w (write) = 2
x (execute) = 1

7 = rwx (4+2+1)
6 = rw- (4+2)
5 = r-x (4+1)
4 = r-- (4)
0 = --- (0)

755 = rwxr-xr-x (owner full, others read+exec)
644 = rw-r--r-- (owner read+write, others read)
```

### 27. `chown` — Change owner
```bash
chown usuario arquivo.txt
chown usuario:grupo arquivo.txt
chown -R usuario:grupo pasta/   # Recursivo
```

### 28. `chgrp` — Change group
```bash
chgrp grupo arquivo.txt
```

### 29. `umask` — Set default permissions
```bash
umask
umask 022               # Novo padrão
```

### 30. `sudo` — Superuser do
```bash
sudo apt update
sudo -l                 # Listar permissões
sudo -u usuario cmd     # Rodar como outro usuário
```

---

## 👤 Usuários e Grupos

### 31. `whoami` — Current user
```bash
whoami
```

### 32. `id` — User and group info
```bash
id
id usuario
```

### 33. `useradd` — Add user
```bash
useradd novo_usuario
useradd -m -s /bin/bash usuario  # Com home e shell
```

### 34. `userdel` — Delete user
```bash
userdel usuario
userdel -r usuario      # Remove home também
```

### 35. `passwd` — Change password
```bash
passwd
passwd usuario
```

### 36. `groupadd` — Add group
```bash
groupadd novo_grupo
```

### 37. `groups` — Show user groups
```bash
groups
groups usuario
```

### 38. `su` — Switch user
```bash
su - usuario            # Switch com environment
su                      # Switch para root
```

### 39. `whoami` vs `logname` — User info
```bash
whoami          # Usuário efetivo (pode ser diferente se su)
logname         # Usuário que fez login
```

### 40. `w` / `who` — See logged-in users
```bash
w
who
```

---

## 📊 Sistema e Recursos

### 41. `uname` — System info
```bash
uname -a                # Tudo
uname -s                # Sistema
uname -r                # Release
```

### 42. `lsb_release` — Linux distro info
```bash
lsb_release -a
```

### 43. `df` — Disk free
```bash
df
df -h                   # Human-readable
df -i                   # Inodes
```

### 44. `du` — Disk usage
```bash
du -h                   # Tamanho do diretório
du -sh ~/               # Total da home
du -h -d1 ./            # Apenas nível 1 de profundidade
```

### 45. `free` — Memory info
```bash
free
free -h                 # Human-readable
free -m                 # Em MB
```

### 46. `top` — Process monitor (interativo)
```bash
top
# Quit: q
# Sort by CPU: Shift+P
# Sort by Memory: Shift+M
```

### 47. `htop` — Improved top
```bash
htop
# Mais amigável, colorido, interativo
```

### 48. `ps` — Process snapshot
```bash
ps
ps aux                  # Todos processos com detalhes
ps -eo pid,user,comm,%cpu,%mem  # Formato customizado
ps -ef | grep programa  # Encontrar processo
```

### 49. `pgrep` — Process grep
```bash
pgrep bash              # PID de bash
pgrep -a bash           # Com argumentos
pgrep -u usuario        # Por usuário
```

### 50. `kill` — Terminate process
```bash
kill 1234               # SIGTERM (graceful)
kill -9 1234            # SIGKILL (força)
kill -15 1234           # SIGTERM (igual ao default)
killall firefox         # Matar todos pelo nome
```

---

## 📡 Networking

### 51. `ifconfig` / `ip` — Network config
```bash
ifconfig
ip addr show
ip link show
```

### 52. `ping` — Test connectivity
```bash
ping google.com
ping -c 4 google.com    # 4 packets
```

### 53. `netstat` — Network statistics
```bash
netstat
netstat -tulpn          # TCP/UDP listening ports
netstat -an | grep ESTABLISHED
```

### 54. `ss` — Socket statistics (moderno)
```bash
ss -tulpn               # Listening ports
ss -an | grep ESTABLISHED
```

### 55. `nc` / `ncat` — Netcat (network Swiss-army knife)
```bash
nc -l -p 8000           # Listen on port 8000
nc localhost 8000       # Connect to port
```

### 56. `curl` — Transfer data
```bash
curl https://google.com
curl -o arquivo.html https://site.com
curl -X POST -d "data=value" https://api.com
curl -H "Authorization: Bearer TOKEN" https://api.com
```

### 57. `wget` — Download files
```bash
wget https://arquivo.com/file.zip
wget -r https://site.com        # Recursivo
wget -c https://arquivo.com     # Continue
```

### 58. `ssh` — Secure shell
```bash
ssh usuario@servidor.com
ssh -i chave.pem usuario@servidor.com
ssh -p 2222 usuario@servidor.com
```

### 59. `scp` — Secure copy
```bash
scp arquivo.txt usuario@servidor.com:~/
scp usuario@servidor.com:~/arquivo.txt ./
scp -r pasta/ usuario@servidor.com:~/
```

### 60. `sftp` — Secure FTP
```bash
sftp usuario@servidor.com
# get/put/ls/cd...
```

---

## 🔧 Processos e Jobs

### 61. `bg` / `fg` — Background/Foreground
```bash
comando &               # Executar em background
bg %1                   # Mandar para background
fg %1                   # Trazer para foreground
jobs                    # Listar jobs
```

### 62. `nohup` — No hangup (continuar após logout)
```bash
nohup python script.py &
nohup python script.py > output.log 2>&1 &
```

### 63. `screen` / `tmux` — Terminal multiplexer
```bash
screen
# Ctrl+A, C = nova janela
# Ctrl+A, D = detach
screen -r               # Reattach

tmux new-session -s work
tmux attach -t work
```

### 64. `strace` — Trace system calls
```bash
strace ls
strace -e trace=open,read ls
```

### 65. `lsof` — List open files
```bash
lsof
lsof -p 1234            # Por PID
lsof -i :8080           # Por porta
```

---

## 📦 Packages e Software

### 66. `apt` / `apt-get` — Debian/Ubuntu package manager
```bash
apt update              # Atualizar índice
apt upgrade             # Atualizar pacotes
apt install pacote
apt remove pacote
apt search termo
apt show pacote
```

### 67. `yum` / `dnf` — RedHat/Fedora package manager
```bash
yum update
yum install pacote
yum remove pacote
```

### 68. `dpkg` — Debian package tool
```bash
dpkg -l                 # Listar instalados
dpkg -i pacote.deb      # Instalar
dpkg -r pacote          # Remove
dpkg -S /caminho/arquivo # Qual pacote contém arquivo?
```

### 69. `snap` — Ubuntu snap packages
```bash
snap list
snap install pacote
snap remove pacote
```

### 70. `flatpak` — Universal package manager
```bash
flatpak search pacote
flatpak install pacote
```

---

## 🔗 Links e Symbolic Links

### 71. `ln` — Create link
```bash
ln -s /caminho/original link_simbolico
ln arquivo.txt copia_dura        # Hard link
```

### 72. `readlink` — Show symlink target
```bash
readlink link_simbolico
readlink -f link_simbolico       # Full path
```

---

## 🗜️ Compression e Archives

### 73. `tar` — Tape archive
```bash
tar -czf arquivo.tar.gz pasta/   # Create gzip
tar -xzf arquivo.tar.gz          # Extract gzip
tar -cf arquivo.tar pasta/       # Create uncompressed
tar -tf arquivo.tar              # List contents
tar -xf arquivo.tar -C /destino/ # Extract to destination
```

### 74. `gzip` / `gunzip` — Compress
```bash
gzip arquivo.txt                 # Cria arquivo.txt.gz
gunzip arquivo.txt.gz
```

### 75. `bzip2` / `bunzip2` — Compress (better)
```bash
bzip2 arquivo.txt
bunzip2 arquivo.txt.bz2
```

### 76. `zip` / `unzip` — ZIP archives
```bash
zip -r arquivo.zip pasta/
unzip arquivo.zip
unzip -l arquivo.zip             # List
unzip -d /destino arquivo.zip    # Extract to destination
```

---

## 📝 Text Editors

### 77. `nano` — Simple editor
```bash
nano arquivo.txt
# Ctrl+X = exit, Ctrl+S = save
```

### 78. `vi` / `vim` — Advanced editor
```bash
vim arquivo.txt
# i = insert, Esc = normal, :wq = save+quit
```

### 79. `echo` — Print text
```bash
echo "Olá Mundo"
echo -n "sem newline"
echo -e "com\nescape"
```

### 80. `cat > arquivo.txt` — Create file with content
```bash
cat > arquivo.txt << EOF
primeira linha
segunda linha
EOF
```

---

## 🔐 Encryption e Security

### 81. `ssh-keygen` — Generate SSH key
```bash
ssh-keygen -t rsa -b 4096
ssh-keygen -t ed25519
```

### 82. `gpg` — GNU Privacy Guard
```bash
gpg --gen-key
gpg -e arquivo.txt              # Encrypt
gpg -d arquivo.txt.gpg          # Decrypt
```

### 83. `openssl` — SSL/TLS toolkit
```bash
openssl version
openssl req -x509 -newkey rsa:2048 -keyout key.pem -out cert.pem
```

### 84. `md5sum` / `sha256sum` — File checksum
```bash
md5sum arquivo.txt
sha256sum arquivo.txt
sha256sum -c checksums.txt      # Verify
```

---

## 🕐 Time e Scheduling

### 85. `date` — Show/set date
```bash
date
date '+%Y-%m-%d %H:%M:%S'
date -d "tomorrow"
```

### 86. `cal` — Calendar
```bash
cal
cal 2024
```

### 87. `uptime` — System uptime
```bash
uptime
```

### 88. `timedatectl` — Time/date settings
```bash
timedatectl
timedatectl set-timezone America/Sao_Paulo
```

### 89. `cron` / `crontab` — Schedule tasks
```bash
crontab -e              # Edit
crontab -l              # List
# Format: minute hour day month dayofweek command
# 0 2 * * * /path/to/script.sh  (todos dias às 2AM)
```

### 90. `at` — One-time schedule
```bash
at 14:30
# Digitar comando, Ctrl+D
atq                     # List scheduled
atrm 1                  # Remove job 1
```

---

## 🔎 Busca Avançada

### 91. `whereis` — Locate command
```bash
whereis ls
whereis python
```

### 92. `which` — Find command in PATH
```bash
which python
which ls
```

### 93. `type` — Show command type
```bash
type ls
type cd
```

### 94. `man` — Manual pages
```bash
man ls
man -k search_term      # Search
man -s 2 open           # Section 2
```

---

## 📊 Logging e Monitoring

### 95. `journalctl` — System journal (systemd)
```bash
journalctl
journalctl -u nginx     # Serviço específico
journalctl -f           # Follow
journalctl --since "1 hour ago"
```

### 96. `dmesg` — Kernel messages
```bash
dmesg
dmesg | tail -20
dmesg | grep error
```

### 97. `syslog` / `rsyslog` — System logging
```bash
tail /var/log/syslog
tail /var/log/messages
```

### 98. `watch` — Execute periodically
```bash
watch -n 2 'ps aux | grep python'  # A cada 2 segundos
```

---

## 🎯 Misc

### 99. `history` — Command history
```bash
history
history | grep comando
!123                    # Executar comando 123
!!                      # Executar último comando
```

### 100. `alias` — Create shortcuts
```bash
alias ll='ls -lah'
alias gcm='git commit -m'
alias py='python3'
alias c='clear'
```

---

## 📚 Quick Reference Table

| Tarefa | Comando |
|---|---|
| Listar arquivos | `ls -la` |
| Navegar | `cd /caminho` |
| Procurar arquivo | `find . -name "*padrão*"` |
| Procurar texto | `grep -r "texto"` |
| Ver arquivo | `cat arquivo.txt` |
| Editar arquivo | `nano arquivo.txt` ou `vim` |
| Copiar | `cp origem destino` |
| Mover/Renomear | `mv antigo novo` |
| Deletar | `rm arquivo` |
| Ver permissões | `ls -la` |
| Mudar permissões | `chmod 755 arquivo` |
| Ver espaço em disco | `df -h` |
| Ver processos | `ps aux` ou `top` |
| Matar processo | `kill -9 PID` |
| Conectar SSH | `ssh user@server` |
| Copiar por SSH | `scp arquivo user@server:~/` |
| Instalar pacote | `apt install pacote` |
| Descompactar | `tar -xzf arquivo.tar.gz` |

---

## 🧠 Dicas Produtivas

1. **Pipes** — Encadear comandos
   ```bash
   ps aux | grep python | grep -v grep
   ```

2. **Redireção** — Redirecionar output
   ```bash
   comando > arquivo.txt           # Sobrescrever
   comando >> arquivo.txt          # Append
   comando 2> erro.txt             # Stderr
   comando > saida.txt 2>&1        # Tudo
   ```

3. **Wildcards** — Globbing
   ```bash
   ls *.txt                        # Todos .txt
   ls teste[123].txt               # teste1.txt, teste2.txt
   ls -d */                        # Apenas pastas
   ```

4. **Command substitution**
   ```bash
   echo "Hoje é $(date +%Y-%m-%d)"
   ```

5. **Backgrounding**
   ```bash
   comando &                       # Run in background
   Ctrl+Z então bg                 # Move para background
   fg                              # Trazer para foreground
   ```

---

Dominar esses 100 comandos faz você um power user de Linux! 🚀
