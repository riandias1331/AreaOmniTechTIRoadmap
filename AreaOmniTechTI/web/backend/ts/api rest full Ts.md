API REST com Node.js, Express, MongoDB e TypeScript
Este projeto é uma API REST simples para gerenciamento de usuários, construída com Node.js, Express, MongoDB e TypeScript. Ele permite criar, listar, buscar, atualizar e deletar usuários, usando ts-node para executar arquivos TypeScript diretamente durante o desenvolvimento, sem gerar a pasta dist. O guia é voltado para iniciantes, com instruções claras e dicas para depuração.
Pré-requisitos
Antes de começar, certifique-se de ter instalado:

Node.js (versão 16 ou superior): Download
MongoDB: Um banco local ou uma conexão com MongoDB Atlas.
npm: Gerenciador de pacotes (já incluído com o Node.js).
Um editor de texto, como VS Code, com suporte a TypeScript.

Estrutura do projeto
A estrutura do projeto é organizada para ser simples e escalável:
project-apits/
├── src/
│   ├── controllers/         # Lógica das rotas (controladores)
│   │   └── userController.ts
│   ├── models/             # Modelos do Mongoose (esquemas)
│   │   └── userModel.ts
│   ├── mddlewares/         # 
│   │   └── auth.ts
│   ├── config/             # M
│   │   └── db.ts
├── routes.ts               # Definição das rotas
├── server.ts               # Configuração do servidor
├── package.json            # Configurações e dependências
├── tsconfig.json           # Configurações do TypeScript
├── .env                    # Variáveis de ambiente
├── .gitignore              # Arquivos ignorados pelo Git


# Criar pastas
New-Item -ItemType Directory -Path src, src/controllers, src/models, src/middlewares, src/config, src/utils, src/data -Force

# Criar arquivos
New-Item -ItemType File -Path src/controllers/userController.ts, src/models/userModel.ts, src/middlewares/auth.ts, src/config/db.ts, src/routes.ts, server.ts, package.json, tsconfig.json, .env, .gitignore -Force


Passo a passo para criar a API
1. Inicialize o projeto

Crie uma pasta para o projeto e inicialize um projeto Node.js:
mkdir api-rest-typescript
cd api-rest-typescript
npm init -y


Instale as dependências principais:
npm install express mongoose cors dotenv


Instale as dependências de desenvolvimento, incluindo TypeScript e ts-node:
npm install --save-dev typescript @types/node @types/express @types/mongoose @types/cors nodemon ts-node


Configure o package.json com scripts para executar o projeto:
{
  "name": "api-rest-typescript",
  "version": "1.0.0",
  "main": "server.ts",
  "scripts": {
    "build": "tsc",
    "start": "node dist/server.js",
    "dev": "nodemon --exec ts-node server.ts",
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "dependencies": {
    "cors": "^2.8.5",
    "dotenv": "^17.2.0",
    "express": "^5.1.0",
    "mongoose": "^8.16.4",
    "nodemon": "^3.1.10"
  },
  "devDependencies": {
    "@types/cors": "^2.8.19",
    "@types/express": "^5.0.3",
    "@types/mongoose": "^5.11.96",
    "@types/node": "^24.0.14",
    "typescript": "^5.8.3",
    "ts-node": "^10.9.2"
  }
}


O script dev usa ts-node para executar o server.ts diretamente, sem compilar para a pasta dist.
O script build é mantido para compilar para dist em produção.



2. Configure o TypeScript

Crie um arquivo de configuração do TypeScript:
npx tsc --init


Edite o arquivo tsconfig.json com as seguintes configurações:
{
  "compilerOptions": {
    "target": "es2016",
    "module": "commonjs",
    "outDir": "./dist",
    "rootDir": "./",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": ["./**/*.ts"],
  "exclude": ["node_modules", "dist"]
}

---


{
  "compilerOptions": {
    /* Base */
    "target": "ES2020",
    "module": "CommonJS",
    "moduleResolution": "node",
    "lib": ["ES2020"],
    
    /* Caminhos */
    "outDir": "./dist",
    "rootDir": "./src",        // Mova seus arquivos .ts para uma pasta /src
    
    /* Rigor */
    "strict": true,
    "esModuleInterop": true,   // Permite: import express from 'express'
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    
    /* Extras úteis */
    "resolveJsonModule": true, // Permite importar arquivos .json
    "removeComments": true
  },
  "include": ["src/**/*"],     // Compila apenas o que estiver na src
  "exclude": ["node_modules", "dist", "**/*.spec.ts"]
}


O ts-node usa essas configurações, mas ignora o outDir durante o desenvolvimento, já que não gera a pasta dist.



3. Configure as variáveis de ambiente

Crie um arquivo .env na raiz do projeto:
PORT=6000
DATABASE_URL=mongodb://localhost:27017/nome-do-banco


Substitua nome-do-banco pelo nome do seu banco de dados.

Para MongoDB Atlas, use a URL fornecida, como:
DATABASE_URL=mongodb+srv://usuario:senha@cluster0.mongodb.net/nome-do-banco?retryWrites=true&w=majority


Nota: Nunca commite o arquivo .env. Adicione-o ao .gitignore.



Crie um arquivo .gitignore:
node_modules/
dist/
.env



4. Crie o servidor (server.ts)
Crie o arquivo server.ts na raiz do projeto:
import dotenv from 'dotenv';
import express, { Express, Request, Response, NextFunction } from 'express'; //import express, { Express } from "express"

import mongoose from 'mongoose';
import cors from 'cors';
import routes from './routes';

dotenv.config();

console.log('Starting application...');
console.log('DATABASE_URL:', process.env.DATABASE_URL);

const app: Express = express();
const port: string | number = process.env.PORT || 6000;

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Routes
app.use(routes);

// Middleware de erros
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('Error:', err.stack);
  res.status(500).json({ message: err.message || 'Something went wrong!' });
});

