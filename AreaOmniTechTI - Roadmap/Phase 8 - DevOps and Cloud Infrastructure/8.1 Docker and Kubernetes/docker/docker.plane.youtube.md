### Docker
## Create a dockerfile and/or docker compose file

// Meus Projetos:
        criar dockerfile no back e outro front
        docker compose -build


        alteraçoes: 
            pasta raiz/ back e front:     
                >>  docker compose down -v
                >> docker compose up --build

                docker compose down -v
                docker compose up --build
                --

                docker compose down -v   # para tudo + remove volumes (zera db local, se tiver)
                docker compose up --build   # rebuilda imagens e sobe novamente



        docker compose up

// Dipresh 
docker pull postgres
docker run --name postgres-db_image-name -e POSTGRES_PASSWORD=galoucura -p 5432:5432 -d postgres
docker ps


// Fernanda k
        dockerfile:
                docekr build -t name_image . // dockerfile na raiz do projeto -> gerar imagem docker
                docker run -p 3333:3333 name_image -> executar imagem docker

        docker compoose:
                install docker compoose
                
