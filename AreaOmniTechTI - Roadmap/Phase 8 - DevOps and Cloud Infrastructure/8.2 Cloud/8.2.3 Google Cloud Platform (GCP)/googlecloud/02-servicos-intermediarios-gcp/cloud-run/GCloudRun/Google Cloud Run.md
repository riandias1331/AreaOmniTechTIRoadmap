# Connecting to Google Cloud Run

To connect to Google Cloud Run, follow these steps:

## Prerequisites
1. Install the [Google Cloud SDK](https://cloud.google.com/sdk/docs/install).
2. Authenticate with your Google Cloud account:
    ```bash
    gcloud auth login
    ```
3. Set your desired project:
    ```bash
    gcloud config set project [PROJECT_ID]
    ```

## Deploying to Cloud Run
1. Build your container image:
    ```bash
    gcloud builds submit --tag gcr.io/[PROJECT_ID]/[IMAGE_NAME]
    ```
2. Deploy the container to Cloud Run:
    ```bash
    gcloud run deploy [SERVICE_NAME] \
         --image gcr.io/[PROJECT_ID]/[IMAGE_NAME] \
         --platform managed
    ```

## Accessing the Service
After deployment, the service URL will be displayed. Use it to access your application.

For more details, refer to the [Google Cloud Run documentation](https://cloud.google.com/run/docs).


<!-- Api rest nodejs docker -->
## Deploying a Node.js Express API to Google Cloud Run Without Docker

To deploy a Node.js Express API to Google Cloud Run without using Docker, follow these steps:

### 1. Prepare Your Application
Ensure your Node.js Express application has the following files:
- `package.json` with all dependencies listed.
- An entry point file (e.g., `index.js` or `app.js`) that starts the Express server.

### 2. Add a `start` Script
In your `package.json`, add a `start` script to run your application:
```json
"scripts": {
    "start": "node index.js"
}
```

### 3. Deploy Using Google Cloud Buildpacks
Google Cloud Buildpacks can automatically detect and build your application. Use the following command to deploy:

-- gcloud init

```bash
gcloud run deploy [SERVICE_NAME] \
        --source . \
        --platform managed \
        --allow-unauthenticated
```

### 4. Test the API
After deployment, the service URL will be displayed. Use tools like `curl` or Postman to test your REST API.

For more details, refer to the [Google Cloud Run Buildpacks documentation](https://cloud.google.com/run/docs/buildpacks).


<!-- Api rest nodejs with docker -->
## Deploying a REST API with Node.js to Google Cloud Run

To deploy a REST API built with Node.js to Google Cloud Run, follow these steps:

### 1. Create a Dockerfile
Ensure your Node.js application has a `Dockerfile` in its root directory. Below is an example:

```dockerfile
# Use the official Node.js image.
FROM node:16

# Set the working directory.
WORKDIR /usr/src/app

# Copy package.json and install dependencies.
COPY package*.json ./
RUN npm install

# Copy the application code.
COPY . .

# Expose the port the app runs on.
EXPOSE 8080

# Start the application.
CMD ["npm", "start"]
```

### 2. Build and Push the Docker Image
Use the following commands to build and push your Docker image to Google Container Registry:

```bash
gcloud builds submit --tag gcr.io/[PROJECT_ID]/[IMAGE_NAME]
```

### 3. Deploy to Cloud Run
Deploy the containerized REST API to Cloud Run:

```bash
gcloud run deploy [SERVICE_NAME] \
    --image gcr.io/[PROJECT_ID]/[IMAGE_NAME] \
    --platform managed \
    --allow-unauthenticated
```

### 4. Test the API
After deployment, the service URL will be displayed. Use tools like `curl` or Postman to test your REST API.

For more information, refer to the [Google Cloud Run documentation](https://cloud.google.com/run/docs).

<!--  -->

# PASSO A PASSO - gcloud init para API REST com Node.js

1. Abra o terminal do Cloud SDK:
   Caminho: C:\Users\SEU_USUARIO\AppData\Local\Google\Cloud SDK

2. Execute o comando:
   gcloud init

3. Aguarde o diagnóstico de rede finalizar (1/1 checks passed).

4. Quando solicitado, confirme o login com sua conta Google:
   Digite "y" e pressione Enter.

5. Seu navegador será aberto para você fazer login.
   Faça login com sua conta Google.

6. Após login, o terminal mostrará:
   You are signed in as: [SEU_EMAIL].

7. Escolha um projeto:
   - Digite o número correspondente (ex: 1) para um projeto existente.
   - OU escolha [2] para inserir manualmente um Project ID.
   - OU escolha [3] para criar um novo projeto.

⚠️ Dica: O Project ID precisa existir ou estar ativo.

8. Se quiser criar uma nova configuração:
   - Digite "2" na pergunta "Pick configuration to use".
   - Dê um nome como: apirest

9. Escolha a conta novamente, se necessário:
   Ex: Digite "1" para usar a conta logada.

10. Escolha o projeto que será usado por padrão:
    Ex: Digite "1" para usar o projeto `arctic-anvil-436120-m7`.

11. Ao final, a CLI confirmará:
    * Conta: blackscorpionbh@gmail.com
    * Projeto: arctic-anvil-436120-m7
    * Configuração criada: apirest

12. Sugestões do que fazer após a configuração:
    - gcloud --help
    - gcloud help COMMAND
    - gcloud topic configurations
    - gcloud cheat-sheet

✅ A Google Cloud CLI está pronta para uso com sua API REST Node.js.
