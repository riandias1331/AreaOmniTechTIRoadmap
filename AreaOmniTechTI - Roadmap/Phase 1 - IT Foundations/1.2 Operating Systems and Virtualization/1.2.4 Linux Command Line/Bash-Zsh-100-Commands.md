🐚 Bash Scripting: Do Zero ao Script de AutomaçãoBash (Bourne Again SHell) é a linguagem padrão de automação para Linux e macOS. Este guia ensina como criar, dar permissão e rodar scripts que facilitam sua vida.🏗️ 
1. Estrutura de um Script BashTodo script deve começar com o Shebang (#!), que indica ao sistema qual interpretador usar.Anatomia do ScriptBash#!/bin/bash

# Variáveis
NAME="User"
echo "Hello, $NAME!"

# Comandos
echo "Current Directory: $(pwd)"
🛠️ 
2. Ciclo de Vida do ScriptPara transformar um arquivo de texto em um programa funcional, siga estes 3 passos:PassoComandoDescrição1. Criartouch script.shCria o arquivo vazio.2. Permitirchmod +x script.shDá permissão de execução.
3. Rodar./script.shExecuta o script no diretório atual.🧹 
3. Script Prático: Automação de LimpezaEste script limpa arquivos temporários e deleta logs antigos (mais de 7 dias).Bash#!/bin/bash

# --- CONFIGURAÇÃO ---
TARGET_DIR="./temp_folder"
DAYS=7

echo "--- 🚀 INICIANDO LIMPEZA ---"

# Verifica se o diretório existe
if [ -d "$TARGET_DIR" ]; then
    echo "Limpando arquivos em: $TARGET_DIR"
    
    # Busca arquivos com mais de X dias e deleta
    find "$TARGET_DIR" -type f -mtime +$DAYS -delete
    
    echo "✅ Limpeza concluída com sucesso!"
else
    echo "❌ Erro: Diretório não encontrado."
    exit 1
fi
⚡ 
4. Comandos Essenciais para AutomaçãoNo Notion, você pode usar uma Toggle List para organizar estes comandos:find: Localiza arquivos com base em data, nome ou tamanho.grep: Filtra textos dentro de arquivos ou saídas de comandos.awk: Processa colunas (ex: pegar apenas o PID de um processo).sed: Edita textos de forma automática dentro de arquivos.cron: Agenda o seu script para rodar sozinho (ex: toda madrugada).⏰ 
5. Agendamento Automático (Crontab)Para que seu script de limpeza rode sozinho, use o Cron.Digite crontab -e no terminal.Adicione a linha abaixo para rodar o script todo domingo à meia-noite:Code snippet0 0 * * 0 /caminho/do/seu/script.sh
💡 Dicas de Ouro (Pro-Tips)Sempre use aspas em variáveis: "$DIR" é melhor que $DIR para evitar erros com espaços.Teste antes de deletar: Ao usar o comando find, rode primeiro sem o -delete para ver o que será apagado.Logs: Redirecione a saída para um arquivo de log: ./script.sh >> log.txt.