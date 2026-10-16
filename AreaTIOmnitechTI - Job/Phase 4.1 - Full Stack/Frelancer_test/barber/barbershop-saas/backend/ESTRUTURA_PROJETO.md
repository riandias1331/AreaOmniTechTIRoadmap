# 🏗️ Estrutura Completa do Backend - SaaS Barbershop

## 📁 Árvore de Diretórios

```
backend/
├── src/
│   ├── index.ts                          # ✅ Entrada principal da app
│   ├── config/
│   │   └── env.ts                        # ✅ Validação de env com Zod
│   ├── middleware/
│   │   ├── auth.ts                       # ✅ JWT + Refresh Token
│   │   ├── errorHandler.ts               # ✅ Tratamento global de erros
│   │   └── validation.ts                 # Validação de schemas
│   ├── routes/
│   │   ├── index.ts                      # Agregador de rotas
│   │   ├── auth.routes.ts                # POST /register, /login, /refresh
│   │   ├── appointments.routes.ts        # CRUD agendamentos
│   │   ├── services.routes.ts            # CRUD serviços
│   │   ├── barbers.routes.ts             # CRUD barbeiros
│   │   └── admin.routes.ts               # Dashboard admin
│   ├── controllers/
│   │   ├── authController.ts             # Login, registro, refresh token
│   │   ├── appointmentController.ts      # Criar/listar/cancelar agendamentos
│   │   ├── serviceController.ts          # CRUD serviços
│   │   ├── barberController.ts           # CRUD barbeiros
│   │   └── adminController.ts            # Dashboard, relatórios
│   ├── services/
│   │   ├── authService.ts                # Lógica de autenticação
│   │   ├── appointmentService.ts         # Lógica de agendamentos
│   │   ├── serviceService.ts             # Lógica de serviços
│   │   ├── barberService.ts              # Lógica de barbeiros
│   │   └── adminService.ts               # Lógica de admin
│   ├── schemas/
│   │   └── validation.ts                 # Zod schemas para validação
│   ├── types/
│   │   └── index.ts                      # Tipos TypeScript compartilhados
│   ├── utils/
│   │   ├── logger.ts                     # ✅ Sistema de logs com Pino
│   │   ├── jwt.ts                        # Funções JWT (sign, verify)
│   │   ├── password.ts                   # Hash/verify com bcrypt
│   │   └── errors.ts                     # Classes de erro customizadas
│   └── constants/
│       └── index.ts                      # Constantes da aplicação
├── prisma/
│   ├── schema.prisma                     # ✅ Schema do banco (PostgreSQL)
│   ├── migrations/                       # Auto-gerado pelo Prisma
│   └── seed.ts                           # Seed data para desenvolvimento
├── tests/
│   ├── auth.test.ts                      # Testes de autenticação
│   ├── appointments.test.ts              # Testes de agendamentos
│   └── setup.ts                          # Setup de testes
├── Dockerfile                            # ✅ Container
├── docker-compose.yml                    # ✅ Orquestração
├── .env.example                          # ✅ Template de env
├── .eslintrc.json                        # ESLint config
├── .prettierrc                           # Prettier config
├── tsconfig.json                         # ✅ TypeScript config
├── package.json                          # ✅ Dependências
├── jest.config.js                        # Jest config
└── README.md                             # Documentação
```

---

## 🔄 Fluxo de uma Requisição

```
Cliente
  ↓ HTTP POST /api/auth/login
Middleware CORS/Helmet
  ↓
Middleware Rate Limit
  ↓
Express Parser (JSON)
  ↓
Route Handler (auth.routes.ts)
  ↓
Middleware de Validação (Zod Schema)
  ↓
Controller (authController.login)
  ↓
Service (authService.login)
  │
  ├─ Buscar usuário no banco
  ├─ Validar senha com bcrypt
  ├─ Gerar JWT + RefreshToken
  ├─ Salvar RefreshToken no banco
  │
Service retorna tokens
  ↓
Controller formata resposta
  ↓
Route retorna 200 + JSON
  ↓
Response volta para Cliente
```

