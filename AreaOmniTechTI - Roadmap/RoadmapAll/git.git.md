Inicializar um repositório (git init)
    - Checkar o status (git status)
    - Adicionar um arquivo pra stage area (git add)
    - Adicionar a modificações ao histórico (commit)
    - Visualizar histórico (git log)
    - Verificar modificações nos arquivos (git diff)
    - Renomear, remover e mover arquivos (rm, mv)
    - Restaurar arquivos e alterar commits (restore, amend)
    - Navegar para um commit passado (git checkout)
    - Limpar working directory (git clean)
    - Reverter um commit (git revert)
    - Ignorar arquivos (git ignore)
    - Branches (branch)
    - Enviar commits para o repositório remoto (git push)

  Order:
    git init > 

#########################################################

git:
  inicialização:
    - comando: git init
      descrição: Inicializa um novo repositório Git no diretório atual.
  remote:
    - comando: git remote add <nome> <url>
      descrição: Adiciona um novo repositório remoto com o nome especificado.
    - comando: git remote -v
      descrição: Lista todos os repositórios remotos configurados.
    - comando: git remote remove <nome>
      descrição: Remove um repositório remoto.
  
  status:
    - comando: git status
      descrição: Mostra o status do seu diretório de trabalho, indicando quais arquivos foram modificados, adicionados ou removidos.
  adicionar_ao_stage:
    - comando: git add <arquivo>
      descrição: Adiciona um arquivo à área de staging, preparando-o para ser commitado.
  commit:
    - comando: git commit -m "Mensagem do commit"
      descrição: Cria um novo commit com as alterações da área de staging.
  historico:
    - comando: git log
      descrição: Mostra o histórico de commits.
  diferenças:
    - comando: git reflog
      descrição: Mostra o histórico de referências, permitindo ver os commits anteriores.
    - comando: git diff
      descrição: Mostra as diferenças entre a versão atual e a última versão commitada de um arquivo.
  renomear_remover_mover:
    - comando: git mv <arquivo_antigo> <novo_nome>
      descrição: Renomeia um arquivo.
    - comando: git rm <arquivo>
      descrição: Remove um arquivo.
  restaurar_alterar_commits:
    - comando: git restore <arquivo>
      descrição: Restaura um arquivo para a última versão commitada.
    - comando: git commit --amend
      descrição: Altera o último commit.
  navegar_por_commits:
    - comando: git checkout <hash_do_commit>
      descrição: Volta para um commit específico.
    - comando: git checkout <branch>
      descrição: Troca para outra branch.
  limpar_working_directory:
    - comando: git clean -f
      descrição: Remove todos os arquivos não rastreados.
    - comando: git clean -df
      descrição: Remove todos os arquivos não rastreados e diretórios vazios.
  reverter_commit:
    - comando: git reset --hard <hash_do_commit>
      descrição: Restaura o repositório para um commit específico, descartando todas as alterações posteriores.
    - comando: git revert <hash_do_commit>
      descrição: Reverte um commit específico, criando um novo commit com as alterações opostas.
  ignorar_arquivos:
    - comando: git ignore
      descrição: Cria um arquivo .gitignore para especificar quais arquivos devem ser ignorados.
  branches:
    - comando: git branch
      descrição: Lista todas as branches locais.
    - comando: git branch <nome_da_branch>
      descrição: Cria uma nova branch.
    - comando: git checkout <nome_da_branch>
      descrição: Troca para uma branch existente.
    - comando: git merge <nome_da_branch>
      descrição: Mescla uma branch em outra.
    - comando: git branch -d <nome_da_branch>
      descrição: Deleta uma branch local.
  enviar_para_repositorio_remoto:
    - comando: git push
      descrição: Envia os commits locais para o repositório remoto.

Exemplo de uso:

Bash

# Inicializar um novo repositório
git init

# Verificar o status do repositório
git status

# Adicionar um arquivo à área de staging
git add meu_arquivo.txt
# Adicionar mais de um arquivo à área de staging // pode ser arriscado em grandes projetos
git add .

# Commitar as alterações
git commit -m "Adicionando meu primeiro arquivo"

# Criar uma nova branch
git branch nova_feature

# Trocar para a nova branch
git checkout nova_feature

# ... fazer alterações ...

# Mesclar a nova branch na branch principal
git checkout main
git merge nova_feature

