# Guia de Comandos Git

## Configuração
git config --global user.name "Seu Nome": Define o nome que aparece nos seus commits.
git config --global user.email "seu@email.com": Define o e-mail associado aos commits.
git config --global init.defaultBranch main: Define "main" como nome padrão da branch inicial.
git config --list: Lista todas as configurações do Git (local + global).

## Iniciar / Clonar
git init: Inicializa um novo repositório Git vazio ou reinicializa um existente na pasta atual.
git clone <url>: Baixa um repositório remoto existente para o seu computador com todo o histórico.
git clone <url> <pasta>: Clona o repositório dentro de uma pasta com o nome que você escolher.
git clone --depth 1 <url>: Clona apenas o último commit (clone raso), mais rápido e leve.

## Status e inspeção
git status: Mostra o estado atual do repositório (arquivos modificados, staged e branch atual).
git status -s: Versão curta do status (uma linha por arquivo).
git diff: Mostra as diferenças entre o diretório de trabalho e o stage (o que ainda não foi adicionado).
git diff --staged: Mostra as diferenças do que já está no stage e vai entrar no próximo commit.
git diff HEAD: Mostra tudo que mudou desde o último commit (staged + não staged).
git diff <commit1> <commit2>: Compara dois commits.
git show <commit>: Mostra detalhes e alterações de um commit específico.
git blame <arquivo>: Mostra, linha a linha, quem alterou o arquivo e em qual commit.
git grep "texto": Procura um texto nos arquivos rastreados.
git check-ignore -v <arquivo>: Mostra qual regra do .gitignore está ignorando aquele arquivo.

## Histórico
git log: Exibe o histórico completo de commits da branch atual.
git log --oneline: Exibe o histórico resumido (hash curto + mensagem).
git log --oneline --graph --all: Histórico resumido com desenho das branches.
git log -n 10: Mostra apenas os 10 commits mais recentes.
git log -p: Histórico com o diff de cada commit.
git log -- <arquivo>: Histórico apenas daquele arquivo.
git log -S "texto": Mostra commits que adicionaram ou removeram uma string.
git shortlog -sn: Ranking de commits por autor.
git reflog: Mostra onde o HEAD esteve localmente. Serve para recuperar commits perdidos.

## Stage e commit
git add <arquivo>: Adiciona um arquivo modificado ou novo para a área de preparação (staging area).
git add .: Adiciona todas as alterações da pasta atual e subpastas ao stage.
git add -A: Adiciona tudo do repositório (novos, modificados e deletados).
git add -p: Adiciona alterações em pedaços (hunks), escolhendo o que entra no commit.
git commit -m "mensagem": Salva oficialmente os arquivos do stage no histórico com uma mensagem descritiva.
git commit -am "mensagem": Faz stage dos arquivos já rastreados e commita de uma vez (não inclui arquivos novos).
git commit --amend: Reescreve o último commit (mensagem e/ou arquivos). Use só se ainda não enviou o commit.
git commit --amend --no-edit: Inclui novas alterações no último commit sem mudar a mensagem.

## Arquivos (mover / remover)
git mv <origem> <destino>: Renomeia ou move um arquivo já rastreado e já prepara a mudança no stage.
git rm <arquivo>: Remove um arquivo do diretório de trabalho e do stage.
git rm --cached <arquivo>: Para de rastrear o arquivo no Git, mas mantém o arquivo no disco.

## Desfazer e limpar
git restore <arquivo>: Descarta alterações locais de um arquivo e volta ao estado do último commit.
git restore --staged <arquivo>: Tira um arquivo do stage sem perder as alterações no disco.
git reset <arquivo>: Remove um arquivo da área de stage sem perder as alterações.
git reset --soft HEAD~1: Desfaz o último commit, mantendo as alterações no stage.
git reset --mixed HEAD~1: Desfaz o último commit e tira do stage, mas mantém os arquivos no disco.
git reset --hard HEAD~1: Desfaz o último commit e apaga as alterações do disco. Irreversível.
git clean -n: Simula a limpeza: mostra quais arquivos não rastreados seriam apagados.
git clean -fd: Apaga arquivos e pastas não rastreados. Irreversível.
git revert <commit>: Cria um novo commit que desfaz as mudanças de um commit antigo, sem reescrever o histórico.

## Stash
git stash: Guarda temporariamente alterações não commitadas para limpar a área de trabalho.
git stash push -m "descrição": Guarda as alterações com um nome para achar depois.
git stash -u: Guarda também arquivos novos ainda não rastreados.
git stash list: Lista os stashes salvos.
git stash pop: Aplica o stash mais recente e remove da lista.
git stash apply: Aplica o stash mais recente, mas mantém na lista.
git stash drop: Apaga o stash mais recente.

## Branches
git branch: Lista todas as branches locais e indica a branch atual.
git branch -a: Lista branches locais e remotas.
git branch <nome>: Cria uma nova branch sem mudar para ela.
git branch -m <novo-nome>: Renomeia a branch atual.
git branch -d <nome>: Apaga uma branch local que já foi mesclada.
git branch -D <nome>: Apaga uma branch local mesmo que ainda não tenha sido mesclada.
git checkout <branch> (ou git switch): Alterna para outra branch existente.
git checkout -b <nome> (ou git switch -c): Cria uma nova branch e muda imediatamente para ela.

## Merge, rebase e cherry-pick
git merge <branch>: Junta o histórico da branch especificada na branch atual.
git merge --no-ff <branch>: Sempre cria um commit de merge (mesmo quando fast-forward seria possível).
git merge --abort: Cancela um merge em conflito e volta ao estado anterior.
git rebase <branch>: Reaplica os commits da branch atual em cima da branch informada (histórico linear).
git rebase -i HEAD~n: Rebase interativo dos últimos n commits (reordenar, juntar, editar mensagens).
git rebase --continue: Continua o rebase depois de resolver conflitos.
git rebase --abort: Cancela um rebase em andamento.
git cherry-pick <commit>: Copia um commit específico para a branch atual.

## Remoto (fetch, pull, push)
git remote -v: Lista os remotos configurados e as URLs de fetch/push.
git remote add origin <url>: Conecta o repositório local a um repositório remoto.
git remote remove origin: Remove o remoto origin.
git remote set-url origin <url>: Troca a URL do remoto origin.
git fetch: Baixa as atualizações do repositório remoto sem aplicá-las automaticamente.
git fetch --all --prune: Busca todos os remotos e remove referências de branches remotas já apagadas.
git pull <remoto> <branch>: Baixa as atualizações do remoto e as mescla na branch atual.
git pull --rebase: Baixa e reaplica seus commits locais em cima do remoto (sem commit de merge).
git push <remoto> <branch>: Envia os commits locais para o repositório remoto.
git push -u origin <branch>: Envia a branch e define o upstream (próximos push/pull sem argumentos).
git push --force-with-lease: Reescreve o histórico remoto com mais segurança que --force.
git push origin --delete <branch>: Apaga uma branch no remoto.
git push origin <tag>: Envia uma tag específica para o remoto.
git push --tags: Envia todas as tags locais.

## Tags
git tag: Lista as tags locais.
git tag <nome>: Cria uma tag leve no commit atual.
git tag -a <nome> -m "mensagem": Cria uma tag anotada (recomendada para releases).
git tag -d <nome>: Apaga uma tag local.

## Debug
git bisect start: Inicia busca binária para achar o commit que introduziu um bug.
