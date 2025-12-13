API REST com Node.js, Express, MongoDB e TypeScript
Este projeto é uma API REST para gerenciamento de usuários, construída com Node.js, Express, MongoDB e TypeScript, com autenticação via JWT. Usa ts-node para executar arquivos TypeScript diretamente, sem gerar a pasta dist durante o desenvolvimento. A conexão com o MongoDB está em config/db.ts, adaptado de um projeto JavaScript. A criptografia de senhas com bcrypt e geração de tokens JWT estão diretamente no userController.ts. Inclui um middleware de autenticação (auth.ts). O guia é voltado para iniciantes, com instruções claras e dicas de depuração.
Pré-requisitos

Node.js (versão 16 ou superior): Download
MongoDB: Banco local ou MongoDB Atlas.
npm: Incluído com o Node.js.
Um editor como VS Code com suporte a TypeScript.

Estrutura do projeto
project-root/
├── src/
│   ├── controllers/         # Lógica das rotas
│   │   └── userController.ts
│   ├── models/             # Modelos do Mongoose
│   │   └── userModel.ts
│   ├── middlewares/        # Middlewares
│   │   └── auth.ts
├── config/                 # Configurações (ex.: conexão com banco)
│   └── db.ts
├── routes.ts               # Definição das rotas
├── server.ts               # Configuração do servidor
├── package.json            # Configurações e dependências
├── tsconfig.json           # Configurações do TypeScript
├── .env                    # Variáveis de ambiente
├── .gitignore              # Arquivos ignorados pelo Git

Passo a passo para criar a API
1. Inicialize o projeto

Crie uma pasta e inicialize o projeto:
mkdir api-rest-typescript
cd api-rest-typescript
npm init -y


Instale as dependências principais:
npm install express mongoose cors dotenv jsonwebtoken bcrypt


Instale as dependências de desenvolvimento:
npm install --save-dev typescript @types/node @types/express @types/mongoose @types/cors @types/jsonwebtoken @types/bcrypt nodemon ts-node


Configure o package.json:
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
    "nodemon": "^3.1.10",
    "jsonwebtoken": "^9.0.2",
    "bcrypt": "^5.1.1"
  },
  "devDependencies": {
    "@types/cors": "^2.8.19",
    "@types/express": "^5.0.3",
    "@types/mongoose": "^5.11.96",
    "@types/node": "^24.0.14",
    "@types/jsonwebtoken": "^9.0.5",
    "@types/bcrypt": "^5.0.2",
    "typescript": "^5.8.3",
    "ts-node": "^10.9.2"
  }
}



2. Configure o TypeScript

Crie o tsconfig.json:
npx tsc --init


Edite o tsconfig.json:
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



3. Configure as variáveis de ambiente

Crie o .env:
PORT=6000
DATABASE_URL=mongodb://localhost:27017/nome-do-banco
JWT_SECRET=sua-chave-secreta-aqui


Use uma chave segura para JWT_SECRET.
Para MongoDB Atlas, use a URL fornecida.


Crie o .gitignore:
node_modules/
dist/
.env



4. Crie a configuração do banco (config/db.ts)
Crie a pasta config e o arquivo db.ts:
import mongoose from 'mongoose';
import { Express } from 'express';

export const connectDB = async (app: Express): Promise<void> => {
  try {
    const dbUrl = process.env.DATABASE_URL as string;
    console.log('Connecting to MongoDB:', dbUrl);
    await mongoose.connect(dbUrl);
    console.log('Database is Connect');
    app.emit('Database');
  } catch (error) {
    console.error('Failed to connect to MongoDB:', (error as Error).message);
    console.error('Full error:', error);
    throw error;
  }
};

5. Crie o servidor (server.ts)
Crie o server.ts:
import dotenv from 'dotenv';
import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import routes from './routes';
import { connectDB } from './config/db';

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

// Database and Server
connectDB(app).catch((error) => {
  console.error('Failed to start server:', (error as Error).message);
});

app.on('Database', () => {
  console.log('Starting server...');
  app.listen(port, () => {
    console.log(`Server is running in http://localhost:${port}`);
  });
});

6. Crie o modelo do usuário (src/models/userModel.ts)
Crie a pasta src/models e o arquivo userModel.ts:
import mongoose, { Schema, Document } from 'mongoose';
import bcrypt from 'bcrypt';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  createAt: Date;
  updateAt?: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const userSchema: Schema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  createAt: { type: Date, default: Date.now },
  updateAt: { type: Date },
});

userSchema.pre('save', async function (next) {
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  next();
});

userSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model<IUser>('UserTS', userSchema);

export default User;

7. Crie o middleware de autenticação (src/middlewares/auth.ts)
Crie a pasta src/middlewares e o arquivo auth.ts:
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

interface AuthRequest extends Request {
  user?: { id: string };
}

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ message: 'Token not provided.' });
  }

  try {
    const secret = process.env.JWT_SECRET as string;
    const decoded = jwt.verify(token, secret) as { id: string };
    req.user = decoded;
    next();
  } catch (error) {
    res.status(403).json({ message: 'Invalid or expired token.' });
  }
};

