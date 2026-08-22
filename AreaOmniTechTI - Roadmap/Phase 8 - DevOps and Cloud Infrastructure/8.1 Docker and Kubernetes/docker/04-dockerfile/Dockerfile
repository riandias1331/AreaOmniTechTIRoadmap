#  Dockerfile Backend Node.js com Express
        # Escolhe a imagem base oficial do Node.js
        FROM node:20-slim
        # ultima versão nodejs
        FROM node:latest 
        # ultima versão nodejs
        FROM anywhere as anything 

        # Define o diretório de trabalho dentro do container
        WORKDIR /nome-pasta-projeto

        # Copia os arquivos de dependências para o container
        COPY package*.json ./

        # Remove a pasta node_modules se existir, para evitar conflitos
        RUN rm -rf node_modules
        # Instala as dependências do projeto
        RUN npm install 

        # Copia o restante dos arquivos do projeto para o container
        COPY . .

        # Expõe a porta que a aplicação irá utilizar
        EXPOSE 3333

        # Define o comando padrão para iniciar a aplicação
        # Substitua 'main.js' pelo arquivo principal do seu projeto ou coloca src/server.js se for o caso'
        # Se o seu projeto usa TypeScript, você pode precisar compilar antes de iniciar
        # RUN npm run build
        CMD ["npm", "start"] 




# Dockerfile front 

            # Build stage
            FROM node:18-alpine as build

            WORKDIR /app

            # Copiar package.json
            COPY package*.json ./

            # Instalar todas as dependências (incluindo dev)
            RUN npm ci

            # Copiar código e build
            COPY . .
            RUN npm run build

            # Production stage
            FROM nginx:alpine

            # Copiar build do React
            COPY --from=build /app/dist /usr/share/nginx/html

            # Copiar configuração nginx personalizada
            COPY nginx.conf /etc/nginx/conf.d/default.conf

            # Expor porta
            EXPOSE 80

            CMD ["nginx", "-g", "daemon off;"]


# Doker Comands


# # Build a Docker image,  na pasta d projeto(se for no back ou no front, separados)
# //letras minusculas 
# docker build -t <image_name>:<tag> .     exemplo: docker build -t server .
## docker build -t gcp-run-api-rest .


# # List all Docker images
# docker images
# docker images ls

# # Run a container from an image
# in use: docker run -dp 3333:3333 --name meu-container api-rest
# docker run -d --name <container_name> <image_name>:<tag>
# docker run -d --name <container_name> -p <host_port>:<container_port> <image_name>:<tag>
# docker run -d --name postgres-db -p 5432:5432 postgres:latest
# docker run -p --name postgres-db -p 5432:5432 postgres:latest
# docker run -dp --name postgres-db -p 5432:5432 postgres:latest
#docker run -dp --name backend-app -p 4000:4000 backend-image:latest
#docker run -dp --name frontend-app -p 5173:5173 frontend-image:latest

##Diferença entre -d e -dp
## -d: roda o container em modo "detached" (em segundo plano).
## -p: mapeia a porta do host para a porta do container.
## Juntos (-dp): Roda em segundo plano e faz o mapeamento de portas.
# #-p 5432:5432: mapeia a porta 5432 do seu computador (host) para a porta 5432 do container (PostgreSQL padrão).
### postgres:latest: imagem oficial do PostgreSQL, versão mais recente.


# # List all running containers
# docker ps

# # List all containers (including stopped ones)
# docker ps -a

# # Stop a running container
# docker stop <container_name_or_id>

# # Remove a container
# docker rm <container_name_or_id>

# # Remove an image
# docker rmi <image_name>:<tag>

# # View logs of a container
# docker logs <container_name_or_id>

# # Access a running container's shell
# docker exec -it <container_name_or_id> /bin/bash

# # Pull an image from Docker Hub
# docker pull <image_name>:<tag>

# # Push an image to Docker Hub
# docker push <image_name>:<tag>

# docker ps // running
# docker ps -a // all containers
# docker stop <container_name_or_id>
# docker rm <container_name_or_id>

# run command in running service container
# docker exec -it <container_name_or_id> /bin/bash // it: enter container, -it: interactive terminal
# docker exec -it <container_name_or_id> sh # sh: shell, caso o container não tenha bash
# docker exec  <container_name_or_id> <comand>
# docker exec -it <container_name_or_id> <comand> # exemplo: docker exec -it postgres-db psql -U postgres


# start service difined in docker compose file
# docker-compose up -d
# docker-compose up # docker-compose up --build


# comands docker network 
# docker network ls # List all networks
# docker network inspect <network_name> # View details of a specific network
# docker network create <network_name> # Create a new network
# docker network rm <network_name> # Remove a network
# docker network connect <network_name> <container_name> # Connect a container to a network
# docker network disconnect <network_name> <container_name> # Disconnect a container from a network

# quando ligar seu computador novamente, você pode iniciar o container com este 
# docker start serverfull

