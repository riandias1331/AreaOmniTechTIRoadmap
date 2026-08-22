# Instalação do Docker

Este guia apresenta instruções para instalar o Docker em diferentes sistemas operacionais: Linux, macOS e Windows.

## Pré-requisitos

- Acesso administrativo (sudo/root) no sistema
- Conexão com a internet
- Verificar requisitos de sistema específicos para cada plataforma

---

## Linux

### Ubuntu/Debian

1. **Atualizar o sistema:**
   ```bash
   sudo apt-get update
   sudo apt-get upgrade -y
   ```

2. **Instalar dependências:**
   ```bash
   sudo apt-get install -y \
       ca-certificates \
       curl \
       gnupg \
       lsb-release
   ```

3. **Adicionar a chave GPG oficial do Docker:**
   ```bash
   sudo mkdir -p /etc/apt/keyrings
   curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
   ```

4. **Configurar o repositório:**
   ```bash
   echo \
     "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu \
     $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
   ```

5. **Instalar o Docker Engine:**
   ```bash
   sudo apt-get update
   sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
   ```

6. **Verificar a instalação:**
   ```bash
   sudo docker run hello-world
   ```

7. **Adicionar usuário ao grupo docker (opcional, para executar sem sudo):**
   ```bash
   sudo usermod -aG docker $USER
   newgrp docker
   ```

### CentOS/RHEL/Fedora

1. **Instalar dependências:**
   ```bash
   sudo yum install -y yum-utils
   ```

2. **Adicionar o repositório Docker:**
   ```bash
   sudo yum-config-manager --add-repo https://download.docker.com/linux/centos/docker-ce.repo
   ```

3. **Instalar o Docker Engine:**
   ```bash
   sudo yum install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
   ```

4. **Iniciar e habilitar o Docker:**
   ```bash
   sudo systemctl start docker
   sudo systemctl enable docker
   ```

5. **Verificar a instalação:**
   ```bash
   sudo docker run hello-world
   ```

### Arch Linux

```bash
sudo pacman -S docker docker-compose
sudo systemctl start docker
sudo systemctl enable docker
```

---

## macOS

### Docker Desktop (Recomendado)

1. **Baixar o Docker Desktop:**
   - Acesse: https://www.docker.com/products/docker-desktop/
   - Baixe a versão para Mac (Intel ou Apple Silicon)

2. **Instalar:**
   - Abra o arquivo `.dmg` baixado
   - Arraste o Docker para a pasta Applications
   - Abra o Docker Desktop a partir da pasta Applications

3. **Verificar a instalação:**
   ```bash
   docker --version
   docker run hello-world
   ```

### Via Homebrew

```bash
brew install --cask docker
```

Depois, abra o Docker Desktop a partir da pasta Applications.

---

## Windows

### Docker Desktop (Recomendado)

#### Requisitos do Sistema:
- Windows 10 64-bit: Pro, Enterprise ou Education (Build 19041 ou superior)
- Windows 11 64-bit: Home ou Pro (Build 22000 ou superior)
- Habilitar WSL 2 (Windows Subsystem for Linux 2)
- Recursos de virtualização habilitados na BIOS

#### Instalação:

1. **Habilitar WSL 2 (se necessário):**
   ```powershell
   wsl --install
   ```
   Reinicie o computador após a instalação.

2. **Baixar o Docker Desktop:**
   - Acesse: https://www.docker.com/products/docker-desktop/
   - Baixe o instalador para Windows

3. **Instalar:**
   - Execute o instalador `Docker Desktop Installer.exe`
   - Siga o assistente de instalação
   - Marque a opção "Use WSL 2 instead of Hyper-V" (recomendado)

4. **Reiniciar o computador** (se solicitado)

5. **Iniciar o Docker Desktop:**
   - Abra o Docker Desktop a partir do menu Iniciar
   - Aguarde a inicialização completa

6. **Verificar a instalação:**
   ```powershell
   docker --version
   docker run hello-world
   ```

### Via Chocolatey

```powershell
choco install docker-desktop
```

### Via Winget

```powershell
winget install Docker.DockerDesktop
```

---

## Verificação da Instalação

Após a instalação em qualquer plataforma, execute os seguintes comandos para verificar:

