Guia Completo: Prisma com MongoDB e PostgreSQL
🎯 Visão Geral do Prisma
Prisma é um ORM moderno para Node.js e TypeScript que oferece:

Prisma Client: Auto-generated database client

Prisma Migrate: Migration system

Prisma Studio: GUI para visualizar e editar dados

🍃 PRISMA + MONGODB
📦 1. Instalação e Configuração
Passo 1: Inicializar projeto
bash
npm init -y
npm install prisma @prisma/client
npm install -D typescript ts-node @types/node
npx tsc --init
Passo 2: Inicializar Prisma com MongoDB
bash
npx prisma init --datasource-provider mongodb
Passo 3: Configurar .env
env
DATABASE_URL="mongodb+srv://usuario:senha@cluster.mongodb.net/nome_db?retryWrites=true&w=majority"
📝 2. Schema do MongoDB
prisma/schema.prisma
prisma
// schema.prisma para MongoDB
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "mongodb"
  url      = env("DATABASE_URL")
}

// Modelo Usuário
model User {
  id        String   @id @default(auto()) @map("_id") @db.ObjectId
  email     String   @unique
  name      String?
  posts     Post[]
  profile   Profile?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("users")
}

// Modelo Post (com referência ao User)
model Post {
  id        String   @id @default(auto()) @map("_id") @db.ObjectId
  title     String
  content   String?
  published Boolean  @default(false)
  authorId  String   @db.ObjectId
  author    User     @relation(fields: [authorId], references: [id])
  tags      String[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("posts")
}

// Relação 1:1 - Perfil do usuário
model Profile {
  id     String @id @default(auto()) @map("_id") @db.ObjectId
  bio    String?
  userId String @unique @db.ObjectId
  user   User   @relation(fields: [userId], references: [id])

  @@map("profiles")
}

// Modelo com dados embutidos (embedded documents)
model Product {
  id          String   @id @default(auto()) @map("_id") @db.ObjectId
  name        String
  price       Float
  description String?
  category    String
  metadata    Json?
  attributes  Attribute[]

  @@map("products")
}

type Attribute {
  key   String
  value String
}

🔧 3. Operações com MongoDB

Conexão e CRUD

```ts
// lib/prisma.ts
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],
})

export default prisma
```

CRUD Completo

```ts
// services/userService.ts
import prisma from '../lib/prisma'

// CREATE
export const createUser = async (email: string, name?: string) => {
  return await prisma.user.create({ data: { email, name } })
}

// READ
export const getUsers = async () => {
  return await prisma.user.findMany({ include: { posts: true, profile: true } })
}

export const getUserById = async (id: string) => {
  return await prisma.user.findUnique({
    where: { id },
    include: {
      posts: { where: { published: true }, orderBy: { createdAt: 'desc' } }
    }
  })
}

// UPDATE
export const updateUser = async (id: string, data: any) => {
  return await prisma.user.update({ where: { id }, data: { ...data, updatedAt: new Date() } })
}

// DELETE
export const deleteUser = async (id: string) => {
  return await prisma.user.delete({ where: { id } })
}
```

Queries Avançadas MongoDB

```ts
// services/postService.ts
export const advancedQueries = {
  searchPosts: async (query: string) =>
    prisma.post.findMany({
      where: { OR: [ { title: { contains: query, mode: 'insensitive' } }, { content: { contains: query, mode: 'insensitive' } } ] }
    }),

  postsWithTags: async (tags: string[]) =>
    prisma.post.findMany({ where: { tags: { hasSome: tags } } }),

  paginatedPosts: async (page: number, limit = 10) => {
    const skip = (page - 1) * limit
    return prisma.post.findMany({ skip, take: limit, orderBy: { createdAt: 'desc' } })
  },

  postStatistics: async () => {
    const [total, published, drafts] = await Promise.all([
      prisma.post.count(),
      prisma.post.count({ where: { published: true } }),
      prisma.post.count({ where: { published: false } })
    ])
    return { total, published, drafts }
  }
}
```
🗄️ PRISMA + POSTGRESQL
📦 1. Configuração PostgreSQL
Inicializar com PostgreSQL
bash
npx prisma init --datasource-provider postgresql
.env para PostgreSQL
env
DATABASE_URL="postgresql://usuario:senha@localhost:5432/nome_db?schema=public"
📝 2. Schema PostgreSQL
prisma/schema.prisma (PostgreSQL)
prisma
// schema.prisma para PostgreSQL
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// Enums (PostgreSQL suporta nativamente)
enum Role {
  USER
  ADMIN
  MODERATOR
}

// Modelo Usuário com enums e constraints
model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String?
  role      Role     @default(USER)
  posts     Post[]
  profile   Profile?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("users")
  @@index([email, name])
}

