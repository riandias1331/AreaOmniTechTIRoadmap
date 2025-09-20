# Banco de dados (Postgres)
docker run -d \
  --name postgres-db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=galoucura \
  -e POSTGRES_DB=meu_db \
  -p 5432:5432 \
  riandias/postgres:15

# Backend
docker run -d \
  --name backend-app \
  -e DATABASE_URL=postgres://postgres:galoucura@postgres-db:5432/postgres \
  -e MONGO_URL="mongodb+srv://..." \
  -e JWT_SECRET=secret_key12345 \
  -p 4000:4000 \
  riandias/backend-app:1.0

# Frontend
docker run -d \
  --name frontend-app \
  -e API_URL=http://backend-app:4000 \
  -p 5173:5173 \
  riandias/frontend-app:1.0