```bash
# Verificar versão do Docker
docker --version

# Verificar versão do Docker Compose
docker compose version

# Executar um container de teste
docker run hello-world

# Ver informações do sistema Docker
docker info
```

---

## Configuração Pós-Instalação

### Configurar o Docker para iniciar automaticamente

**Linux:**
```bash
sudo systemctl enable docker
```

**macOS/Windows:**
- O Docker Desktop já está configurado para iniciar automaticamente por padrão
- Você pode alterar isso nas configurações do Docker Desktop

### Configurar o usuário (Linux)

Para executar comandos Docker sem `sudo`:

```bash
sudo usermod -aG docker $USER
newgrp docker
```

**Nota:** Você precisará fazer logout e login novamente para que a mudança tenha efeito permanente.

---

## Solução de Problemas

### Linux

**Erro de permissão:**
```bash
sudo usermod -aG docker $USER
newgrp docker
```

**Docker não inicia:**
```bash
sudo systemctl status docker
sudo systemctl start docker
```

### macOS

- Certifique-se de que o Docker Desktop está em execução
- Verifique se há atualizações disponíveis no Docker Desktop

### Windows

**WSL 2 não está habilitado:**
```powershell
wsl --set-default-version 2
wsl --install
```

**Erro de virtualização:**
- Verifique se a virtualização está habilitada na BIOS
- Desabilite o Hyper-V se estiver usando WSL 2

---

## Desinstalação

### Linux (Ubuntu/Debian)
```bash
sudo apt-get purge docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
sudo rm -rf /var/lib/docker
sudo rm -rf /var/lib/containerd
```

### macOS
- Arraste o Docker Desktop para a Lixeira
- Remova dados: `rm -rf ~/Library/Containers/com.docker.docker`

### Windows
- Use "Adicionar ou remover programas" no Windows
- Ou via PowerShell: `winget uninstall Docker.DockerDesktop`

---

## Recursos Adicionais

- [Documentação oficial do Docker](https://docs.docker.com/)
- [Docker Hub](https://hub.docker.com/)
- [Comunidade Docker](https://www.docker.com/community/)

---

## Próximos Passos

Após a instalação bem-sucedida, você pode:

1. Executar seu primeiro container
2. Aprender comandos básicos do Docker
3. Explorar o Docker Compose
4. Criar suas próprias imagens Docker





----


## 🔥 Docker (recomendado para produção)

Instalar Docker na VM (Ubuntu / Debian):

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y ca-certificates curl gnupg lsb-release
sudo mkdir -p /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin
sudo systemctl enable --now docker
sudo usermod -aG docker $USER
newgrp docker
docker run --rm hello-world
```

docker --version

---

```

Exemplo de `Dockerfile` para Node.js:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["npm","start"]
```

Exemplo `docker-compose.yml`:

```yaml
version: '3.9'
services:
  api:
    build: .
    ports:
      - "3000:3000"
    env_file:
      - .env
    restart: unless-stopped
```

Rodar:

```bash
docker compose down -v
docker compose up --build
```


Observação: não é necessário usar `pm2` dentro do container quando cada container executa um único processo.

---

# Este comando faz o Docker iniciar automaticamente ao ligar a VM
sudo systemctl enable docker

# Verifique se está configurado corretamente
sudo systemctl is-enabled docker  # Deve retornar: "enabled"

# Execute na sua VM após instalar o Docker:
sudo systemctl enable docker && \
docker compose down && \
docker compose up -d --build && \
echo "✅ Docker habilitado no boot e containers iniciados" && \
echo "🔍 Verificando status:" && \
sleep 3 && \
docker compose ps


## Diferença entre unless-stopped vs always
Política	Comportamento	Quando usar
-unless-stopped	Reinicia sempre, exceto se você parar manualmente com docker stop	✅ RECOMENDADO - Mais controle
-always	Reinicia SEMPRE, mesmo após docker stop	Use apenas para serviços críticos
-on-failure	Só reinicia se sair com erro (código ≠ 0)	Para debugging
-no	Nunca reinicia (padrão)	Apenas desenvolvimento
Para produção, use unless-stopped.

sudo systemctl enable docker  # Configura Docker para iniciar no boot
docker compose up -d          # Inicia os containers em background
---