// Modelo Post com relações
model Post {
  id        Int      @id @default(autoincrement())
  title     String   @db.VarChar(255)
  content   String?  @db.Text
  published Boolean  @default(false)
  author    User     @relation(fields: [authorId], references: [id], onDelete: Cascade)
  authorId  Int
  tags      String[]
  views     Int      @default(0)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("posts")
  @@index([authorId])
  @@fulltext([title, content]) // PostgreSQL full-text search
}

// Relação 1:1
model Profile {
  id     Int    @id @default(autoincrement())
  bio    String? @db.Text
  userId Int    @unique
  user   User   @relation(fields: [userId], references: [id])

  @@map("profiles")
}

// Tabela de junção para muitos-para-muitos
model Category {
  id        Int      @id @default(autoincrement())
  name      String   @unique
  posts     PostCategory[]
  
  @@map("categories")
}

model PostCategory {
  post       Post     @relation(fields: [postId], references: [id])
  postId     Int
  category   Category @relation(fields: [categoryId], references: [id])
  categoryId Int
  assignedAt DateTime @default(now())

  @@id([postId, categoryId])
  @@map("post_categories")
}
🔄 3. Migrations (PostgreSQL)
Criar e executar migração
bash
# Criar migração
npx prisma migrate dev --name init

# Em produção
npx prisma migrate deploy

# Reverter migração
npx prisma migrate reset
Exemplo de migração gerada:
sql
-- Migration SQL
CREATE TABLE "users" (
    "id" SERIAL PRIMARY KEY,
    "email" TEXT UNIQUE NOT NULL,
    "name" TEXT,
    "role" TEXT DEFAULT 'USER',
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP
);

CREATE INDEX "users_email_name_idx" ON "users"("email", "name");
⚡ 4. Operações PostgreSQL
Transações
typescript
// services/transactionService.ts
export const createUserWithProfile = async (userData: any, profileData: any) => {
  return await prisma.$transaction(async (tx) => {
    const user = await tx.user.create({
      data: userData
    })
    
    const profile = await tx.profile.create({
      data: {
        ...profileData,
        userId: user.id
      }
    })
    
    return { user, profile }
  })
}
Raw SQL (PostgreSQL específico)
typescript
export const rawQueries = {
  // Query raw SQL
  complexReport: async () => {
    return await prisma.$queryRaw`
      SELECT 
        u.id,
        u.name,
        u.email,
        COUNT(p.id) as post_count,
        SUM(p.views) as total_views
      FROM users u
      LEFT JOIN posts p ON u.id = p."authorId"
      WHERE p.published = true
      GROUP BY u.id, u.name, u.email
      HAVING COUNT(p.id) > 0
      ORDER BY total_views DESC
      LIMIT 10
    `
  },

  // Full-text search PostgreSQL
  fullTextSearch: async (query: string) => {
    return await prisma.$queryRaw`
      SELECT *
      FROM posts
      WHERE to_tsvector('portuguese', title || ' ' || content) 
            @@ to_tsquery('portuguese', ${query})
      ORDER BY ts_rank(
        to_tsvector('portuguese', title || ' ' || content),
        to_tsquery('portuguese', ${query})
      ) DESC
    `
  }
}
📊 5. Comparação: MongoDB vs PostgreSQL
Característica	MongoDB	PostgreSQL
ID Type	@db.ObjectId	autoincrement() ou @default(uuid())
Schema	Flexível	Rígido
Relations	Referências	Foreign Keys
Migrations	Não precisa (schema flexível)	Necessárias
JSON Fields	Nativo via Json type	Via Json ou JsonB
Full-text	Índices de texto	Suporte nativo
Transações	Suporte (versões recentes)	ACID completo
🚀 6. Configuração de Produção
Pool de Conexões
typescript
// lib/prisma.ts - Configuração avançada
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' 
    ? ['query', 'error', 'warn']
    : ['error'],
  errorFormat: 'minimal',
  // Configurações de pool para PostgreSQL
  datasources: {
    db: {
      url: process.env.DATABASE_URL
    }
  }
})

