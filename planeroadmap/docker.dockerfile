# Passo a Passo para Configurar e Executar a API com Docker
# 1. Entender o Dockerfile
# O Dockerfile fornecido define como a imagem da sua aplicação será construída. Aqui está a explicação do que ele faz:

# FROM node:latest: Usa a imagem mais recente do Node.js como base.
# WORKDIR /API_RESTful_nodejs-express-mongodb-prisma_autenticaçãoJWT_docker: Define o diretório de trabalho dentro do container.
# COPY package*.json ./: Copia os arquivos package.json e package-lock.json (se houver) para o diretório de trabalho.
# RUN npm install: Instala as dependências listadas no package.json.
# COPY . .: Copia todos os arquivos do projeto para o diretório de trabalho no container.
# EXPOSE 3333: Expõe a porta 3333, que será usada pela aplicação.
# CMD ["node", "main.js"]: Define o comando para iniciar a aplicação, executando o arquivo main.js com o Node.js.

# Nota: Certifique-se de que o arquivo principal da sua aplicação é realmente main.js. Se for outro arquivo (como src/server.js), ajuste o CMD no Dockerfile para CMD ["node", "src/server.js"].

# 2. Preparar o Ambiente
# Antes de começar, verifique se você tem o Docker instalado no seu computador:

# Instalar o Docker: Baixe e instale o Docker Desktop para Windows/Mac ou siga as instruções para Linux.
# Verificar instalação:
# bashdocker --version
# docker-compose --version
# Certifique-se de que ambos estão instalados.

# Crie uma pasta para o projeto (se ainda não existir):
# bashmkdir API_RESTful_nodejs-express-mongodb-prisma_autenticaçãoJWT_docker
# cd API_RESTful_nodejs-express-mongodb-prisma_autenticaçãoJWT_docker
# Coloque o Dockerfile e os arquivos do projeto (como package.json, main.js, etc.) nesta pasta.

# 3. Criar a Imagem Docker
# Na pasta do projeto, construa a imagem Docker com o comando:
# bashdocker build -t api-restful-nodejs:latest .

# -t api-restful-nodejs:latest: Nomeia a imagem como api-restful-nodejs com a tag latest.
# .: Indica que o Dockerfile está na pasta atual.

# Verificar a imagem criada:
# bashdocker images
# Você verá a imagem api-restful-nodejs:latest listada.

# 4. Executar o Container
# Agora, execute um container a partir da imagem criada:
# bashdocker run -d --name api-restful -p 3333:3333 api-restful-nodejs:latest

# -d: Roda o container em modo "detached" (em segundo plano).
# -p 3333:3333: Mapeia a porta 3333 do host para a porta 3333 do container.
# --name api-restful: Nomeia o container como api-restful.

# Verificar se o container está rodando:
# bashdocker ps
# Se o container não aparecer, verifique todos os containers (incluindo parados):
# bashdocker ps -a

# 5. Configurar o MongoDB (se necessário)
# Como sua API usa MongoDB, você precisará de um container separado para o banco de dados. Para rodar um container MongoDB:
# bashdocker run -d --name mongodb -p 27017:27017 mongo:latest

# -p 27017:27017: Mapeia a porta padrão do MongoDB.
# mongo:latest: Usa a imagem oficial mais recente do MongoDB.

# Conectar a API ao MongoDB:

# Certifique-se de que sua aplicação Node.js está configurada para se conectar ao MongoDB no endereço mongodb://mongodb:27017/nome_do_banco.
# Para que os containers se comuniquem, crie uma rede Docker:
# bashdocker network create api-network
# docker network connect api-network api-restful
# docker network connect api-network mongodb



# 6. Usar Docker Compose (Opcional, mas Recomendado)
# Para simplificar a execução da API e do MongoDB juntos, crie um arquivo docker-compose.yml na raiz do projeto:
# yamlversion: '3.8'
# services:
#   api:
#     build:
#       context: .
#       dockerfile: Dockerfile
#     ports:
#       - "3333:3333"
#     networks:
#       - api-network
#     depends_on:
#       - mongodb
#   mongodb:
#     image: mongo:latest
#     ports:
#       - "27017:27017"
#     networks:
#       - api-network
# networks:
#   api-network:
#     driver: bridge
# Inicie os serviços com:
# bashdocker-compose up -d

