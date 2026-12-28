# Docker Commands Cheat Sheet

## Basic Commands

- `docker --version`  
    Show Docker version.

- `docker info`  
    Display system-wide information.

- `docker pull <image>`  
    Download an image from Docker Hub.

- `docker images`  
    List all local images.

- `docker run <image>`  
    Run a container from an image.
    docker run -p 3000:3000 36c624b36d4f

- `docker ps`  
    List running containers.

- `docker ps -a`  
    List all containers (including stopped).

- `docker stop <container>`  
    Stop a running container.

- `docker start <container>`  
    Start a stopped container.

- `docker rm <container>`  
    Remove a container.

- `docker rmi <image>`  
    Remove an image.
- `docker rmi <image>`  
    Remove an image.

- `$docker rmi $(docker images -q)$`  
    Remove all images.

## Container Management

- `docker exec -it <container> bash`  
    Run a bash shell inside a running container.

- `docker logs <container>`  
    View logs from a container.

- `docker build -t <name>:<tag> .`  
    Build an image from a Dockerfile.

- `docker-compose up`  
    Start services defined in `docker-compose.yml`.

- `docker-compose down`  
    Stop and remove services.

---

*Replace `<image>` and `<container>` with actual names or IDs.*

## Image Building

- `docker build -t <image_name>:<tag> <path>`  
    Build a Docker image from a Dockerfile in the specified path.  
    Example: `docker build -t myapp:latest .`

- `docker build --no-cache -t <image_name>:<tag> <path>`  
    Build an image without using cache.

- `docker build -f <Dockerfile> -t <image_name>:<tag> <path>`  
    Specify a custom Dockerfile to build the image.