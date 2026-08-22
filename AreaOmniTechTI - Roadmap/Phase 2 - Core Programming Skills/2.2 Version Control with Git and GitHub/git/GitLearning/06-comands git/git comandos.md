# Git — Comandos Essenciais (Guia Rápido)

Ordem inicial recomendada: git init → status → add → commit → branch/checkout → push

---

## Inicialização
- git init  
  Inicializa um novo repositório Git no diretório atual.

```bash
git init
```

---

## Status e preparação (staging)
- git status — ver estado do working directory  
- git add <arquivo> — adicionar arquivo à staging area  
- git add . — adicionar todas as modificações (use com cuidado)

```bash
git status
git add meu_arquivo.txt
git add .
```

---

## Commit
- git commit -m "mensagem" — cria um commit com as alterações staged  
- git commit --amend — altera o último commit (use apenas em commits locais)

```bash
git commit -m "Adicionando meu primeiro arquivo"
git commit --amend
```

---

## Histórico e inspeção
- git log — histórico de commits  
- git reflog — histórico de referências (útil para recuperar HEAD)  
- git diff — ver diferenças entre working tree e último commit

```bash
git log --oneline --graph --decorate
git reflog
git diff
```

---

## Renomear / remover / mover arquivos
- git mv <origem> <destino> — renomeia/move e stage automaticamente  
- git rm <arquivo> — remove arquivo e stage a remoção

```bash
git mv antigo.txt novo.txt
git rm arquivo.txt
```

---

## Restaurar e desfazer
- git restore <arquivo> — restaura arquivo para último commit (working tree)  
- git restore --staged <arquivo> — remove da staging area  
- git reset --hard <hash> — retorna repositório ao commit (descarta alterações)  
- git revert <hash> — cria um novo commit que reverte o commit especificado

```bash
git restore arquivo.txt
git restore --staged arquivo.txt
git reset --hard ab12cd34
git revert ab12cd34
```

---

## Navegar entre commits e branches
- git checkout <branch> — muda para branch (use git switch em versões novas)  
- git checkout <hash> — “detached HEAD” em commit antigo  
- git branch — lista branches  
- git branch <nome> — cria branch  
- git switch <nome> — mudar para branch (alternativa moderna)

```bash
git branch
git branch nova_feature
git checkout nova_feature
# ou
git switch nova_feature
git checkout ab12cd34   # atenção: detached HEAD
```

---

## Mesclar e deletar branch
- git merge <branch> — mescla branch na atual  
- git branch -d <nome> — deleta branch local (use -D para forçar)

```bash
git checkout main
git merge nova_feature
git branch -d nova_feature
```

---

## Remoto
- git remote add <nome> <url> — adiciona repositório remoto  
- git remote -v — listar remotes  
- git remote remove <nome> — remover remote  
- git push origin <branch> — enviar commits para remoto  
- git pull — buscar e mesclar do remoto

```bash
git remote add origin git@github.com:usuario/repositorio.git
git remote -v
git push origin main
git pull origin main
```

---

## Limpeza
- git clean -f — remove arquivos não rastreados  
- git clean -df — remove arquivos não rastreados e diretórios

```bash
git clean -f
git clean -df
```

---

## Ignorar arquivos
- Crie `.gitignore` na raiz e adicione padrões (ex.: node_modules/, *.log)

Exemplo `.gitignore`:
```
node_modules/
*.log
.env
```

---

## Fluxo de trabalho simples (exemplo)
```bash
git init
git status
git add .
git commit -m "inicial"
git branch nova_feature
git switch nova_feature
# desenvolver...
git add .
git commit -m "feature pronta"
git switch main
git merge nova_feature
git push origin main
```

---

## Dicas rápidas
- Use commits pequenos e mensagens claras.  
- Configure upstream ao criar branch remota: git push -u origin <branch>.  
- Use git stash para guardar alterações temporárias.  
- Prefira `git switch`/`git restore` (comandos modernos) em vez de checkout/reset quando aplicável.