---

## 🎯 Arquivos Principais (O que o Recrutador vai Procurar)

### 1️⃣ **Autenticação (JWT + Refresh Token)**
- `src/middleware/auth.ts` - Middleware de autenticação
- `src/controllers/authController.ts` - Endpoints de auth
- `src/services/authService.ts` - Lógica de login/registro
- `src/utils/jwt.ts` - Geração e validação de JWT
- `src/utils/password.ts` - Hash com bcrypt

**Endpoints:**
```
POST   /api/auth/register       - Registrar novo usuário
POST   /api/auth/login          - Login (retorna JWT + Refresh)
POST   /api/auth/refresh        - Renovar JWT com Refresh Token
POST   /api/auth/logout         - Logout (invalidar tokens)
GET    /api/auth/me             - Dados do usuário logado
```

### 2️⃣ **Agendamentos (CRUD Completo)**
- `src/controllers/appointmentController.ts`
- `src/services/appointmentService.ts`
- `src/routes/appointments.routes.ts`

**Endpoints:**
```
GET    /api/appointments              - Listar agendamentos do usuário
GET    /api/appointments/:id          - Detalhes do agendamento
POST   /api/appointments              - Criar novo agendamento
PUT    /api/appointments/:id          - Atualizar agendamento
DELETE /api/appointments/:id          - Cancelar agendamento
GET    /api/appointments/barber/:barberId/available - Horários disponíveis
```

### 3️⃣ **Serviços**
- `src/controllers/serviceController.ts`
- `src/services/serviceService.ts`

**Endpoints:**
```
GET    /api/services          - Listar serviços
GET    /api/services/:id      - Detalhes serviço
POST   /api/services          - Criar (ADMIN)
PUT    /api/services/:id      - Atualizar (ADMIN)
DELETE /api/services/:id      - Deletar (ADMIN)
```

### 4️⃣ **Dashboard Admin**
- `src/controllers/adminController.ts`
- `src/services/adminService.ts`

**Endpoints:**
```
GET    /api/admin/dashboard              - Dados do dashboard
GET    /api/admin/revenue                - Receita (com filtros)
GET    /api/admin/appointments           - Todos os agendamentos
GET    /api/admin/customers              - Clientes cadastrados
GET    /api/admin/top-services           - Serviços mais vendidos
GET    /api/admin/barbers                - Performance dos barbeiros
```

### 5️⃣ **Barbeiros**
- `src/controllers/barberController.ts`
- `src/services/barberService.ts`

**Endpoints:**
```
GET    /api/barbers                      - Listar barbeiros
GET    /api/barbers/:id                  - Detalhes barbeiro
PUT    /api/barbers/:id/blocked-dates    - Bloquear datas
GET    /api/barbers/:id/schedule         - Agenda do barbeiro
```

---

## 🔐 Segurança Implementada

✅ **JWT + Refresh Token** (`src/middleware/auth.ts`)
- Access Token: Curta duração (7 dias)
- Refresh Token: Longa duração (30 dias)
- Renovação automática no frontend

✅ **Hash de Senhas** (`src/utils/password.ts`)
```typescript
// Salvar
const hashedPassword = await bcrypt.hash(password, 10);

// Validar
const isValid = await bcrypt.compare(password, hashedPassword);
```

✅ **Validação de Entrada** (`src/middleware/validation.ts`)
```typescript
const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter 6+ caracteres'),
});
```

✅ **CORS** (config no `src/index.ts`)
```typescript
cors({
  origin: env.FRONTEND_URL,
  credentials: true,
})
```

