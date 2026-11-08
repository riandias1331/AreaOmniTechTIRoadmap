# Rian Hub · MERN

React (Vite) + Express (TypeScript) com **dois bancos**:

| Página   | Dados                                   | Banco                    |
|----------|-----------------------------------------|--------------------------|
| Rotina   | hábitos, checks, histórico, revisão     | **MongoDB** (Mongoose)   |
| Roadmap  | fases → sub-fases → checklist           | **MongoDB** (Mongoose)   |
| Finanças | 10 tabelas + salário                    | **Neon Postgres** (`pg`) |

Rotina/Roadmap são documentos aninhados e flexíveis (Mongo). Finanças são linhas com valores monetários (`NUMERIC`) e somas (Postgres).

## Rodando

1. **MongoDB Atlas**: crie um cluster gratuito e copie a connection string.
2. **Neon**: crie um projeto e copie a connection string (`?sslmode=require`).
3. Preencha `backend/.env` (modelo em `backend/.env.example`).
4. Na raiz:
   ```bash
   npm run install:all
   npm run dev          # API em :3333 + web em :5173
   ```
5. Abra http://localhost:5173 — a API mostra o status dos bancos em http://localhost:3333

As tabelas do Postgres são criadas automaticamente na primeira subida. Na primeira abertura de cada página os dados padrão são gravados no banco (ou migrados do `localStorage` antigo, se estiver no mesmo domínio).

## API

```
GET  /api/health
GET  /api/routine            PUT /api/routine        (autosave, estado completo)
GET  /api/roadmap            PUT /api/roadmap        ({ rm: [...] })
GET  /api/finance            (tudo + salário)
PUT  /api/finance/import     ({ salario, data })  -> seed / reset / migração
PUT  /api/finance/salario    ({ salario })
GET|POST        /api/finance/:entity
PUT|DELETE      /api/finance/:entity/:id
```
`:entity` = `fixos-meta`, `fixos-atual`, `cartoes-limite`, `parcelas-futuras`, `investimentos`, `metas`, `lazer`, `aportes`, `dividas`, `desejos`.

## Estrutura

```
backend/src
  server.ts  app.ts  routes.ts
  controllers/  routine · roadmap · finance · status
  services/     regras + acesso aos bancos
  models/       RoutineState · Roadmap (Mongoose) · finance.model (tabelas do Postgres)
  utils/        env · mongo · pg · http · sanitize
  views/        página de status da API
frontend/src
  pages/        Home · Routine · Roadmap · Finance
  hooks/        useAutosave · useScopedCss · usePageMeta
  api/client.js
  styles/       um CSS por página (mantém o tema original de cada uma)
```

## Atenção
- **Sem login**: qualquer um que alcance a API lê/edita os dados. Use só local ou coloque autenticação antes de publicar.
- Com o front no Electron (`file://`), use `CORS_ORIGIN=http://localhost:5173,null` no backend.

## Git
```bash
git add -A
git commit -m "feat: initial MERN scaffold"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/rian-hub.git
git push -u origin main
```
(`.env` está no `.gitignore`; só os `.env.example` vão para o repositório.)
