# backend Dockerfile para um projeto Node.js com Express
    # Usa imagem oficial do Node.js
    FROM node:18

    # Define o diretório de trabalho dentro do container
    WORKDIR /app

    # Copia apenas os arquivos de dependência
    COPY package*.json ./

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