// Middleware de logging
prisma.$use(async (params, next) => {
  const before = Date.now()
  const result = await next(params)
  const after = Date.now()
  
  console.log(`Query ${params.model}.${params.action} took ${after - before}ms`)
  return result
})

export default prisma
🧪 7. Testes com Prisma
Setup de testes
typescript
// tests/setup.ts
import { PrismaClient } from '@prisma/client'
import { mockDeep, mockReset, DeepMockProxy } from 'jest-mock-extended'

jest.mock('./lib/prisma', () => ({
  __esModule: true,
  default: mockDeep<PrismaClient>()
}))

beforeEach(() => {
  mockReset(prismaMock)
})

export const prismaMock = prisma as unknown as DeepMockProxy<PrismaClient>
Testes de serviço
typescript
// tests/userService.test.ts
import { createUser } from '../services/userService'
import { prismaMock } from './setup'

describe('User Service', () => {
  it('should create a new user', async () => {
    const userData = { email: 'test@example.com', name: 'Test User' }
    
    prismaMock.user.create.mockResolvedValue({
      id: '1',
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date()
    })

    const user = await createUser(userData.email, userData.name)
    
    expect(user.email).toBe(userData.email)
    expect(prismaMock.user.create).toHaveBeenCalledWith({
      data: userData
    })
  })
})
🔧 8. Prisma Studio e Ferramentas
Prisma Studio (GUI)
bash
npx prisma studio
# Abre em http://localhost:5555
Scripts úteis no package.json
json
{
  "scripts": {
    "prisma:generate": "prisma generate",
    "prisma:migrate": "prisma migrate dev",
    "prisma:deploy": "prisma migrate deploy",
    "prisma:studio": "prisma studio",
    "prisma:seed": "ts-node prisma/seed.ts",
    "prisma:reset": "prisma migrate reset"
  }
}
Seed para banco de dados
typescript
// prisma/seed.ts
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  // MongoDB seed
  await prisma.user.createMany({
    data: [
      { email: 'alice@example.com', name: 'Alice' },
      { email: 'bob@example.com', name: 'Bob' }
    ]
  })
  
  console.log('Seed completed!')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
⚠️ 9. Armadilhas Comuns e Soluções
MongoDB:
N+1 queries: Usar include com cuidado

Referências quebradas: Validar com middleware

Índices: Sempre criar índices para campos de busca

PostgreSQL:
Foreign keys: Manter constraints ativas

Migrations: Sempre testar em staging antes de produção

Performance: Usar EXPLAIN ANALYZE para queries complexas

Ambos:
typescript
// Boa prática: Sempre fechar conexões
process.on('SIGTERM', () => {
  prisma.$disconnect()
})

// Health check
export const checkDatabase = async () => {
  try {
    await prisma.$queryRaw`SELECT 1`
    return { status: 'healthy' }
  } catch (error) {
    return { status: 'unhealthy', error }
  }
}
📈 10. Performance Tips
Para MongoDB:
typescript
// Use projection para retornar apenas campos necessários
const users = await prisma.user.findMany({
  select: { id: true, email: true }
})

// Use paginação para grandes conjuntos de dados
const paginated = await prisma.user.findMany({
  skip: 0,
  take: 100,
  orderBy: { createdAt: 'desc' }
})
Para PostgreSQL:
typescript
// Use transactions para operações em lote
await prisma.$transaction([
  prisma.user.create({ data: user1 }),
  prisma.user.create({ data: user2 })
])

// Use índices compostos
// @@index([email, createdAt])
🎯 Conclusão
Quando usar MongoDB:
✅ Dados semi-estruturados ou variáveis

✅ Prototipagem rápida

✅ Escalabilidade horizontal necessária

✅ JSON documents como formato principal

Quando usar PostgreSQL:
✅ Dados estruturados com relações complexas

✅ Transações ACID críticas

✅ Migrações de schema controladas

✅ SQL avançado e reporting




Explicação das principais diferenças:




ItemMongoDB (seu schema original)PostgreSQL (versão acima)ProvidermongodbpostgresqlIDString @id @default(auto()) @db.ObjectIdInt @id @default(autoincrement())Nome da tabelaAutomático (geralmente minúsculo)Recomendado usar @@map("clientes")Tipos de dadosMesmos (String, Int)Mesmos, mas Postgres é relacional (mais rígido)Campos automáticosNão tem por padrãocreatedAt e updatedAt são comuns