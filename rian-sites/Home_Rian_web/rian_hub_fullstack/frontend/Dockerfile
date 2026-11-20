FROM node:latest

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 5173

# Rodar em modo dev (acessível de fora do container)
CMD ["npm", "run", "dev", "--", "--host"]