# Enviar os commits para o repositório remoto
git push origin main


########
# Comandos Git Essenciais

comandos:
  - descrição: Inicializar um novo repositório
    comando: git init

  - descrição: Verificar o status do repositório
    comando: git status

  - descrição: Adicionar um arquivo à área de staging
    comando: git add <nome_do_arquivo>

  - descrição: Adicionar todos os arquivos modificados à área de staging (use com cuidado em grandes projetos)
    comando: git add .

  - descrição: Criar um commit com uma mensagem descritiva
    comando: git commit -m "Mensagem do commit"

  - descrição: Criar uma nova branch
    comando: git branch <nome_da_branch>

  - descrição: Trocar para uma branch existente
    comando: git checkout <nome_da_branch>

  - descrição: Mesclar uma branch na branch atual
    comando: git merge <nome_da_branch>

  - descrição: Enviar os commits locais para o repositório remoto
    comando: git push origin <nome_da_branch>

# Exemplo de Fluxo de Trabalho

exemplo_fluxo:
  - comando: git init
    descrição: Inicializar um novo repositório

  - comando: git status
    descrição: Verificar o status do repositório

  - comando: git add meu_arquivo.txt
    descrição: Adicionar um arquivo específico à área de staging

  - comando: git commit -m "Adicionando meu primeiro arquivo"
    descrição: Criar um commit com as alterações adicionadas

  - comando: git branch nova_feature
    descrição: Criar uma nova branch chamada "nova_feature"

  - comando: git checkout nova_feature
    descrição: Trocar para a branch "nova_feature"

  - comando: git checkout main
    descrição: Voltar para a branch principal "main"

  - comando: git merge nova_feature
    descrição: Mesclar as alterações da branch "nova_feature" na branch "main"

  - comando: git push origin main
    descrição: Enviar as alterações da branch "main" para o repositório remoto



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

##

git_workflow:
  description: |
    Um plano para gerenciar código com Git, incluindo criação de repositórios, commits, branches e como restaurar e deletar arquivos ou repositórios.
  steps:
    - name: "Inicialização do repositório"
      commands:
        - "git init" # Cria um novo repositório Git local
        - "git clone <url_do_repositorio>" # Clona um repositório remoto para a máquina local
      description: "Inicia um repositório Git ou clona um repositório remoto para o diretório local."

    - name: "Configuração inicial"
      commands:
        - "git config --global user.name 'Seu Nome'" # Configura o nome do usuário
        - "git config --global user.email 'seuemail@example.com'" # Configura o e-mail do usuário
      description: "Configura as informações do usuário, como nome e e-mail."

    - name: "Adicionar arquivos ao repositório"
      commands:
        - "git add <arquivo>" # Adiciona um arquivo específico ao staging area
        - "git add ." # Adiciona todos os arquivos modificados ao staging area
      description: "Prepara os arquivos para serem comitados."

    - name: "Commit de mudanças"
      commands:
        - "git commit -m 'mensagem de commit'" # Realiza o commit com uma mensagem descritiva
      description: "Salva as mudanças no histórico do Git com uma mensagem explicativa."

    - name: "Verificar o status do repositório"
      commands:
        - "git status" # Exibe o status atual do repositório (arquivos modificados, não rastreados, etc.)
      description: "Verifica o estado atual dos arquivos no repositório."

    - name: "Histórico de commits"
      commands:
        - "git log" # Exibe o histórico de commits
        - "git log --oneline" # Exibe um histórico resumido de commits
      description: "Visualiza o histórico de commits feitos no repositório."

    - name: "Restaurar arquivos"
      commands:
        - "git checkout -- <arquivo>" # Restaura um arquivo para o último commit
        - "git reset --hard" # Restaura o repositório inteiro para o último commit
      description: "Restaura arquivos ou o repositório para o estado do último commit."

    - name: "Criar e trabalhar com branches"
      commands:
        - "git branch <nome_da_branch>" # Cria uma nova branch
        - "git checkout <nome_da_branch>" # Muda para uma branch existente
        - "git checkout -b <nome_da_branch>" # Cria e já muda para a nova branch
        - "git merge <nome_da_branch>" # Faz merge de uma branch na branch atual
        - "git branch -d <nome_da_branch>" # Deleta uma branch local
      description: "Gerencia branches para trabalhar em funcionalidades de forma isolada."

    - name: "Deletar arquivos ou diretórios"
      commands:
        - "git rm <arquivo>" # Remove um arquivo do repositório e do diretório de trabalho
        - "git rm -r <diretorio>" # Remove um diretório e seu conteúdo do repositório
      description: "Remove arquivos ou diretórios do repositório Git."

    - name: "Deletar um repositório"
      commands:
        - "rm -rf .git" # Deleta o repositório Git local (não afeta o repositório remoto)
        - "git remote remove origin" # Remove o repositório remoto vinculado
      description: "Deleta o repositório Git local ou desvincula o repositório remoto."

    - name: "Push e Pull"
      commands:
        - "git push origin <nome_da_branch>" # Envia as mudanças para o repositório remoto
        - "git pull origin <nome_da_branch>" # Puxa as mudanças do repositório remoto
      description: "Sincroniza o repositório local com o remoto."

    - name: "Trabalhando com tags"
      commands:
        - "git tag <nome_da_tag>" # Cria uma nova tag no commit atual
        - "git push origin <nome_da_tag>" # Envia uma tag para o repositório remoto
      description: "Cria e gerencia tags para marcos importantes no repositório."

  best_practices:
    - "Faça commits frequentes e com mensagens claras e descritivas."
    - "Use branches para isolar funcionalidades ou correções."
    - "Sempre faça pull antes de push para evitar conflitos."
    - "Evite fazer commit de arquivos temporários ou de configuração local (use .gitignore)."
    - "Revise o histórico de commits e faça merges de forma cuidadosa."
    - "Se for trabalhar com equipe, use pull requests para revisão de código."

  tools:
    - "GitHub, GitLab ou Bitbucket para hospedagem de repositórios remotos."
    - "Git Flow ou GitHub Flow como modelos de branching recomendados para equipes."

  version_control_terminology:
    - "Commit: Ação de registrar mudanças no repositório."
    - "Branch: Ramo do repositório para desenvolvimento paralelo."
    - "Merge: Ação de integrar mudanças de diferentes branches."
    - "Push: Enviar as mudanças para o repositório remoto."
    - "Pull: Obter as mudanças do repositório remoto para o local."
    - "Tag: Marca importante no histórico do repositório, geralmente para lançamentos."


