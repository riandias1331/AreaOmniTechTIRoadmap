32 linhas

GNU/Linux -> kernel Linux unido às ferramentas GNU (shell, utilitários) formando o sistema operacional.
Terminal, Shell e CLI -> terminal exibe o texto; shell (Bash/Zsh) interpreta comandos via CLI.
Filesystem Hierarchy -> árvore única iniciada em / (/etc config, /home usuários, /var logs, /bin binários).
Boot Process e systemd -> firmware (UEFI) → bootloader (GRUB) → kernel → systemd (PID 1) inicia serviços.
Navegação Linux -> pwd, ls -la, cd, mkdir, cp, mv, rm -r, touch.
Texto e Busca Linux -> cat, less, head, tail -f, grep, find, man / --help.
Pipes e Encadeamento -> | liga saída à entrada; > / >> redirecionam; && só roda se o anterior der certo.
Disco e Sistema Linux -> df -h (espaço livre), du -sh (tamanho de pasta), free -h (RAM), uname -a.
macOS Essenciais -> Zsh + Homebrew (brew); open abre apps/pastas, diskutil (discos), networksetup/scutil (rede).
Windows CMD -> dir, tree, copy, move, del, type, findstr, where, ipconfig, tracert, tasklist/taskkill.
Windows PowerShell -> orientado a objetos com cmdlets: Get-ChildItem, Get-Process, Get-Service, Get-Help.
Usuários e Grupos -> root (admin total), sudo (execução elevada), useradd, passwd, usermod.
Permissões (rwx) -> chmod altera leitura (4), escrita (2) e execução (1); chown altera dono e grupo.
Permissões Especiais -> SUID (roda como dono), SGID (herda grupo da pasta), Sticky Bit (só o dono apaga no /tmp).
Processos e Sinais -> cada execução tem um PID; ps aux, top/htop, kill -9 e & (background).
Serviços e Agendamento -> systemctl gerencia serviços, journalctl lê logs e cron agenda tarefas periódicas.
Pacotes Linux -> apt/dpkg (Debian/Ubuntu), dnf/rpm (Fedora/RHEL), pacman (Arch), além de Flatpak e Snap.
Pacotes macOS/Windows -> brew (macOS), winget e choco (Windows) gerenciam instalação e dependências.
Shell Scripting -> arquivo .sh com #!/bin/bash, variáveis, if, loops (for/while), funções e set -e.
Rede Linux -> ip a, ping, traceroute, ss -tulnp (portas), curl e wget (requisições/downloads).
SSH e Transferência -> acesso remoto seguro com chaves (ssh-keygen), cópia via scp e sincronização via rsync.
Editores e Produtividade -> nano (simples), vim (modal/rápido), alias (atalhos) e tmux (sessões persistentes).
Segurança e Hardening -> menor privilégio, firewall (ufw), SSH só com chave, auth.log, updates e auditoria (lynis).
Ambiente Dev -> Git/SSH no GitHub, Python, Node.js, Java, WSL2 (Linux dentro do Windows) e Docker.
Servidor e Deploy -> Nginx como proxy reverso/servidor web, monitoramento de logs e backups automatizados.
Script de Backup (.tar) -> tar -czf backup_$(date +%F).tar.gz /caminho/da/pasta compacta com data automática.
OverTheWire Bandit -> jogo de guerra via SSH para treinar navegação, permissões, pipes e segurança na prática.
Comunidade Linux -> compartilhar o script de backup .sh e anotações do Bandit no Discord/fórum para receber feedback.