Copying Files Into & From A Container
docke cp
FROM node:18-alpine

WORKDIR /app

COPY package.json .

RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "start"]

Docker comands:


images => 

name = -t, docker tag
docke images
docker image inspect
removed = docker rmi, docker prune



containers => 
named = --name
configured in detail = --help
listed = docker ps
removed = docker rm

Stopping & Restarting Containers
start:

docker start name
docker start <nome_do_container>


see application:
docker ps -a  // Lista todos os containers, incluindo os que estão parados.

stop:
docker stop <nome_do_container>

restart:
docker restart <nome_do_container>


remove:
docker rm <nome_do_container>


docker logs <nome_do_container>