##
Claro, Rian! Aqui está o conteúdo todo organizado e legível para você salvar no seu arquivo .txt com o título "Como compartilhar repositório":

✅ Como Compartilhar Repositório (Unificar Branches)
📝 Situação Inicial
- Criei um repositório chamado faculdade no meu PC.
- A branch principal local era chamada master.
- Clonei esse repositório no notebook, mas o Git criou a branch main.
- Fiz alterações no notebook, mas não consegui acessá-las no PC porque estavam em branches diferentes.
- Objetivo: unificar tudo na branch main e manter os arquivos sincronizados entre os dois dispositivos.

🔄 Solução: Unificar branches e manter sincronização
🛠️ Etapa 1 – No PC (branch master)
- Criar e mudar para a branch main:
git checkout -b main
- Verificar as branches existentes:
git branch
# Saída esperada:
# * main
#   master
- Puxar alterações feitas no notebook (branch main):
git pull origin main


- Isso atualiza os arquivos do PC com as alterações feitas no notebook.
🧹 Etapa 2 – Apagar a branch master⚠️ Antes de apagar a branch master, é necessário alterar a branch padrão no GitHub.🔧 Mudar a branch padrão no GitHub:- Acesse o repositório no GitHub.
- Vá em Settings > Branches.
- Altere a Default branch de master para main.
🗑️ Apagar a branch master:- Localmente:
git branch -d master


- No GitHub (remotamente):
git push origin --delete master
✅ Resultado Final- Agora, tanto o PC quanto o notebook usam a branch main.
- Todas as alterações são sincronizadas via git pull e git push.
- O repositório remoto está limpo e padronizado com uma única branch principal.
Se quiser, posso te ajudar a criar um guia complementar com comandos úteis do Git ou até automatizar esse processo com um script. Só dizer!




Se você estiver alternando entre dois dispositivos com frequência, vale a pena seguir esta rotina:
# Sempre antes de começar a trabalhar
git pull origin main

# Depois de terminar e comitar
git push origin main
