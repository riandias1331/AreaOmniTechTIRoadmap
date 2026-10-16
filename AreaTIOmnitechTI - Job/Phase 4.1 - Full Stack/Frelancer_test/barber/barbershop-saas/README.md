# 💈 SaaS de Gestão para Barbearias

Um sistema completo **MERN Stack** para gerenciar barbearias com autenticação segura, agendamentos, dashboard admin e deploy em produção.

[![CI/CD Pipeline](https://github.com/seu-usuario/barbershop-saas/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/seu-usuario/barbershop-saas/actions)
[![Node.js](https://img.shields.io/badge/Node.js-20-green?style=flat-square&logo=node.js)](https://nodejs.org)
[![React](https://img.shields.io/badge/React-18-blue?style=flat-square&logo=react)](https://react.dev)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-blue?style=flat-square&logo=postgresql)](https://www.postgresql.org)
[![Docker](https://img.shields.io/badge/Docker-enabled-blue?style=flat-square&logo=docker)](https://www.docker.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

---

## 🎯 Sobre o Projeto

Sistema SaaS completo para gerenciar barbearias, desenvolvido com tecnologias modernas e boas práticas da indústria. O projeto demonstra:

✅ **Autenticação segura** com JWT + Refresh Token
✅ **Banco de dados robusto** com PostgreSQL e Prisma
✅ **API RESTful** bem estruturada com Express
✅ **Frontend responsivo** com React + TypeScript
✅ **Docker & Docker Compose** para desenvolvimento e produção
✅ **CI/CD automático** com GitHub Actions
✅ **Deploy em AWS EC2** com Nginx e SSL
✅ **Documentação Swagger/OpenAPI**
✅ **Testes unitários** com Jest e Vitest
✅ **Código limpo** com ESLint + Prettier

---

## 📊 Stack Tecnológico

### Backend
- **Node.js 20** com TypeScript
- **Express.js** - Framework web
- **PostgreSQL 16** - Banco de dados
- **Prisma ORM** - Gerenciamento de dados
- **JWT + Refresh Token** - Autenticação
- **Zod** - Validação de schemas
- **Pino** - Logging estruturado
- **Jest** - Testes
- **Swagger/OpenAPI** - Documentação

### Frontend
- **React 18** com TypeScript
- **Vite** - Build tool
- **React Router** - Roteamento
- **Zustand** - State management
- **React Hook Form** - Gerenciamento de formulários
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **Vitest** - Testes
- **Framer Motion** - Animações

### Infraestrutura
- **Docker & Docker Compose** - Containerização
- **Nginx** - Proxy reverso
- **AWS EC2** - Hospedagem
- **GitHub Actions** - CI/CD
- **PostgreSQL & Redis** - Data stores

---

## 🚀 Quick Start

### Pré-requisitos
- Docker & Docker Compose
- Node.js 20+ (opcional para dev local)
- PostgreSQL 16 (opcional se usar Docker)

### Com Docker Compose (Recomendado)

```bash
# 1. Clonar repositório
git clone https://github.com/seu-usuario/barbershop-saas.git
cd barbershop-saas

# 2. Configurar variáveis de ambiente
cp backend/.env.example backend/.env
# Edite backend/.env com suas configurações

# 3. Subir containers
docker compose up -d

# 4. Migrations automáticas (rodam no startup)
# docker compose logs -f backend | grep "Migrations"

# 5. Acessar aplicação
# Frontend: http://localhost:3000
# Backend API: http://localhost:3333
# Documentação: http://localhost:3333/api/docs
# Nginx Proxy: http://localhost (recomendado)
```

### Localmente (Sem Docker)

**Backend:**
```bash
cd backend
cp .env.example .env
# Edite .env com seu banco PostgreSQL

npm install
npm run prisma:generate
npm run migrate
npm run seed
npm run dev
# API rodará em http://localhost:3333
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
# Frontend rodará em http://localhost:3000
```

---

## 📁 Estrutura do Projeto

```
barbershop-saas/
├── backend/                    # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── config/            # Configurações (env, database)
│   │   ├── controllers/       # Controladores (endpoints)
│   │   ├── services/          # Lógica de negócio
│   │   ├── middleware/        # JWT, erro, validação
│   │   ├── routes/            # Definição de rotas
│   │   ├── schemas/           # Validação com Zod
│   │   ├── types/             # Tipos TypeScript
│   │   ├── utils/             # Utilidades
│   │   └── index.ts           # Entrada principal
│   ├── prisma/
│   │   ├── schema.prisma      # Schema do banco
│   │   └── migrations/        # Auto-gerado
│   ├── tests/                 # Testes
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/                   # React + TypeScript + Vite
│   ├── src/
│   │   ├── components/        # Componentes React
│   │   ├── pages/             # Páginas
│   │   ├── hooks/             # Custom hooks
│   │   ├── stores/            # Zustand stores (state)
│   │   ├── services/          # API calls
│   │   ├── types/             # Tipos TypeScript
│   │   ├── utils/             # Utilidades
│   │   └── App.tsx            # Componente principal
│   ├── public/                # Assets estáticos
│   ├── Dockerfile
│   ├── package.json
│   ├── vite.config.ts
│   └── tsconfig.json
│
├── docker/                     # Configurações Docker
│   ├── nginx.conf             # Configuração Nginx
│   └── ssl/                   # Certificados SSL (produção)
│
├── .github/
│   └── workflows/
│       └── ci-cd.yml          # Pipeline GitHub Actions
│
├── docker-compose.yml         # Orquestração (dev + prod)
├── .env.example               # Template de variáveis
└── README.md                  # Este arquivo
```

---

## 🔑 Funcionalidades Principais

### 👤 Autenticação
- ✅ Registro de usuário
- ✅ Login com JWT + Refresh Token
- ✅ Logout automático
- ✅ Recuperação de senha (estrutura)
- ✅ Roles: CUSTOMER, BARBER, ADMIN

### 📅 Agendamentos
- ✅ Criar agendamento
- ✅ Listar agendamentos
- ✅ Cancelar agendamento
- ✅ Confirmar atendimento
- ✅ Horários disponíveis
- ✅ Bloqueio de datas (barbeiro)

### 💇 Barbeiros
- ✅ Perfil e especialidades
- ✅ Agenda pessoal
- ✅ Rating/avaliações
- ✅ Bloquear datas/períodos
- ✅ Histórico de atendimentos

### 🛠️ Serviços
- ✅ Cadastro de serviços
- ✅ Preços e duração
- ✅ Categorias (Corte, Barba, Combo)
- ✅ Imagens/fotos
- ✅ Serviços ativos/inativos

### 📊 Dashboard Admin
- ✅ Receita mensal (com gráficos)
- ✅ Total de clientes
- ✅ Serviços mais vendidos
- ✅ Performance de barbeiros
- ✅ Agendamentos em tempo real
- ✅ Filtros e relatórios

### 🎨 UI/UX
- ✅ Tema claro/escuro
- ✅ Responsivo (mobile first)
- ✅ Animações suaves
- ✅ Notificações (toast)
- ✅ Carregamento otimizado

---

## 🔐 Segurança

### Implementada
- ✅ **JWT com refresh token** - Autenticação stateless
- ✅ **bcryptjs** - Hash de senhas
- ✅ **Helmet** - Headers de segurança HTTP
- ✅ **CORS** - Controle de origem
- ✅ **Rate Limiting** - Proteção contra brute force
- ✅ **Validação Zod** - Validação de entrada
- ✅ **HTTPS/TLS** - Criptografia em trânsito
- ✅ **SQL Injection Prevention** - Prisma ORM
- ✅ **CSRF Protection** - Tokens CSRF
- ✅ **Environment Variables** - Senhas não versionadas

---

## 📡 API Endpoints (Principais)

### Autenticação
```
POST   /api/auth/register              Registrar novo usuário
POST   /api/auth/login                 Login (retorna JWT + Refresh)
POST   /api/auth/refresh               Renovar JWT
POST   /api/auth/logout                Logout
GET    /api/auth/me                    Dados do usuário
```

### Agendamentos
```
GET    /api/appointments               Listar meus agendamentos
GET    /api/appointments/:id           Detalhes do agendamento
POST   /api/appointments               Criar novo
PUT    /api/appointments/:id           Atualizar
DELETE /api/appointments/:id           Cancelar
GET    /api/appointments/available/:barberId  Horários livres
```

### Serviços
```
GET    /api/services                   Listar serviços
GET    /api/services/:id               Detalhes
POST   /api/services                   Criar (admin)
PUT    /api/services/:id               Atualizar (admin)
DELETE /api/services/:id               Deletar (admin)
```

### Barbeiros
```
GET    /api/barbers                    Listar barbeiros
GET    /api/barbers/:id                Detalhes
PUT    /api/barbers/:id/blocked-dates  Bloquear datas
```

### Admin
```
GET    /api/admin/dashboard            Dashboard
GET    /api/admin/revenue              Receita
GET    /api/admin/appointments         Todos agendamentos
GET    /api/admin/customers            Clientes
GET    /api/admin/top-services         Top serviços
```

**Documentação completa:** http://localhost:3333/api/docs (Swagger UI)

---

## 🧪 Testes

### Backend
```bash
cd backend

# Rodar testes
npm test

# Modo watch
npm test:watch

# Coverage
npm test -- --coverage
```

### Frontend
```bash
cd frontend

# Rodar testes
npm test

# Modo watch
npm test:watch
```

---

## 🐳 Docker

### Build local
```bash
# Backend
docker build -t barbershop-backend:latest backend/

# Frontend
docker build -t barbershop-frontend:latest frontend/
```

### Com Docker Compose
```bash
# Subir tudo
docker compose up -d

# Logs
docker compose logs -f backend
docker compose logs -f frontend

# Parar
docker compose down

# Remover dados
docker compose down -v
```

---

## 📈 CI/CD Pipeline

O projeto usa **GitHub Actions** para:

1. **Lint & Format** - Verificar código
2. **Tests** - Rodar testes backend e frontend
3. **Type Check** - Validar tipos TypeScript
4. **Build** - Compilar aplicação
5. **Docker Build** - Criar imagens
6. **Deploy** - Fazer deploy em AWS EC2 (branch main)

**Status:** [![CI/CD Pipeline](https://github.com/seu-usuario/barbershop-saas/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/seu-usuario/barbershop-saas/actions)

---

## 🚢 Deploy em Produção (AWS EC2)

### Pré-requisitos
- Instância EC2 (Ubuntu 22.04+)
- Docker + Docker Compose
- Domínio próprio (opcional)
- Certificado SSL (Let's Encrypt)

### Passos

**1. Conectar na instância:**
```bash
ssh -i seu-chave.pem ubuntu@seu-ip-publico
```

**2. Instalar dependências:**
```bash
sudo apt update && sudo apt install -y docker.io docker-compose git nginx
sudo usermod -aG docker $USER
```

**3. Clonar repositório:**
```bash
git clone https://github.com/seu-usuario/barbershop-saas.git
cd barbershop-saas
```

**4. Configurar variáveis:**
```bash
cat > .env << EOF
NODE_ENV=production
JWT_SECRET=sua_chave_super_secreta_minimo_32_chars
DATABASE_URL=postgresql://user:senha@localhost:5432/barbershop
REDIS_URL=redis://localhost:6379
VITE_API_URL=https://seu-dominio.com
EOF
```

**5. Subir containers:**
```bash
docker compose up -d
```

**6. Configurar SSL com Let's Encrypt:**
```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot certonly --standalone -d seu-dominio.com
```

**7. Configurar Nginx:**
```bash
sudo cp docker/nginx.conf /etc/nginx/nginx.conf
# Edite: /etc/nginx/conf.d/default.conf
# Adicione certificado SSL
sudo systemctl restart nginx
```

**8. Configurar CI/CD:**
No GitHub repo, vá em Settings → Secrets e adicione:
```
EC2_HOST=seu-ip-publico
EC2_USER=ubuntu
EC2_PRIVATE_KEY=conteudo-de-seu-chave.pem
JWT_SECRET=sua_chave
DATABASE_URL=postgresql://...
```

---

## 📚 Documentação Adicional

- [Backend - Estrutura Detalhada](backend/ESTRUTURA_PROJETO.md)
- [API Docs (Swagger)](http://localhost:3333/api/docs)
- [Contribuindo](CONTRIBUTING.md)
- [Troubleshooting](docs/troubleshooting.md)

---

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

---

## 📝 Licença

Este projeto está sob a licença MIT. Veja [LICENSE](LICENSE) para mais detalhes.

---

## 👨‍💻 Autor

**[Seu Nome]**
- GitHub: [@seu-usuario](https://github.com/seu-usuario)
- LinkedIn: [Seu Perfil](https://linkedin.com/in/seu-perfil)
- Portfolio: [seu-site.com](https://seu-site.com)

---

## 🙏 Agradecimentos

- Inspiração em projects reais de SaaS
- Comunidade open source
- Todos que contribuíram

---

## 📞 Suporte

Para dúvidas e sugestões, abra uma [issue](https://github.com/seu-usuario/barbershop-saas/issues) ou entre em contato.

---

**⭐ Se você achou este projeto útil, deixe uma star! ⭐**

---

## 🎯 O Que Um Recrutador Vai Ver

✅ **Projeto completo end-to-end** - Frontend, Backend, Banco, Deploy
✅ **Autenticação segura** - JWT + Refresh Token + bcrypt
✅ **Código bem estruturado** - MVC, separation of concerns
✅ **Banco de dados profissional** - PostgreSQL + Prisma + migrations
✅ **Documentação Swagger** - API autodocumentada
✅ **Testes** - Jest + Vitest com cobertura
✅ **CI/CD** - GitHub Actions com testes automáticos
✅ **Docker** - Containerização profissional
✅ **Deploy em produção** - AWS EC2 + Nginx + SSL
✅ **TypeScript** - Type-safe em tudo
✅ **Código limpo** - ESLint + Prettier
✅ **Git workflow** - Commits bem feitos, branches organizadas

**Isso é exatamente o que diferencia um desenvolvedor júnior de um sênior! 🚀**
