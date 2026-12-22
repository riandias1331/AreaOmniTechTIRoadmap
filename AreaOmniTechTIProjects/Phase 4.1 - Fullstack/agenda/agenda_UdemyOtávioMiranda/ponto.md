// Docker

docker build -t gcp-agendaudemy .
docker image ls
docker run -dp 3333:3333 --name cointainer-agenda gcp-agendaudemy