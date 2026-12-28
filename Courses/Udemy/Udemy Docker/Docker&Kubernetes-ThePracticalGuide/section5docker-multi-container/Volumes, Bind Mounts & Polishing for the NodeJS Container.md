Section 5: Volumes, Bind Mounts & Polishing for the NodeJS Container
Quando rodamos uma aplicação Node.js em Docker, precisamos resolver dois problemas principais:

Persistência de dados → Bancos de dados (Postgres, Mongo) não podem perder tudo quando o container morre.
Desenvolvimento produtivo → Queremos hot-reload (mudar código → servidor reinicia automaticamente) sem rebuildar a imagem toda hora.

5.1 Tipos de armazenamento no Docker


TipoO que é?PersistênciaUso comumRecomendado paraVolumesArmazenamento gerenciado pelo DockerSimBancos de dados, arquivos críticosProdução / Dados importantesBind MountsPasta do host mapeada diretamente no containerSimCódigo fonte (hot-reload), configsDesenvolvimentotmpfsArmazenamento em memória (RAM)NãoCache temporário, sessões rápidasPerformance extrema
5.2 Configuração recomendada para seu projeto multi-container
Aqui está o docker-compose.yml completo e polido com volumes, bind mounts e otimizações:
YAMLversion: '3.9'

services:
  api:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: backend-api
    ports:
      - "3000:3000"
    volumes:
      # Bind Mount: hot-reload no desenvolvimento (código reflete na hora)
      - .:/app
      # Ignora node_modules do host (evita conflitos de versões)
      - /app/node_modules
    environment:
      - NODE_ENV=development
      - DATABASE_URL=postgresql://user:pass@postgres:5432/dbname?schema=public
      - MONGO_URL=mongodb://mongo:27017/dbname
    depends_on:
      postgres:
        condition: service_healthy
      mongo:
        condition: service_healthy
    networks:
      - backend

  postgres:
    image: postgres:16-alpine
    container_name: db-postgres
    restart: unless-stopped
    environment:
      POSTGRES_USER: user
      POSTGRES_PASSWORD: pass
      POSTGRES_DB: dbname
    ports:
      - "5432:5432"  # só se quiser acessar do host
    volumes:
      # Volume nomeado: dados persistem mesmo se container morrer
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U user"]
      interval: 5s
      timeout: 5s
      retries: 5
    networks:
      - backend

  mongo:
    image: mongo:7
    container_name: db-mongo
    restart: unless-stopped
    ports:
      - "27017:27017"
    volumes:
      # Volume nomeado para persistência
      - mongo_data:/data/db
    healthcheck:
      test: echo 'db.runCommand("ping").ok' | mongosh localhost:27017/test --quiet
      interval: 10s
      timeout: 10s
      retries: 5
    networks:
      - backend

networks:
  backend:
    driver: bridge

volumes:
  postgres_data:
  mongo_data:
5.3 Explicação das partes principais

Bind Mount no api:YAML- .:/app→ Todo arquivo do seu projeto (src, package.json) é mapeado para /app no container.
Quando você salva um arquivo no VS Code, o Nodemon reinicia automaticamente (hot-reload).
Ignorar node_modules:YAML- /app/node_modules→ Evita que o node_modules do host (Windows/Mac) entre em conflito com o do container (Linux).
Volumes nomeados para bancos:YAMLpostgres_data:/var/lib/postgresql/data
mongo_data:/data/db→ Dados ficam salvos no host (em /var/lib/docker/volumes). Mesmo se você rodar docker compose down -v (sem -v), os dados sobrevivem.
Healthchecks:
Garante que o Postgres e Mongo estejam realmente prontos antes de iniciar a API.
Evita erros clássicos de "Connection refused".

Restart: unless-stopped:
Containers reiniciam sozinhos se crasharem (útil em produção local).


5.4 Dicas de polishing (polimento final)

.dockerignore (crie esse arquivo na raiz):textnode_modules
.git
.env
*.log
Nodemon no desenvolvimento:
No package.json:JSON"scripts": {
  "dev": "nodemon src/server.ts"
}
Produção (remova bind mount):
Quando for pra prod, use só COPY no Dockerfile e remova o volume .:/app.

5.5 Teste rápido
Bashdocker compose up -d
docker compose logs -f api
# Altere um arquivo .ts → veja o Nodemon reiniciar instantaneamente
Com isso, seu projeto multi-container está profissional, com persistência, hot-reload e estabilidade.
É exatamente o tipo de coisa que recruiters e times gostam de ver no GitHub.