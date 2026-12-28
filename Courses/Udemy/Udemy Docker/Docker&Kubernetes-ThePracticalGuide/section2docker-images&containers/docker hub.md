## Enviando imagens para o Docker Hub

Ao invés de procurar por arquivos locais, o Docker disponibiliza comandos para compartilhar imagens através de registries. Os destinos mais comuns são:

- Docker Hub (registro oficial; existe um plano gratuito para começar)
- Registries privados (provedores que suportam imagens Docker)

Neste material usaremos o Docker Hub como exemplo — é simples e suficiente para começar.

### Pré-requisitos

- Conta no Docker Hub (https://hub.docker.com) e seu Docker ID
- Docker instalado e em execução localmente

### Criar repositório no Docker Hub

1. Acesse `Repositories` → `Create Repository`.
2. Escolha um nome (ex.: `node-hello-world`), descrição e visibilidade (público/privado).
3. Clique em `Create`.

Observação: verifique limitações do plano Free (número de repositórios privados etc.).

### Nome e tags da imagem

O Docker Hub espera imagens no formato `<DOCKER_ID>/<REPOSITÓRIO>[:tag]`.

Opções para preparar a imagem localmente:

- Recriar a imagem com a tag correta:
```bash
docker build -t <SEU_DOCKER_ID>/node-hello-world:latest .
```
- Ou retaggear uma imagem já existente:
```bash
docker tag node-demo:latest <SEU_DOCKER_ID>/node-hello-world:latest
```

Retag não remove a imagem original — ele cria outra referência (tag) para as mesmas camadas.

### Autenticar no Docker Hub

Faça login uma vez no seu ambiente local:
```bash
docker login
# informe Docker ID e senha
```
Depois do login, `docker push` funcionará sem autenticação repetida até você executar `docker logout`.

### Enviar (push) a imagem

Depois de taggear a imagem corretamente:
```bash
docker push <SEU_DOCKER_ID>/node-hello-world:latest
```

O Docker envia apenas as camadas que o registry não possui — se a imagem base (por exemplo `node`) já estiver no Docker Hub, somente as camadas novas serão transferidas.

### Exemplo rápido — fluxo completo
```bash
# 1. (Opcional) build
docker build -t node-demo:latest .

# 2. Tag para Docker Hub
docker tag node-demo:latest <SEU_DOCKER_ID>/node-hello-world:latest

# 3. Login (uma vez)
docker login

# 4. Push
docker push <SEU_DOCKER_ID>/node-hello-world:latest

# 5. Pull em outra máquina
docker pull <SEU_DOCKER_ID>/node-hello-world:latest
```

---

## Pulling & usando imagens compartilhadas

É comum baixar e executar imagens publicadas por terceiros ou por sua equipe. A seguir, os pontos principais e um exemplo prático.

### Comportamento básico

- `docker pull <imagem>` baixa a imagem do registry. Se a imagem for pública, não é necessário estar logado.
- `docker run` automaticamente tenta baixar a imagem se ela não existir localmente. Ou seja, executar `docker run <imagem>` sem `docker pull` faz o Docker buscar a imagem no registry.
- Porém, se a imagem já existir localmente, `docker run` NÃO verifica automaticamente se há uma versão mais recente no registry. Para garantir a versão mais recente, rode `docker pull <imagem>` antes de `docker run`.

### Exemplo prático (simulado)

1. Limpar imagens locais (cuidado: remove todas as imagens não usadas):
```bash
docker image prune -a
```

2. Fazer logout para demonstrar pull público (opcional):
```bash
docker logout
```

3. Baixar a imagem pública que foi publicada anteriormente:
```bash
docker pull academind/node-hello-world:latest
```

4. Verificar imagens locais:
```bash
docker images
```

5. Executar a imagem (exemplo expondo porta):
```bash
docker run --rm -p 8000:8000 academind/node-hello-world:latest
```
Use `-d` para executar em modo destacado (detached).

6. Parar o container em execução:
```bash
docker stop <container_id>
```

### Notas importantes sobre atualizações

- `docker pull` sempre busca a versão mais recente disponível no registry para a tag solicitada (`latest` por padrão se não informado).
- Se você já tem a imagem local e alguém atualizou e repushou a mesma tag no registry, `docker run` não irá baixar automaticamente essa nova versão — é preciso executar explicitamente `docker pull` antes de `docker run`.

### Registries privados

- Para usar um registry privado, inclua o host no nome da imagem: `registry.exemplo.com/usuario/repo:tag`.
- O fluxo de tag, login e push/pull é análogo; consulte a documentação do provedor para detalhes de autenticação.

---

## Boas práticas rápidas

- Não inclua segredos em imagens públicas.
- Use tags semânticas (`v1.0`, `2025-12-22`) além de `latest` para controle de versões.
- Reutilize imagens base oficiais para reduzir tamanho e transferências.
- Gerencie visibilidade (público/privado) conforme a sensibilidade do projeto.

---

Se quiser, salvo este conteúdo em `docker-hub.md` na pasta atual ou incluo screenshots e instruções passo a passo com imagens. Qual opção prefere?