# Se quiser que ele seja iniciado automaticamente junto com o Docker, dá pra usar:
# docker update --restart unless-stopped serverfull

# -----------------------------------------------
# Comentários explicativos:
# FROM: Define a imagem base do container.
# WORKDIR: Define o diretório de trabalho padrão.
# COPY: Copia arquivos do host para o container.
# RUN: Executa comandos durante a construção da imagem.
# EXPOSE: Informa a porta que será utilizada.
# CMD: Define o comando padrão de inicialização.





FROM node:latest 

WORKDIR /API_RESTful_nodejs-express-mongodb-prisma_autenticaçãoJWT_docker

COPY package*.json ./

RUN npm install 

COPY . .

EXPOSE 3333


CMD ["npm", "start"]




 ##
 ##

 # backend Dockerfile para um projeto Node.js com Express
    # Usa imagem oficial do Node.js
    FROM node:18

    # Define o diretório de trabalho dentro do container
    WORKDIR /app

    # Copia apenas os arquivos de dependência
    COPY package*.json ./

    RUN rm -rf node_modules
    # Instala as dependências do projeto
    RUN npm install

    # Copia o restante dos arquivos do backend
    COPY . .

    # Expõe a porta usada pelo Express
    EXPOSE 3000

    # Comando padrão para iniciar o servidor
    CMD ["npm", "start"]

#  Front (Separados por pasta)

    # Usa imagem do Node.js
    FROM node:18

    # Diretório de trabalho no container
    WORKDIR /app

    # Copia os arquivos de dependência primeiro (para cache de build)
    COPY package*.json ./

    # Instala as dependências do React
    RUN npm install

    # Copia o restante dos arquivos do frontend
    COPY . .

    # Exponha a porta usada pelo Vite ou React Scripts
    EXPOSE 5173

    # Comando padrão para iniciar o frontend
    CMD ["npm", "run", "dev"]



    
# Dockerfile para um projeto Node.js com Express e MongoDB

# O que esse Dockerfile faz:
# | Etapa | Descrição | 
# | FROM node:20-alpine | Usa uma imagem leve do Node.js | 
# | WORKDIR /app | Define /app como raiz da aplicação | 
# | COPY package*.json ./ | Copia os arquivos de dependência | 
# | RUN npm install | Instala as libs com o npm | 
# | COPY . . | Copia o restante dos arquivos pro container | 
# | EXPOSE 3333 | Expõe a porta que sua API usa | 
# | CMD ["npm", "start"] | Inicia sua aplicação com o comando do package.json | 






## docker multi stage build exemplo simples


# # Use the official Node.js image as the base image
# FROM node:18

# # Set the working directory inside the container
# WORKDIR /app

# # Copy package.json and package-lock.json to the working directory
# COPY package*.json ./

# # Install dependencies
# RUN npm install

# # Copy the rest of the application code to the working directory
# COPY . .

# # Expose the port the app runs on
# EXPOSE 3000

# # Define the command to run the application
# CMD ["npm", "run", "dev"]





#####################################################################################
#####################################################################################
#####################################################################################


# 1️⃣ Criação tradicional de imagens

# No Docker normal, você faz algo como:

# FROM node:20
# WORKDIR /app
# COPY package*.json ./
# RUN npm install
# COPY . .
# CMD ["node", "server.js"]


# Problema: tudo o que você copia e instala entra na imagem final.

# Dependências de build (ex: typescript, webpack) ficam na imagem mesmo depois que não são mais necessárias → aumenta tamanho da imagem.

# 2️⃣ Multi-Stage Build

# Você cria múltiplos “estágios” dentro de um mesmo Dockerfile.

# Primeiro estágio: faz o build completo do app (dependências, compilação, assets).

# Segundo estágio: copia apenas o que é necessário para rodar o app final.

# Exemplo:

# # Stage 1: Build
# FROM node:20 AS build
# WORKDIR /app
# COPY package*.json ./
# RUN npm install
# COPY . .
# RUN npm run build    # por exemplo, transpilar TS para JS

# # Stage 2: Production
# FROM node:20-slim
# WORKDIR /app
# COPY --from=build /app/dist ./dist
# COPY --from=build /app/package*.json ./
# RUN npm install --only=production
# CMD ["node", "dist/server.js"]


# --from=build → copia arquivos do estágio de build.

# Resultado: imagem muito menor, sem dependências de desenvolvimento.

# 3️⃣ Diferença principal
# Tradicional	Multi-Stage Build
# 1 estágio, tudo entra na imagem	2+ estágios, só o necessário vai pra produção
# Imagem maior	Imagem menor e mais rápida para deploy
# Mais simples	Mais complexa, mas eficiente
# Serve qualquer app	Ideal para apps que precisam de build (Node, Java, Go, etc.)
# 4️⃣ Quando usar

# Apps que precisam compilar algo antes de rodar (TypeScript, React, Angular, Go).

# Quando você quer reduzir tamanho da imagem e acelerar deploy.

# Projetos que vão para Cloud Run, App Engine, Kubernetes, onde cada MB conta.