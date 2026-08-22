Markdown# Linux Essencial – Administração Básica no Ubuntu/Debian

Guia prático para gerenciar pacotes, serviços, logs e usuários no Linux moderno (Ubuntu 24.04+ / Debian).

---

## 1. Gerenciamento de Pacotes

### APT (padrão do Ubuntu/Debian)
```bash
# Atualizar lista de pacotes
sudo apt update

# Atualizar pacotes instalados
sudo apt upgrade -y

# Instalar pacote
sudo apt install nome-do-pacote

# Remover pacote (mantém configuração)
sudo apt remove nome-do-pacote

# Remover pacote + configuração
sudo apt purge nome-do-pacote

# Limpar pacotes órfãos
sudo apt autoremove

# Procurar pacote
apt search nome-do-pacote

# Ver informações do pacote
apt show nome-do-pacote
Snap (aplicações universais)
Bash# Listar snaps instalados
snap list

# Instalar
sudo snap install nome-do-snap

# Exemplos comuns
sudo snap install spotify
sudo snap install code --classic          # VS Code
sudo snap install postman
sudo snap install slack --classic

# Atualizar todos os snaps
sudo snap refresh

# Remover
sudo snap remove nome-do-snap
Flatpak (alternativa ao Snap)
Bash# Instalar Flatpak (se não estiver instalado)
sudo apt install flatpak -y

# Adicionar repositório Flathub
flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo

# Instalar aplicativo
flatpak install flathub com.obsproject.Studio   # OBS Studio
flatpak install flathub com.spotify.Client

# Listar instalados
flatpak list

# Executar
flatpak run com.spotify.Client

# Remover
flatpak uninstall com.spotify.Client
Dica: Use APT para ferramentas do sistema, Snap ou Flatpak para aplicativos desktop (Spotify, VS Code, Discord, etc.).

2. Systemd Services (gerenciar serviços)
O systemd é o gerenciador de serviços padrão.
Bash# Ver status de um serviço
sudo systemctl status nome-do-servico

# Iniciar serviço
sudo systemctl start nome-do-servico

# Parar serviço
sudo systemctl stop nome-do-servico

# Reiniciar
sudo systemctl restart nome-do-servico

# Habilitar no boot
sudo systemctl enable nome-do-servico

# Desabilitar no boot
sudo systemctl disable nome-do-servico

# Ver todos os serviços ativos
systemctl list-units --type=service

# Exemplos comuns
sudo systemctl status nginx
sudo systemctl restart docker
sudo systemctl enable ssh

3. Logs com Journalctl (monitoring)
O journalctl é a ferramenta para visualizar logs do systemd.
Bash# Todos os logs (mais recente no final)
journalctl

# Logs em tempo real (como tail -f)
journalctl -f

# Logs de um serviço específico
journalctl -u nome-do-servico

# Logs desde o último boot
journalctl -b

# Logs de hoje
journalctl --since today

# Logs dos últimos 10 minutos
journalctl --since "10 minutes ago"

# Filtrar por prioridade (erro, warning, etc.)
journalctl -p err -b        # apenas erros do boot atual

# Exemplos práticos
journalctl -u nginx -f      # seguir logs do Nginx em tempo real
journalctl -u docker        # logs do Docker
journalctl -u ssh           # tentativas de login SSH
Dica: Combine com grep para busca:
Bashjournalctl -u nginx | grep "error"

4. Usuários e Grupos
Bash# Criar usuário
sudo adduser nomeusuario

# Criar usuário sem interatividade (útil em scripts)
sudo useradd -m -s /bin/bash nomeusuario

# Definir senha
sudo passwd nomeusuario

# Adicionar usuário a um grupo
sudo usermod -aG grupo nomeusuario

# Grupos comuns
sudo usermod -aG sudo nomeusuario      # permissão de administrador
sudo usermod -aG docker nomeusuario    # usar Docker sem sudo
sudo usermod -aG adm nomeusuario       # ver logs do sistema

# Listar grupos de um usuário
groups nomeusuario
id nomeusuario

# Remover usuário
sudo deluser --remove-home nomeusuario

# Mudar dono de pasta/arquivo
sudo chown -R nomeusuario:grupo /caminho/pasta

Resumo rápido (cole no terminal)
Bash# Atualizar tudo
sudo apt update && sudo apt upgrade -y && sudo snap refresh

# Reiniciar serviço comum
sudo systemctl restart nginx

# Ver logs em tempo real
journalctl -u nginx -f

# Adicionar usuário ao grupo docker
sudo usermod -aG docker $USER && newgrp docker