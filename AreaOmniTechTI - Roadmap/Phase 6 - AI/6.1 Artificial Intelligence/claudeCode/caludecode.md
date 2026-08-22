# 1: API (paga por uso — começa com $5 grátis)
bash# 1. Instala
npm install -g @anthropic-ai/claude-code

# 2. Pega sua API key em:
# https://console.anthropic.com/
# (cria conta, ganha $5 de crédito grátis)

# 3. Configura
export ANTHROPIC_API_KEY="sk-ant-..."

# 4. Roda
claude

Opção 2: Assina o Pro ($20/mês)
bash# 1. Assina em https://claude.ai/upgrade
# 2. Instala
npm install -g @anthropic-ai/claude-code

# 3. Faz login
claude login
# (abre navegador, autentica com sua conta claude.ai)

# 4. Roda
claude

Pré-requisito: ter Node.js instalado
Antes de tudo, verifique:
bashnode --version
# Precisa ser v18 ou superior
Se não tiver:

Windows/Mac: baixa em https://nodejs.org
Linux (Ubuntu/Debian):

bashcurl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