# Isso cria e inicia os containers da API e do MongoDB, conectando-os à mesma rede (api-network).
# Use docker-compose up --build se precisar reconstruir a imagem.


# 7. Gerenciar Containers
# Aqui estão os comandos úteis para gerenciar seus containers:

# Ver logs do container da API:
# bashdocker logs api-restful

# Acessar o terminal do container:
# bashdocker exec -it api-restful /bin/bash
# Se o container não tiver bash, use:
# bashdocker exec -it api-restful sh

# Parar o container:
# bashdocker stop api-restful

# Remover o container:
# bashdocker rm api-restful

# Reiniciar automaticamente o container:
# bashdocker update --restart unless-stopped api-restful

# Parar e remover todos os containers do Docker Compose:
# bashdocker-compose down



# 8. Testar a Aplicação

# Acesse a API em http://localhost:3333 no seu navegador ou use ferramentas como Postman.
# Se a API não responder, verifique os logs (docker logs api-restful) para identificar erros, como problemas de conexão com o MongoDB ou arquivo main.js incorreto.


# 9. Dicas Adicionais

# Configuração do Prisma: Se sua aplicação usa Prisma, certifique-se de que o arquivo schema.prisma está configurado corretamente e que as migrações foram aplicadas. Você pode rodar as migrações dentro do container:
# bashdocker exec -it api-restful npx prisma migrate dev

# Autenticação JWT: Verifique se as variáveis de ambiente (como JWT_SECRET) estão configuradas. Você pode passá-las no docker run:
# bashdocker run -d --name api-restful -p 3333:3333 -e JWT_SECRET=seu_segredo api-restful-nodejs:latest
# Ou adicione-as no docker-compose.yml:
# yamlapi:
#   environment:
#     - JWT_SECRET=seu_segredo

# Remover imagens não utilizadas:
# bashdocker image prune

# Ver redes Docker:
# bashdocker network ls
# docker network inspect api-network



# 10. Publicar a Imagem no Docker Hub (Opcional)
# Se quiser compartilhar sua imagem:

# Crie uma conta no Docker Hub.
# Faça login no terminal:
# bashdocker login

# Tag sua imagem:
# bashdocker tag api-restful-nodejs:latest seu_usuario/api-restful-nodejs:latest

# Envie para o Docker Hub:
# bashdocker push seu_usuario/api-restful-nodejs:latest



# Resumo dos Comandos Principais
# bash# Construir a imagem
# docker build -t api-restful-nodejs:latest .

# # Rodar o container da API
# docker run -d --name api-restful -p 3333:3333 api-restful-nodejs:latest

# # Rodar o container do MongoDB
# docker run -d --name mongodb -p 27017:27017 mongo:latest

# # Criar uma rede
# docker network create api-network
# docker network connect api-network api-restful
# docker network connect api-network mongodb

# # Usar Docker Compose
# docker-compose up -d

# # Verificar containers
# docker ps
# docker ps -a

# # Ver logs
# docker logs api-restful

# # Acessar o terminal
# docker exec -it api-restful /bin/bash

# Possíveis Problemas e Soluções

# Erro: Porta já em uso:
# Verifique se a porta 3333 ou 27017 está ocupada:
# bashlsof -i :3333
# Mate o processo ou use outra porta (ex.: -p 3334:3333).
# Erro: main.js não encontrado:
# Ajuste o CMD no Dockerfile para o arquivo correto (ex.: CMD ["node", "src/server.js"]).
# Erro de conexão com MongoDB:
# Confirme que a URL de conexão no código da API aponta para mongodb://mongodb:27017/nome_do_banco.


# #####################################################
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
CMD ["node", "main.js"]

# Doker Comands
# # Build a Docker image,  na pasta d projeto(se for no back ou no front, separados)
# //letras minusculas 
# docker build -t <image_name>:<tag> .     exemplo: docker build -t server .

# # List all Docker images
# docker images
# docker images ls

# # Run a container from an image
# docker run -d --name <container_name> -p <host_port>:<container_port> <image_name>:<tag>
# docker run -d --name postgres-db -p 5432:5432 postgres:latest
# docker run -p --name postgres-db -p 5432:5432 postgres:latest
# docker run -dp --name postgres-db -p 5432:5432 postgres:latest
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


CMD ["node", "main.js"]