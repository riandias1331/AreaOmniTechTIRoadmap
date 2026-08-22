Mongo



#Postgres

docker pull postgres?

docker run --name some-postgres -e POSTGRES_PASSWORD=mysecretpassword -d postgres
docker run --name addname-postgres -e POSTGRES_PASSWORD=galoucura -p 5432:5432 -d postgres
            


docker ps

docker inspect id                       
docker exec -it postgres-db psql -U postgres

postgres=#
\l
\c postgres
\dt
\q