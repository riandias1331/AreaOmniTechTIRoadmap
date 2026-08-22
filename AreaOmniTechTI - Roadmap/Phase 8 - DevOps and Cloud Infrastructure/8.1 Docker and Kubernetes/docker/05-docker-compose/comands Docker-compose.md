docker-compose.yml

🔄 COMPARAÇÃO RÁPIDA:
Comando	Faz o que?	Quando usar?
build:	Cria imagem Docker	Após mudar código/Dockerfile
up:	Sobe containers	Para iniciar o app
up --build	Build + Up: em um comando	Quer tudo de uma vez

# Passo 1: rebuilda a imagem (obrigatório)
docker compose build

# Passo 2: recria e inicia os containers (atualiza a api)
docker compose up -d --build


# Para iniciar os serviços em segundo plano
Comands # docker-compose up -d  
# Para parar e remover os containers
docker-compose down  
# Para ver os logs dos serviços
 docker-compose logs  
# Para acessar o shell do container frontend
 docker-compose exec frontend sh  
# Para acessar o shell do container backend
 docker-compose exec backend sh  
# Para acessar o shell do container MongoDB
 docker-compose exec mongo sh  
# Para acessar o shell do container PostgreSQL
 docker-compose exec postgres sh  
# Para listar os containers em execução
 docker-compose ps  


## Comandos Essenciais do Docker Compose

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


## Comandos Avançados Úteis

| Comando                                      | Uso prático                                                               | Exemplo                                      |
|----------------------------------------------|---------------------------------------------------------------------------|----------------------------------------------|
| `docker compose up --build`                  | Força rebuild antes de iniciar                                            | `docker compose up --build -d`               |
| `docker compose down --remove-orphans`       | Remove containers que não estão mais no compose                           | `docker compose down --remove-orphans`       |
| `docker compose exec api npm run prisma:migrate` | Executa comando dentro do serviço (ex: migrate Prisma)                | `docker compose exec api npx prisma migrate dev` |
| `docker network ls`                          | Lista redes criadas                                                       | `docker network ls`                          |
| `docker network inspect <rede>`              | Veja detalhes da rede (containers conectados)                             | `docker network inspect estudos-network`     |
| `docker volume ls`                           | Lista volumes nomeados                                                    | `docker volume ls`                           |
| `docker volume rm <volume>`                  | Remove volume específico (cuidado!)                                       | `docker volume rm estudos_postgres_data`     |