// Database
mongoose.connect(process.env.DATABASE_URL as string)
  .then(() => {
    console.log('Database is Connect');
    app.emit('DataBase');
  })
  .catch((error: Error) => {
    console.error('Failed to connect to MongoDB:', error.message);
    console.error('Full error:', error);
  });

// Server
app.on('DataBase', () => {
  console.log('Starting server...');
  app.listen(port, () => {
    console.log(`Server is running in http://localhost:${port}`);
  });
});


Inclui logs para depurar problemas de conexão com o MongoDB.
O servidor só inicia após a conexão com o banco ser estabelecida.

5. Crie o modelo do usuário (src/models/userModel.ts)
Crie a pasta src/models e o arquivo userModel.ts:
import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  createAt: Date;
  updateAt?: Date;
}

const userSchema: Schema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  createAt: { type: Date, default: Date.now },
  updateAt: { type: Date },
});

const User = mongoose.model<IUser>('UserTS', userSchema);

export default User;


Define a interface IUser para tipar os documentos do MongoDB.
Cria um schema com os campos name, email, password, createAt e updateAt.

6. Crie o controlador (src/controllers/userController.ts)
Crie a pasta src/controllers e o arquivo userController.ts:
import { Request, Response } from 'express';
import User, { IUser } from '../models/userModel';

// Listar todos os usuários
export const getUsersAll = async (req: Request, res: Response) => {
  try {
    const users: IUser[] = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// Buscar um usuário por ID
export const getUser = async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// Criar um novo usuário
export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body as { name: string; email: string; password: string };
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }
    const user = await User.create({ name, email, password });
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// Atualizar um usuário
export const updateUser = async (req: Request, res: Response) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// Deletar um usuário
export const deleteUser = async (req: Request, res: Response) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// Deletar todos os usuários
export const deleteUsersAll = async (req: Request, res: Response) => {
  try {
    const result = await User.deleteMany();
    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'No users found to delete' });
    }
    res.status(200).json({ message: 'All users have been deleted.' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};


Usa try/catch para tratamento de erros, conforme preferência.
Inclui validação simples no createUser para garantir campos obrigatórios.
Tipagens do TypeScript garantem segurança.

7. Crie as rotas (routes.ts)
Crie o arquivo routes.ts na raiz do projeto:
import { Router } from 'express';
import * as userController from './src/controllers/userController';

const route: Router = Router();

route.get('/users', userController.getUsersAll);
route.get('/users/:id', userController.getUser);
route.post('/users', userController.createUser);
route.put('/users/:id', userController.updateUser);
route.delete('/users/:id', userController.deleteUser);
route.delete('/users', userController.deleteUsersAll);

export default route;


Define as rotas para gerenciar usuários, conectando-as aos métodos do controlador.

8. Teste a API

Inicie o servidor em modo de desenvolvimento:
npm run dev


O ts-node executa o server.ts diretamente, sem gerar a pasta dist.

Você deve ver no console:
Starting application...
DATABASE_URL: mongodb://localhost:27017/nome-do-banco
Database is Connect
Starting server...
Server is running in http://localhost:6000




Teste as rotas usando Postman ou Insomnia:

GET /users: Lista todos os usuários.
GET /users/:id: Busca um usuário por ID.
POST /users: Cria um usuário (envie { "name": "Nome", "email": "email@example.com", "password": "senha" }).
PUT /users/:id: Atualiza um usuário.
DELETE /users/:id: Deleta um usuário.
DELETE /users: Deleta todos os usuários.

Exemplo de requisição POST:
{
  "name": "João",
  "email": "joao@example.com",
  "password": "123456"
}



9. Depuração de problemas comuns
Se você não vê as mensagens Database is Connect ou Server is running in http://localhost:6000, siga estas etapas:

Verifique a conexão com o MongoDB:
Confirme que o arquivo .env contém a DATABASE_URL correta.

Para MongoDB local, inicie o serviço:
mongod

Teste a conexão:
mongo "mongodb://localhost:27017/nome-do-banco"


Para MongoDB Atlas, verifique:

Credenciais (usuário e senha) na URL.
Configuração de "Network Access" no Atlas para permitir conexões do seu IP ou 0.0.0.0/0.


Verifique os logs no console. Se aparecer `Failed to connect to MongoDB



// Jwt

<!-- npm install jsonwebtoken
npm install --save-dev @types/jsonwebtoken -->

npm install bcrypt jsonwebtoken
npm install --save-dev @types/bcrypt @types/jsonwebtoken
.env: JWT_SECRET=sua-chave-secreta-aqui

// prisma
npm install prisma --save-dev
npm install prisma @prisma/client

npx prisma init               
(if) error $env:PRISMA_ENGINES_CHECKSUM_IGNORE_MISSING=1 | npx prisma init


edit prisma.schema
datasource db {
  provider = "mongodb"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model User {
  id        String   @id @default(auto()) @map("_id") @db.ObjectId
  name      String
  email     String   @unique
  password  String
  createAt  DateTime @default(now())
  updateAt  DateTime? @updatedAt
}

npx prisma generate

