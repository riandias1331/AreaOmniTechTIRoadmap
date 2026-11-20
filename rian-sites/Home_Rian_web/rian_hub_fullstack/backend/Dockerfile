FROM node:latest

WORKDIR /app

COPY . .

RUN rm -rf node_modules
RUN npm install

EXPOSE 3001

CMD ["npm", "start"]