# Comandos Essenciais Docker & Docker Compose

Guia rápido e prático para Docker e Docker Compose (2025).

## 1. Comandos Básicos do Docker (Container Individual)

| Comando                                      | O que faz                                                                 | Exemplo                                      |
|----------------------------------------------|---------------------------------------------------------------------------|----------------------------------------------|
| `docker ps`                                  | Lista containers rodando                                                  | `docker ps`                                  |
| `docker ps -a`                               | Lista todos containers (ativos e parados)                                 | `docker ps -a`                               |
| `docker images`                              | Lista imagens locais                                                      | `docker images`                              |
| `docker run -d --name meu-app -p 80:80 nginx`| Roda um container em background, nomeado, mapeando portas                | `docker run -d --name web -p 8080:80 nginx`  |
| `docker stop <container>`                    | Para um container                                                         | `docker stop minha-api`                      |
| `docker start <container>`                   | Inicia um container parado                                                | `docker start minha-api`                     |
| `docker rm <container>`                      | Remove container parado                                                   | `docker rm minha-api`                        |
| `docker rmi <image>`                         | Remove imagem                                                             | `docker rmi node:20`                         |
| `docker exec -it <container> bash`           | Entra no container (shell interativo)                                     | `docker exec -it minha-api bash`             |
| `docker logs <container>`                    | Mostra logs do container                                                  | `docker logs -f minha-api`                   |
| `docker cp <container>:/caminho arquivo`     | Copia arquivo do container pro host                                       | `docker cp minha-api:/app/.env .`            |

## 2. Comandos Essenciais do Docker Compose

| Comando                                      | O que faz                                                                 | Exemplo                                      |
|----------------------------------------------|---------------------------------------------------------------------------|----------------------------------------------|
| `docker compose up`                          | Cria e inicia todos os serviços (roda em foreground)                     | `docker compose up`                          |
| `docker compose up -d`                       | Roda em background (detached)                                             | `docker compose up -d`                       |
| `docker compose down`                        | Para e remove containers, redes e volumes anônimos                        | `docker compose down`                        |
| `docker compose down -v`                     | Remove também os volumes nomeados (reseta bancos)                         | `docker compose down -v`                     |
| `docker compose ps`                          | Lista serviços rodando                                                    | `docker compose ps`                          |
| `docker compose logs`                        | Mostra logs de todos os serviços                                          | `docker compose logs -f api`                 |
| `docker compose logs -f <serviço>`           | Segue logs em tempo real de um serviço específico                         | `docker compose logs -f api`                 |
| `docker compose exec <serviço> bash`         | Entra no container de um serviço                                          | `docker compose exec api bash`               |
| `docker compose restart <serviço>`           | Reinicia um serviço específico                                            | `docker compose restart api`                 |
| `docker compose build`                       | Rebuilda as imagens definidas no compose                                  | `docker compose build`                       |
| `docker compose build --no-cache`            | Rebuilda sem cache (útil quando muda Dockerfile)                          | `docker compose build --no-cache`            |
| `docker compose config`                      | Valida e mostra o compose processado                                      | `docker compose config`                      |

## 3. Comandos Avançados Úteis

| Comando                                      | Uso prático                                                               | Exemplo                                      |
|----------------------------------------------|---------------------------------------------------------------------------|----------------------------------------------|
| `docker compose up --build`                  | Força rebuild antes de iniciar                                            | `docker compose up --build -d`               |
| `docker compose down --remove-orphans`       | Remove containers que não estão mais no compose                           | `docker compose down --remove-orphans`       |
| `docker compose exec api npm run prisma:migrate` | Executa comando dentro do serviço (ex: migrate Prisma)                | `docker compose exec api npx prisma migrate dev` |
| `docker network ls`                          | Lista redes criadas                                                       | `docker network ls`                          |
| `docker network inspect <rede>`              | Veja detalhes da rede (containers conectados)                             | `docker network inspect estudos-network`     |
| `docker volume ls`                           | Lista volumes nomeados                                                    | `docker volume ls`                           |
| `docker volume rm <volume>`                  | Remove volume específico (cuidado!)                                       | `docker volume rm estudos_postgres_data`     |

## 4. Dicas Rápidas para Estudos

- Sempre rode `docker compose up -d` para iniciar tudo de uma vez.
- Use `docker compose logs -f api` para debuggar sua aplicação Node.js.
- Para resetar tudo: `docker compose down -v` (perde dados dos bancos).
- Entre no container: `docker compose exec api bash` → depois rode `npm run dev` manualmente se precisar.
- Hot-reload funciona com volume `.:/app` (veja seu compose).

## 5. Estrutura Recomendada de Projeto



# Passo 1: rebuilda a imagem (obrigatório)
docker compose build

# Passo 2: recria e inicia os containers (atualiza a api)
docker compose up -d --build