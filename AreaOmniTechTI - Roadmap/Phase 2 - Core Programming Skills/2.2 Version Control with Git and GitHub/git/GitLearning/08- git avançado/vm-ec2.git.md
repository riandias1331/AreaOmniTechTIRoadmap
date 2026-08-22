# Git + GitHub na AWS EC2 (Ubuntu)

## Objetivo

Este guia mostra como conectar uma máquina virtual (EC2 Ubuntu) ao GitHub usando HTTPS com Personal Access Token (PAT), resolver os erros mais comuns e enviar alterações para o repositório.

---

# 1. Acessar a EC2

Via SSH:

```bash
ssh -i "sua-chave.pem" ubuntu@IP_DA_EC2
```

---

# 2. Entrar no projeto

Verifique os arquivos:

```bash
ls
```

Entre na pasta do projeto:

```bash
cd project_template_web_full
```

Verifique se realmente é um repositório Git:

```bash
git status
```

Exemplo:

```text
On branch master
nothing to commit, working tree clean
```

Se aparecer:

```text
fatal: not a git repository
```

Você está na pasta errada.

---

# 3. Conferir a branch

```bash
git branch
```

Exemplo:

```text
* master
```

---

# 4. Verificar o repositório remoto

```bash
git remote -v
```

Saída:

```text
origin https://github.com/usuario/repositorio.git (fetch)
origin https://github.com/usuario/repositorio.git (push)
```

---

# 5. Verificar alterações

```bash
git status
```

Caso haja alterações:

```bash
git add .
git commit -m "Descrição do commit"
```

Se aparecer:

```text
nothing to commit, working tree clean
```

Significa que não existem arquivos modificados.

---

# 6. Problema: Password authentication is not supported

Erro:

```text
remote: Invalid username or token.
Password authentication is not supported for Git operations.
fatal: Authentication failed
```

## Motivo

O GitHub não aceita mais senha da conta para operações Git via HTTPS.

É obrigatório utilizar:

* Personal Access Token (PAT)
* ou SSH

---

# 7. Criando um Personal Access Token

No GitHub:

```
Settings
    ↓
Developer settings
    ↓
Personal access tokens
    ↓
Tokens (classic)
```

Criar um novo token.

## Configuração

Nome:

```
EC2 Git
```

Expiração:

```
90 dias
```

ou

```
No expiration
```

Permissões:

Marque apenas:

```
repo
```

Isso já permite:

* git clone
* git pull
* git push

---

# 8. Fazer o Push

```bash
git push origin master
```

Será solicitado:

```
Username:
```

Digite:

```
seu_usuario_github
```

Depois:

```
Password:
```

Cole o Personal Access Token.

**Nunca utilize a senha da conta GitHub.**

---

# 9. Erro: Updates were rejected

Exemplo:

```text
! [rejected] master -> master (fetch first)
```

ou

```text
remote contains work that you do not have locally
```

## Significado

Existe um commit no GitHub que ainda não foi baixado para a EC2.

---

# 10. Atualizar o repositório

Buscar alterações:

```bash
git fetch origin
```

Verificar histórico:

```bash
git log --oneline --graph --decorate --all -10
```

Atualizar a branch:

```bash
git pull --rebase origin master
```

Enviar novamente:

```bash
git push origin master
```

---

# 11. Ver histórico

```bash
git log --oneline --graph --decorate --all
```

Exemplo:

```
* ee682df
* a11c08c
* e1261e5
* 0a733a4
* 72e782b
```

---

# 12. Fluxo recomendado

Sempre siga esta ordem:

```bash
git status

git add .

git commit -m "mensagem"

git fetch origin

git pull --rebase origin master

git push origin master
```

Assim você evita conflitos.

---

# 13. Comandos úteis

Status:

```bash
git status
```

Branches:

```bash
git branch
```

Remoto:

```bash
git remote -v
```

Histórico:

```bash
git log --oneline --graph --decorate --all
```

Buscar alterações:

```bash
git fetch origin
```

Atualizar:

```bash
git pull --rebase origin master
```

Enviar:

```bash
git push origin master
```

Clonar:

```bash
git clone URL_DO_REPOSITORIO
```

---

# 14. Principais erros

## Não está na pasta do projeto

```text
fatal: not a git repository
```

Solução:

```bash
cd projeto
```

---

## Nada para salvar

```text
nothing to commit
```

Não existem alterações.

---

## Token inválido

```text
Invalid username or token
```

Gerar um novo Personal Access Token.

---

## Repositório remoto atualizado

```text
fetch first
```

Executar:

```bash
git fetch origin
git pull --rebase origin master
git push origin master
```

---

# 15. Boas práticas

* Faça commits pequenos e frequentes.
* Escreva mensagens de commit descritivas.
* Execute `git pull --rebase` antes de enviar alterações.
* Nunca envie senhas, tokens ou arquivos `.env` para o GitHub.
* Adicione arquivos sensíveis ao `.gitignore`.
* Prefira configurar autenticação por SSH em servidores para evitar informar o token repetidamente.

---

# Fluxo completo

```bash
ssh -i chave.pem ubuntu@IP

cd projeto

git status

git add .

git commit -m "feat: descrição"

git fetch origin

git pull --rebase origin master

git push origin master
```

---

# Resultado esperado

Ao final do processo, o `git push` deve concluir com uma saída semelhante a:

```text
Enumerating objects...
Counting objects...
Writing objects...
To https://github.com/usuario/repositorio.git
   abc1234..def5678  master -> master
```

Isso confirma que as alterações locais foram enviadas com sucesso para o GitHub.