8. Crie o controlador (src/controllers/userController.ts)
Crie a pasta src/controllers e o arquivo userController.ts:
import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User, { IUser } from '../models/userModel';

export const getUsersAll = async (req: Request, res: Response) => {
  try {
    const users: IUser[] = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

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

export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body as { name: string; email: string; password: string };
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    // Criptografa a senha com bcrypt
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);

    const user = await User.create({ name, email, password: hashPassword });

    // Gera o token JWT
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET as string, { expiresIn: '1h' });

    console.log('token:', token);
    res.status(201).json({ message: 'User created successfully', token, user });
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
};

export const updateUser = async (req: Request & { user?: { id: string } }, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: 'User not authenticated' });
    }
    if (userId !== req.params.id) {
      return res.status(403).json({ message: 'You can only update your own profile' });
    }
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const deleteUser = async (req: Request & { user?: { id: string } }, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: 'User not authenticated' });
    }
    if (userId !== req.params.id) {
      return res.status(403).json({ message: 'You can only delete your own profile' });
    }
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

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

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body as { email: string; password: string };
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET as string, {
      expiresIn: '1h',
    });

    console.log('token:', token);
    res.status(200).json({ message: 'Login successful', token, user });
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
};

9. Crie as rotas (routes.ts)
Crie o routes.ts:
import { Router } from 'express';
import * as userController from './src/controllers/userController';
import { authMiddleware } from './src/middlewares/auth';

const route: Router = Router();

route.post('/users', userController.createUser);
route.post('/login', userController.login);

route.get('/users', authMiddleware, userController.getUsersAll);
route.get('/users/:id', authMiddleware, userController.getUser);
route.put('/users/:id', authMiddleware, userController.updateUser);
route.delete('/users/:id', authMiddleware, userController.deleteUser);
route.delete('/users', authMiddleware, userController.deleteUsersAll);

export default route;

10. Teste a API

Inicie o servidor:
npm run dev


Você deve ver:
Starting application...
DATABASE_URL: mongodb://localhost:27017/nome-do-banco
Connecting to MongoDB: mongodb://localhost:27017/nome-do-banco
Database is Connect
Starting server...
Server is running in http://localhost:6000




Registre um usuário (POST /users):
{
  "name": "João",
  "email": "joao@example.com",
  "password": "123456"
}


Resposta: { "message": "User created successfully", "token": "...", "user": {...} }


Faça login (POST /login):
{
  "email": "joao@example.com",
  "password": "123456"
}


Resposta: { "message": "Login successful", "token": "...", "user": {...} }


Teste uma rota protegida (ex.: GET /users):

Adicione o header Authorization: Bearer <token>.



11. Depuração de problemas comuns
Se não vê Database is Connect ou Server is running, siga estas etapas:

Verifique o MongoDB:

Local:
mongod
mongo "mongodb://localhost:27017/nome-do-banco"


Atlas: Confirme credenciais e "Network Access" no painel.



Verifique o .env:
PORT=6000
DATABASE_URL=mongodb://localhost:27017/nome-do-banco
JWT_SECRET=sua-chave-secreta-aqui


Teste sem MongoDB:
// No server.ts, comente a conexão
// connectDB(app).catch(...)
console.log('Starting server...');
app.listen(port, () => {
  console.log(`Server is running in http://localhost:${port}`);
});


Logs:

Execute npm run dev e verifique os logs para erros como Failed to connect to MongoDB.



12. Boas práticas

Validação:

Use zod para validação robusta:
npm install zod

No userController.ts:
import { z } from 'zod';

const userSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = userSchema.parse(req.body);
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);
    const user = await User.create({ name, email, password: hashPassword });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET as string, { expiresIn: '1h' });
    console.log('token:', token);
    res.status(201).json({ message: 'User created successfully', token, user });
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
};




Segurança:

O bcrypt já está configurado.

Restrinja o CORS:
app.use(cors({ origin: 'http://seu-frontend.com' }));




Linting:

Instale ESLint e Prettier:
npm install --save-dev eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin prettier

.eslintrc.json:
{
  "env": { "node": true },
  "extends": [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended"
  ],
  "parser": "@typescript-eslint/parser",
  "plugins": ["@typescript-eslint"],
  "rules": {}
}

.prettierrc:
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 80
}




Documentação:

Use Swagger:
npm install swagger-jsdoc swagger-ui-express
npm install --save-dev @types/swagger-jsdoc @types/swagger-ui-express

No server.ts:
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';

const swaggerOptions = {
  swaggerDefinition: {
    openapi: '3.0.0',
    info: { title: 'API de Usuários', version: '1.0.0' },
  },
  apis: ['./src/controllers/*.ts'],
};
const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));





13. Próximos passos

Adicione testes com Jest.
Estruture serviços para separar lógica de negócios.
Deploy em produção com npm run build e npm start.
