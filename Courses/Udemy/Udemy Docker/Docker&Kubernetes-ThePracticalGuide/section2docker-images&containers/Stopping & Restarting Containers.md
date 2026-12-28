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