---
```// filepath: e:\USER\Documents\RIANMG\AreaTI\learn\AreaOmniTechTIRoadmap\AreaOmniTechTI\07-versionamento\git\git-commands.md

# Git — Comandos Essenciais (Guia Rápido)

Ordem inicial recomendada: git init → status → add → commit → branch/checkout → push

---

## Inicialização
- git init  
  Inicializa um novo repositório Git no diretório atual.

```bash
git init
```

---

## Status e preparação (staging)
- git status — ver estado do working directory  
- git add <arquivo> — adicionar arquivo à staging area  
- git add . — adicionar todas as modificações (use com cuidado)

```bash
git status
git add meu_arquivo.txt
git add .
```

---

## Commit
- git commit -m "mensagem" — cria um commit com as alterações staged  
- git commit --amend — altera o último commit (use apenas em commits locais)

```bash
git commit -m "Adicionando meu primeiro arquivo"
git commit --amend
```

---

## Histórico e inspeção
- git log — histórico de commits  
- git reflog — histórico de referências (útil para recuperar HEAD)  
- git diff — ver diferenças entre working tree e último commit

```bash
git log --oneline --graph --decorate
git reflog
git diff
```

---

## Renomear / remover / mover arquivos
- git mv <origem> <destino> — renomeia/move e stage automaticamente  
- git rm <arquivo> — remove arquivo e stage a remoção

```bash
git mv antigo.txt novo.txt
git rm arquivo.txt
```

---

## Restaurar e desfazer
- git restore <arquivo> — restaura arquivo para último commit (working tree)  
- git restore --staged <arquivo> — remove da staging area  
- git reset --hard <hash> — retorna repositório ao commit (descarta alterações)  
- git revert <hash> — cria um novo commit que reverte o commit especificado

```bash
git restore arquivo.txt
git restore --staged arquivo.txt
git reset --hard ab12cd34
git revert ab12cd34
```

---

## Navegar entre commits e branches
- git checkout <branch> — muda para branch (use git switch em versões novas)  
- git checkout <hash> — “detached HEAD” em commit antigo  
- git branch — lista branches  
- git branch <nome> — cria branch  
- git switch <nome> — mudar para branch (alternativa moderna)

```bash
git branch
git branch nova_feature
git checkout nova_feature
# ou
git switch nova_feature
git checkout ab12cd34   # atenção: detached HEAD
```

---

## Mesclar e deletar branch
- git merge <branch> — mescla branch na atual  
- git branch -d <nome> — deleta branch local (use -D para forçar)

```bash
git checkout main
git merge nova_feature
git branch -d nova_feature
```

---

## Remoto
- git remote add <nome> <url> — adiciona repositório remoto  
- git remote -v — listar remotes  
- git remote remove <nome> — remover remote  
- git push origin <branch> — enviar commits para remoto  
- git pull — buscar e mesclar do remoto

```bash
git remote add origin git@github.com:usuario/repositorio.git
git remote -v
git push origin main
git pull origin main
```

---

## Limpeza
- git clean -f — remove arquivos não rastreados  
- git clean -df — remove arquivos não rastreados e diretórios

```bash
git clean -f
git clean -df
```

---

## Ignorar arquivos
- Crie `.gitignore` na raiz e adicione padrões (ex.: node_modules/, *.log)

Exemplo `.gitignore`:
```
node_modules/
*.log
.env
```

---

## Fluxo de trabalho simples (exemplo)
```bash
git init
git status
git add .
git commit -m "inicial"
git branch nova_feature
git switch nova_feature
# desenvolver...
git add .
git commit -m "feature pronta"
git switch main
git merge nova_feature
git push origin main
```

---

## Dicas rápidas
- Use commits pequenos e mensagens claras.  
- Configure upstream ao criar branch remota: git push -u origin <branch>.  
- Use git stash para guardar alterações temporárias.  
- Prefira `git switch`/`git restore` (comandos modernos) em vez de checkout/reset quando aplicável.

---


#Comandos básicos do dia a dia
    git init                # Inicializa um repositório Git
    git clone <URL>         # Clona um repositório remoto
    git status              # Mostra o status do repositório
    git add <arquivo>       # Adiciona um arquivo à área de stage
    git commit -m "mensagem" # Realiza um commit com uma mensagem
    git push origin <branch> # Envia as mudanças para um repositório remoto
    git pull origin <branch> # Atualiza o repositório com mudanças remotas
    git log                 # Exibe o histórico de commits
    git diff                # Mostra as diferenças entre versões


#Comandos específicos e avançados
    git reset --soft HEAD~1      # Remove o último commit, mas mantém as mudanças
    git reset --hard HEAD~1      # Remove o último commit e descarta as mudanças
    git checkout -b <nova-branch> # Cria uma nova branch e muda para ela
    git merge <branch>           # Faz merge de uma branch específica
    git stash                    # Guarda alterações sem fazer commit
    git stash pop                # Recupera as alterações do stash
    git rebase -i HEAD~3         # Reescreve o histórico dos últimos 3 commits
    git tag -a v1.0 -m "Versão 1.0" # Cria uma tag anotada
    git show <commit-hash>       # Exibe detalhes sobre um commit específico
    git shortlog -s -n           # Exibe um resumo de commits por autor
    git blame <arquivo>          # Mostra quem alterou cada linha de um arquivo
    git bisect start             # Inicia uma busca binária para encontrar um commit problemático
    git cherry-pick <commit-hash> # Aplica um commit específico em outra branch
    git remote -v                # Mostra os repositórios remotos configurados
    git fetch --prune            # Atualiza referências e remove branches remotas deletadas
