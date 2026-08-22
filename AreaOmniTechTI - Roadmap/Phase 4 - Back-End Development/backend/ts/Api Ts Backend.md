# API REST com Node.js, Express, MongoDB e TypeScript

Uma API completa para gerenciamento de usuários com **autenticação JWT**, construída com Node.js, Express, MongoDB (Mongoose), TypeScript e melhores práticas.

Utiliza **ts-node** + **nodemon** para desenvolvimento rápido (sem precisar compilar para a pasta `dist` durante o dev).

---

## ✅ Pré-requisitos

- Node.js (versão 18 ou superior recomendada)
- MongoDB (local ou MongoDB Atlas)
- VS Code (recomendado) com extensão **TypeScript** e **ESLint**

---

## 📁 Estrutura do Projeto

```
api-rest-typescript/
├── src/
│   ├── controllers/
│   │   └── userController.ts
│   ├── models/
│   │   └── userModel.ts
│   ├── middlewares/
│   │   └── auth.ts
│   ├── config/
│   │   └── db.ts
│   ├── utils/
│   └── data/
├── routes.ts
├── server.ts
├── .env
├── .gitignore
├── package.json
├── tsconfig.json
└── Dockerfile
```

---

## 🚀 Passo a Passo

### 1. Inicializar o Projeto

```bash
mkdir api-rest-typescript
cd api-rest-typescript
npm init -y
npx tsc --init
```

### 2. Criar Pastas e Arquivos

```bash
# Criar pastas
mkdir -p src/controllers src/models src/middlewares src/config src/utils src/data src/routes 

# Criar arquivos
touch src/controllers/userController.ts src/models/userModel.ts src/middlewares/auth.ts src/config/db.ts src/routes/routes.ts src/routes/authRoutes.ts src/server.ts package.json tsconfig.json .env .gitignore Dockerfile
```

### 3. Instalar Dependências

```bash
# Dependências principais
npm install express mongoose cors dotenv bcrypt jsonwebtoken pg ejs joi 

# Dependências de desenvolvimento
npm install --save-dev typescript @types/node @types/express @types/mongoose @types/pg @types/cors @types/bcrypt @types/jsonwebtoken @types/ejs  @types/joi nodemon ts-node @types/nodemon
```

### 4. Configurar package.json

Atualize o `package.json` com os scripts e dependências:

```json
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
    "bcrypt": "^5.1.0",
    "cors": "^2.8.5",
    "dotenv": "^17.2.0",
    "express": "^5.1.0",
    "jsonwebtoken": "^9.0.0",
    "mongoose": "^8.16.4"
  },
  "devDependencies": {
    "@types/bcrypt": "^5.0.0",
    "@types/cors": "^2.8.19",
    "@types/express": "^5.0.3",
    "@types/jsonwebtoken": "^9.0.0",
    "@types/mongoose": "^5.11.96",
    "@types/node": "^24.0.14",
    "nodemon": "^3.1.10",
    "ts-node": "^10.9.2",
    "typescript": "^5.8.3"
  }
}
```

### 5. Configurar TypeScript (tsconfig.json)

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "CommonJS",
    "moduleResolution": "node",
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "removeComments": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

> **Nota:** O ts-node usa essas configurações, mas ignora o `outDir` durante o desenvolvimento, já que não gera a pasta `dist`.

### 6. Variáveis de Ambiente (.env)

```env
PORT=6000
DATABASE_URL=mongodb://localhost:27017/api-typescript
JWT_SECRET=sua-chave-secreta-muito-forte-aqui
```

### 7. Arquivo .gitignore

```
node_modules/
dist/
.env
*.log
```

### 8. Configuração do Banco (src/config/db.ts)

```typescript
import mongoose from 'mongoose';
import { Express } from 'express';

export const connectDB = async (app: Express): Promise<void> => {
  try {
    const dbUrl = process.env.DATABASE_URL as string;
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(dbUrl);
    console.log('✅ Database connected successfully');
    app.emit('DatabaseConnected');
  } catch (error) {
    console.error('❌ Failed to connect to MongoDB:', (error as Error).message);
    throw error;
  }
};
```

### 9. Servidor Principal (server.ts)

```typescript
import dotenv from 'dotenv';
import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import routes from './routes';
import { connectDB } from './src/config/db';

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 6000;

console.log('🚀 Starting application...');

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Rotas
app.use(routes);

// Middleware de erro global
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('❌ Error:', err.stack);
  res.status(500).json({ message: err.message || 'Internal server error' });
});

// Conectar ao banco e iniciar servidor
connectDB(app).then(() => {
  app.on('DatabaseConnected', () => {
    app.listen(port, () => {
      console.log(`✅ Server running at http://localhost:${port}`);
    });
  });
}).catch((error) => {
  console.error('❌ Failed to start server:', error);
});
```

### 10. Modelo do Usuário (src/models/userModel.ts)

```typescript
import mongoose, { Schema, Document } from 'mongoose';
import bcrypt from 'bcrypt';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  createdAt: Date;
  updatedAt?: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const userSchema: Schema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date },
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

const User = mongoose.model<IUser>('User', userSchema);
export default User;
```

### 11. Middleware de Autenticação (src/middlewares/auth.ts)

```typescript
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

interface AuthRequest extends Request {
  user?: { id: string };
}

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { id: string };
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};
```

### 12. Controlador (src/controllers/userController.ts)

```typescript
import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import User, { IUser } from '../models/userModel';

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required' });
    }

    const user = await User.create({ name, email, password });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET as string, { expiresIn: '1d' });

    res.status(201).json({ message: 'User created successfully', token, user: { id: user._id, name, email } });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET as string, { expiresIn: '1d' });

    res.json({ message: 'Login successful', token, user: { id: user._id, name: user.name, email } });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getUsers = async (req: Request, res: Response) => {
  const users = await User.find().select('-password');
  res.json(users);
};

export const getUser = async (req: Request, res: Response) => {
  const user = await User.findById(req.params.id).select('-password');
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
};

// Rotas protegidas (update e delete) seguem o mesmo padrão de verificação de ownership
```

### 13. Rotas (routes.ts)

```typescript
import { Router } from 'express';
import * as userController from './src/controllers/userController';
import { authMiddleware } from './src/middlewares/auth';

const router = Router();

router.post('/users', userController.register);
router.post('/login', userController.login);

router.get('/users', authMiddleware, userController.getUsers);
router.get('/users/:id', authMiddleware, userController.getUser);

export default router;
```

---

## 🧪 Como Executar

```bash
npm run dev
```

Acesse: http://localhost:6000

---

## 🐳 Dockerização

Para containerizar a aplicação, crie um `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npm run build

EXPOSE 6000

CMD ["npm", "start"]
```

E um `docker-compose.yml` para incluir MongoDB:

```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "6000:6000"
    environment:
      - DATABASE_URL=mongodb://mongo:27017/api-typescript
      - JWT_SECRET=sua-chave-secreta-muito-forte-aqui
    depends_on:
      - mongo
  mongo:
    image: mongo:5.0
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

volumes:
  mongo_data:
```

Para executar:

```bash
docker-compose up --build
```

---

## 📋 Próximos Passos Recomendados

- Implementar validação com Zod
- Adicionar tratamento de erros centralizado
- Criar camada de serviços (services/)
- Implementar testes com Jest + Supertest
- Documentação com Swagger
- Deploy (Render, Railway ou Vercel)