# Sistema de Barbearia (MERN)

## Backend
cd backend && npm install
cp .env.example .env   # preencha MONGO_URL, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
npm run seed           # cria o admin e 3 serviços iniciais
npm run dev            # http://localhost:3333

## Frontend
cd frontend && npm install
cp .env.example .env   # VITE_API_URL=http://localhost:3333
npm run dev            # http://localhost:5173

Em produção, defina CLIENT_URL no backend com a URL do front (CORS).
