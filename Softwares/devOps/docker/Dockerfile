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




