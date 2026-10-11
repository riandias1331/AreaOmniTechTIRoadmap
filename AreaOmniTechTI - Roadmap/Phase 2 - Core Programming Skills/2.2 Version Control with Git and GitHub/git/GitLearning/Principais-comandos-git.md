Guia de Comandos Git Essenciais

git init: Inicializa um novo repositório Git vazio ou reinicializa um existente na pasta atual.

git clone <url>: Baixa um repositório remoto existente para o seu computador com todo o histórico.

git status: Mostra o estado atual do repositório (arquivos modificados, staged e branch atual).

git add <arquivo>: Adiciona arquivos modificados ou novos para a área de preparação (staging area).

git commit -m "mensagem": Salva oficialmente os arquivos do stage no histórico com uma mensagem descritiva.

git diff: Mostra as diferenças exatas entre o diretório de trabalho e o último commit.

git branch: Lista todas as branches locais e indica a branch atual.

git checkout <branch> (ou git switch): Alterna para outra branch existente.

git checkout -b <nome> (ou git switch -c): Cria uma nova branch e muda imediatamente para ela.

git merge <branch>: Junta o histórico da branch especificada na branch atual.

git remote add origin <url>: Conecta o repositório local a um repositório remoto.

git push <remoto> <branch>: Envia os commits locais para o repositório remoto.

git pull <remoto> <branch>: Baixa as atualizações do remoto e as mescla na branch atual.

git fetch: Baixa as atualizações do repositório remoto sem aplicá-las automaticamente.

git log --oneline: Exibe o histórico resumido de commits da branch atual.

git reset <arquivo>: Remove um arquivo da área de stage sem perder as alterações.