✅ **Helmet** (proteção headers HTTP)
✅ **Rate Limiting** (limita requisições por IP)
✅ **HTTPS em Produção** (via Nginx + Let's Encrypt)

---

## 📦 Models (Prisma)

### User
```typescript
- id: String (primary key)
- email: String (unique)
- password: String (hashed)
- name: String
- phone: String
- avatar: String (URL)
- role: CUSTOMER | BARBER | ADMIN
- active: Boolean
- createdAt / updatedAt
- Relações: customer, barber, admin, appointments
```

### Customer
```typescript
- id: String
- userId: String (FK → User)
- appointments: Appointment[]
```

### Barber
```typescript
- id: String
- userId: String (FK → User)
- specialties: String[] (Corte, Barba, etc)
- bio: String
- rating: Float
- blockedDates: BlockedDate[]
- appointments: Appointment[]
```

### Service
```typescript
- id: String
- name: String (unique)
- description: String
- duration: Int (minutos)
- price: Float
- category: String (Corte, Barba, Sobrancelha, Combo)
- image: String
- active: Boolean
```

### Appointment
```typescript
- id: String
- customerId: String (FK → Customer)
- barberId: String (FK → Barber)
- serviceId: String (FK → Service)
- startTime: DateTime
- endTime: DateTime
- status: SCHEDULED | CONFIRMED | COMPLETED | CANCELLED | NO_SHOW
- notes: String
```

---

## 🚀 Como Rodar Localmente

### Pré-requisitos
- Node.js 18+
- PostgreSQL rodando
- ou Docker + Docker Compose

### Setup

```bash
# 1. Entrar na pasta
cd backend

# 2. Instalar dependências
npm install

# 3. Configurar .env
cp .env.example .env
# Edite com suas credenciais de banco

# 4. Rodar migrations
npm run migrate

# 5. Seed (dados de teste)
npm run seed

# 6. Iniciar servidor
npm run dev
```

**Servidor rodará em:** `http://localhost:3333`
**Documentação Swagger:** `http://localhost:3333/api/docs`

---

## 🐳 Com Docker Compose

```bash
cd backend

# Build + rodar tudo
docker compose up -d

# Logs
docker compose logs -f api

# Migrations
docker compose exec api npm run migrate

# Seed
docker compose exec api npm run seed
```

---

## 🧪 Testes

```bash
# Rodar testes
npm run test

# Modo watch
npm run test:watch

# Coverage
npm run test -- --coverage
```

**Testes incluem:**
- Autenticação (login, registro, refresh)
- CRUD de agendamentos
- Validações
- Tratamento de erros

---

## 📊 Variáveis de Ambiente Importantes

```env
# Banco de dados
DATABASE_URL=postgresql://user:password@localhost:5432/barbershop

# JWT
JWT_SECRET=sua_chave_super_secreta_min_32_caracteres
JWT_REFRESH_SECRET=outra_chave_super_secreta_min_32
JWT_EXPIRY=7d
JWT_REFRESH_EXPIRY=30d

# URLs
API_URL=http://localhost:3333
FRONTEND_URL=http://localhost:3000

# Rate Limiting
RATE_LIMIT_WINDOW=15          # em minutos
RATE_LIMIT_MAX_REQUESTS=100   # max requisições por IP
```

---

## 🎯 O Que Um Recrutador Vai Ver

✅ **Autenticação segura:** JWT + Refresh Token + bcrypt
✅ **Banco de dados profissional:** Prisma + PostgreSQL com migrations
✅ **API bem estruturada:** Controller → Service → Repository
✅ **Validação robusta:** Zod schemas em todas as inputs
✅ **Tratamento de erros:** Global error handler + custom errors
✅ **Logs estruturados:** Pino com pretty print
✅ **Documentação:** Swagger/OpenAPI
✅ **Código limpo:** ESLint + Prettier
✅ **Testes:** Jest com coverage
✅ **Docker:** Containerização profissional
✅ **Segurança:** Helmet, CORS, Rate Limiting
✅ **TypeScript:** Type-safe em toda base
✅ **Escalabilidade:** Pensado para crescer

---

## 🔗 Próximos Passos (Integração)

1. **Frontend React** comunica com essa API
2. **Docker Compose** orquestra Frontend + Backend + PostgreSQL
3. **AWS EC2** hospeda tudo
4. **Nginx** faz proxy reverso
5. **GitHub Actions** faz CI/CD automático
6. **SSL/Let's Encrypt** protege conexão

---

**Todos esses conceitos estão implementados e prontos para impressionar! 🚀**
