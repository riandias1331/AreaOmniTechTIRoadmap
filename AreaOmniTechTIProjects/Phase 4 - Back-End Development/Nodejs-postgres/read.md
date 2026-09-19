//Docker
        // docker run --name node-postgres-db -e POSTGRES_PASSWORD=galoucura -p 5300:5432 -d postgres

    dockerfile
    # Usar Node.js LTS
    FROM node:20

    # Criar pasta no container
    WORKDIR /app

    # Copiar package.json e package-lock.json
    COPY package*.json ./

    # Instalar dependências
    RUN npm install

    # Copiar todo o código
    COPY . .

    # Expor porta do backend
    EXPOSE 3333

    # Comando para rodar a aplicação
    CMD ["npm", "run", "dev"]

    
    //docker-compose

    version: "3.8"

    services:
    db:
        image: postgres
        container_name: node-postgres-db
        environment:
        POSTGRES_PASSWORD: galoucura
        POSTGRES_USER: postgres
        POSTGRES_DB: meu_banco
        ports:
        - "5300:5432"
        volumes:
        - pgdata:/var/lib/postgresql/data

    backend:
        build: .
        container_name: meu-backend
        ports:
        - "3333:3333"
        environment:
        DATABASE_URL: postgres://postgres:galoucura@db:5432/meu_banco
        depends_on:
        - db
        volumes:
        - .:/app
        - /app/node_modules

    volumes:
    pgdata:





docker-compose up --build


b) Rodar em segundo plano (detached mode)
docker-compose up -d

c) Parar todos os serviços
docker-compose down

d) Ver logs de um serviço específico
docker-compose logs -f app



//

Fazer deploy sem Docker Compose

Se você não quiser usar Compose, faz manual:

Passo 1: Rodar o banco de dados
docker run -d \
  --name meu-postgres \
  -e POSTGRES_USER=usuario \
  -e POSTGRES_PASSWORD=senha \
  -e POSTGRES_DB=meubanco \
  -p 5432:5432 \
  postgres:15

Passo 2: Rodar sua aplicação
docker run -d \
  --name meu-app \
  -e DATABASE_URL="postgresql://usuario:senha@localhost:5432/meubanco" \
  -p 3000:3000 \
  seu-usuario/meu-app:1.0


Aqui você está subindo cada container manualmente e ligando o app ao banco via DATABASE_URL.

O Compose faz isso automaticamente, mas sem ele você controla tudo manualmente.

Se você quiser, posso te criar um passo a passo completo para colocar sua app Node + Prisma + Postgres no Docker Hub e rodar no Linux sem Compose, já pronto para produção.




// docker hub

Docker push — o que enviar

Você não envia o container rodando, você envia a imagem que você buildou.

Exemplo:

docker build -t riandias/nodejs-postgres:1.0 .
docker push riandias/nodejs-postgres:1.0


riandias/nodejs-postgres:1.0 → nome da imagem no Docker Hub + tag (1.0).

Não precisa mencionar o container que está rodando localmente.

Depois, no servidor, você faz:

docker pull riandias/nodejs-postgres:1.0
docker run -d -p 3000:3000 riandias/nodejs-postgres:1.0




✅ Resumo: push envia a imagem, não o container.


