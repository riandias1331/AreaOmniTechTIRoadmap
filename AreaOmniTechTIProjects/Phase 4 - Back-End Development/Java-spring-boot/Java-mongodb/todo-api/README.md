# Todo API - Spring Boot + MongoDB + JWT

## Rodar local
    cp .env.example .env      # edite MONGO_URL e JWT_SECRET (>= 32 chars)
    mvn spring-boot:run

## Rodar com Docker
    docker compose up --build -d
    docker compose logs -f

## Testes
    mvn test

## Endpoints
| Metodo | Rota | Auth |
|---|---|---|
| POST | /api/auth/register | nao |
| POST | /api/auth/login | nao |
| GET | /api/todos?completed=true | sim |
| POST | /api/todos | sim |
| GET | /api/todos/{id} | sim |
| PUT | /api/todos/{id} | sim |
| PATCH | /api/todos/{id}/toggle | sim |
| DELETE | /api/todos/{id} | sim |
| GET | /actuator/health | nao |
