// import { Pool, PoolConfig } from 'pg';
// import mongoose from 'mongoose';
// import dotenv from 'dotenv';

// dotenv.config();

// // ==============================================
// // CONFIGURAÇÃO PARA POSTGRES LOCAL (Docker/Compose)
// // ==============================================
// const localPoolConfig: PoolConfig = {
//   host: process.env.DB_HOST || 'localhost',
//   port: parseInt(process.env.DB_PORT || '5432'),
//   database: process.env.DB_NAME,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
//   connectionTimeoutMillis: 5000,
//   idleTimeoutMillis: 30000,
//   max: 20,
//   ssl: false
// };

// // ==============================================
// // CONFIGURAÇÃO PARA NEON (Cloud PostgreSQL)
// // ==============================================
// const neonPoolConfig: PoolConfig = {
//   connectionString: process.env.NEON_DATABASE_URL,
//   ssl: { rejectUnauthorized: false },
//   connectionTimeoutMillis: 10000,
//   idleTimeoutMillis: 60000,
//   max: 50,
//   keepAlive: true
// };

// // ==============================================
// // ESCOLHA A CONFIGURAÇÃO (MUDE AQUI!)
// // ==============================================
// // const poolConfig = localPoolConfig;  // Local
// const poolConfig = neonPoolConfig;  // Neon

// // ==============================================
// // CRIA O POOL (DEPOIS da escolha)
// // ==============================================
// const pool = new Pool(poolConfig);

// // Eventos do pool
// pool.on('connect', () => {
//   console.log(`✅ PostgreSQL conectado (${poolConfig.host ? 'local' : 'Neon'})`);
// });

// pool.on('error', (err: Error) => {
//   console.error('❌ Erro no PostgreSQL:', err.message);
// });

// // ==============================================
// // MONGODB
// // ==============================================
// export const connectMongo = async (): Promise<void> => {
//   try {
//     const mongoURL = process.env.MONGO_URL as string;
//     await mongoose.connect(mongoURL);
//     console.log('✅ MongoDB conectado');
//   } catch (error) {
//     console.error('❌ Erro ao conectar no MongoDB:', error);
//     process.exit(1);
//   }
// };

// // ==============================================
// // FUNÇÕES DE TESTE
// // ==============================================
// export const testPgConnection = async () => {
//   const result = await pool.query('SELECT NOW()');
//   return result.rows[0];
// };

// export const closePool = async () => {
//   await pool.end();
//   console.log('✅ Pool do PostgreSQL fechado');
// };

// export default pool;




/**
 *  Server.ts
 * 
 * import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import pool, { connectMongo, testPgConnection, closePool } from './config/db';
import path from 'node:path';
import authRoutes from "./routes/authRoutes";
import userRoutes from "./routes/userRoutes";

// ==============================================
//  Configuring environment variables
// ==============================================
dotenv.config();
const app: Express = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 5000;


// ==============================================
// Middlewares
// ==============================================

app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ==============================================
// Serve static files (if needed)
// ==============================================

app.set('views', path.resolve(__dirname, 'views'));
app.set('view engine', 'ejs');

// ==============================================
// Routes
// ==============================================


app.get('/', (req: Request, res: Response) => {
    // Agora usamos .render em vez de .send
    // O primeiro parâmetro é o nome do arquivo (sem o .ejs)
    // O segundo é um objeto com dados que você quer passar para o HTML
    res.render('index', { title: 'Mert-Frontend' });
});

// ==============================================
// DataBases
// ==============================================
(async () => {
    await connectMongo();        // MongoDB
    await testPgConnection();    // PostgreSQL (nome corrigido!)
    console.log('✅ Todos bancos conectados!');
})();

// HEALTH CHECK
app.get('/health', async (req, res) => {
    const pgStatus = await testPgConnection().catch(() => null);
    res.json({
        status: 'ok',
        postgres: pgStatus ? 'connected' : 'error',
        mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'error'
    });
});

// GRACEFUL SHUTDOWN
process.on('SIGTERM', async () => {
    await closePool();
    await mongoose.disconnect();
    process.exit(0);
});

// ==============================================
// Start Server
// ==============================================
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server rodando na porta ${PORT}`);
    console.log(`🔗 Local: http://localhost:${PORT}`);
}); 
 */