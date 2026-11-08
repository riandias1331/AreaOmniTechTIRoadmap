import express, { Express } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import routes from './routes/routes';
import pool, { connectMongo } from './config/db';
import createFinanceTables from './data/createFinanceTables';
import errorHandler from './middlewares/errorHandler';
import { notFound } from './middlewares/middlewares';
import * as status from './controllers/status.Controller';

// Configuring environment variables
dotenv.config();
const app: Express = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 8080;

// Origens permitidas (sem login, não deixe '*': qualquer site aberto no navegador poderia ler/editar seus dados)
const allowedOrigins = (process.env.CORS_ORIGIN ?? 'http://localhost:5173').split(',').map((s) => s.trim());

// Middlewares
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin: allowedOrigins, // Electron (file://): acrescente "null" no CORS_ORIGIN
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Views (EJS) — src/views em dev, dist/views em produção (copiada no build)
app.set('views', path.resolve(__dirname, 'views'));
app.set('view engine', 'ejs');

// Routes
app.get('/', status.page);
app.get('/health/db', status.health);
app.use('/api', routes);

// 404 + Error Handler
app.use(notFound);
app.use(errorHandler);

// Database
(async () => {
  try {
    // testar mongo
    await connectMongo();

    // testar postgres
    await pool.query('SELECT 1');
    console.log('✅ PostgreSQL testado');

    // Cria as tabelas de finanças se não existirem
    await createFinanceTables();
  } catch (error) {
    console.error('Erro ao conectar com o banco de dados:', (error as Error).message);
    process.exit(1); // Encerra a aplicação se não conseguir conectar ao banco
  }
})();

// Server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server rodando na porta ${PORT}`);
  console.log(`🔗 Local: http://localhost:${PORT}`);
});
