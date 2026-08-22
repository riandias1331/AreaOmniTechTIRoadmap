docker compose down -v
docker compose up --build


1. Primeira vez / Reset completo
# Para tudo, remove containers, redes e VOLUMES (bancos de dados)
docker-compose down -v

# Sobe tudo do zero, reconstruindo as imagens
docker-compose up --build


2. Uso normal (após já ter rodado)
bash
# Sobe os containers (sem reconstruir)
docker-compose up

# Ou em background (-d = detached)
docker-compose up -d


3. Quando alterar código
bash
# Só precisa --build se alterou package.json ou Dockerfile
docker-compose up --build

# Se só alterou código JS/TS, pode só:
docker-compose up  # (já sobe com as alterações por causa do volume)


4. Ver o que está rodando
bash
# Lista containers ativos
docker-compose ps

# Ver logs de todos
docker-compose logs -f

# Ver logs só do backend
docker-compose logs -f backend



5. Parar tudo
bash
# Para os containers (mantém dados)
docker-compose down

# Para e remove tudo (inclusive volumes/dados)
docker-compose down -v