// // Server.ts

// // 🔥 Conecta nos bancos
// // (async () => {
// //   await connectMongo();

// //   // testar postgres
// //   await pool.query('SELECT 1');
// //   console.log('✅ PostgreSQL testado');

// //    // Cria tabela de usuários se não existir
// //    await createUserTable();
// // })();

// // app.listen(PORT, '0.0.0.0', () => {
// //   console.log(`🚀 Server rodando na porta ${PORT}`);
// // });







// // import { Pool, PoolConfig } from 'pg';
// // import mongoose from 'mongoose';
// // import dotenv from 'dotenv';

// // dotenv.config();

// // // ==============================================
// // // CONFIGURAÇÃO PARA POSTGRES LOCAL (Docker/Compose)
// // // ==============================================
// // // Use esta seção para desenvolvimento local com Docker Compose
// // const localPoolConfig: PoolConfig = {
// //   host: process.env.DB_HOST || 'localhost',
// //   port: parseInt(process.env.DB_PORT || '5432'),
// //   database: process.env.DB_NAME,
// //   user: process.env.DB_USER,
// //   password: process.env.DB_PASSWORD,
// //   // Para desenvolvimento local, connectionTimeoutMillis pode ser menor
// //   connectionTimeoutMillis: 5000,
// //   idleTimeoutMillis: 30000,
// //   max: 20, // Conexões máximas no pool
// //   // SSL não é necessário para localhost
// //   ssl: false
// // };

// // // ==============================================
// // // CONFIGURAÇÃO PARA NEON (Cloud PostgreSQL)
// // // ==============================================
// // // Use esta seção para produção/staging com Neon
// // const neonPoolConfig: PoolConfig = {
// //   // Usando connection string do Neon (disponível no dashboard)
// //   connectionString: process.env.NEON_DATABASE_URL,
// //   // Neon requer SSL
// //   ssl: {
// //     rejectUnauthorized: false
// //   },
// //   // Configurações otimizadas para cloud
// //   connectionTimeoutMillis: 10000,
// //   idleTimeoutMillis: 60000,
// //   max: 50, // Neon permite mais conexões simultâneas
// //   // Keep-alive para conexões persistentes
// //   keepAlive: true
// // };


// // /* =======================
// //    MONGODB
// // ======================= */

// // export const connectMongo = async (): Promise<void> => {
// //   try {
// //     const mongoURL = process.env.MONGO_URL as string;

// //     await mongoose.connect(mongoURL);
// //     console.log('✅ MongoDB conectado');
// //   } catch (error) {
// //     console.error('❌ Erro ao conectar no MongoDB:', error);
// //     process.exit(1);
// //   }
// // };

// // /* =======================
// //    EXPORTS
// // ======================= */

// // export const testPgConnection = async () => {
// //   const result = await pool.query('SELECT NOW()');
// //   return result.rows[0];
// // };

// // // ==============================================
// // // ESCOLHA A CONFIGURAÇÃO DESEJADA
// // // ==============================================

// // // OPÇÃO 1: Para PostgreSQL local (comente a linha abaixo para usar Neon)
// // const poolConfig = localPoolConfig;

// // // OPÇÃO 2: Para Neon (descomente a linha abaixo e comente a de cima)
// // // const poolConfig = neonPoolConfig;

// // // ==============================================
// // // VALIDAÇÃO DAS VARIÁVEIS DE AMBIENTE
// // // ==============================================

// // if (!poolConfig.connectionString) {
// //   // Validação para configuração local
// //   const requiredEnvVars = ['DB_HOST', 'DB_NAME', 'DB_USER', 'DB_PASSWORD'];
// //   for (const envVar of requiredEnvVars) {
// //     if (!process.env[envVar]) {
// //       console.warn(`⚠️ Variável de ambiente faltando: ${envVar}`);
// //       // Não lançamos erro para permitir testes offline
// //     }
// //   }
// // }

// // // ==============================================
// // // CRIAÇÃO DO POOL DE CONEXÕES
// // // ==============================================

// // const pool = new Pool(poolConfig);

// // // Event listeners para monitoramento
// // pool.on('connect', () => {
// //   console.log(`✅ Pool de conexões estabelecido com ${poolConfig.host ? 'PostgreSQL local' : 'Neon'}`);
// // });

// // pool.on('error', (err: Error) => {
// //   console.error('❌ Erro no pool de conexões:', err.message);
// //   // Não sair do processo em produção, apenas logar o erro
// //   if (process.env.NODE_ENV === 'development') {
// //     process.exit(-1);
// //   }
// // });

// // // ==============================================
// // // FUNÇÕES ÚTEIS
// // // ==============================================

// // // Testa a conexão (útil para health checks)
// // export const testConnection = async () => {
// //   try {
// //     const client = await pool.connect();
// //     const result = await client.query('SELECT NOW() as current_time, version() as version');
// //     client.release();
    
// //     console.log(`✅ Conexão testada com sucesso - ${result.rows[0].current_time}`);
// //     return {
// //       success: true,
// //       timestamp: result.rows[0].current_time,
// //       version: result.rows[0].version,
// //       provider: poolConfig.host ? 'PostgreSQL local' : 'Neon'
// //     };
// //   } catch (error) {
// //     console.error('❌ Falha ao testar conexão:', error);
// //     return {
// //       success: false,
// //       error: error instanceof Error ? error.message : 'Unknown error',
// //       provider: poolConfig.host ? 'PostgreSQL local' : 'Neon'
// //     };
// //   }
// // };

// // // Fecha todas as conexões (útil para shutdown)
// // export const closePool = async () => {
// //   try {
// //     await pool.end();
// //     console.log('✅ Pool de conexões fechado');
// //   } catch (error) {
// //     console.error('❌ Erro ao fechar pool:', error);
// //   }
// // };

// // export default pool;




// // /** exemplo de uso:
// //  * // No seu app.ts
// // import pool, { testConnection } from './config/db';

// // // Health check endpoint
// // app.get('/health/db', async (req, res) => {
// //   const dbStatus = await testConnection();
// //   res.json(dbStatus);
// // });

// // // No shutdown
// // process.on('SIGTERM', async () => {
// //   await closePool();
// //   process.exit(0);
// // });
// //  */
















// // ----------



// import { Pool, PoolConfig } from 'pg';
// import mongoose from 'mongoose';
// import dotenv from 'dotenv';

// dotenv.config();

// // ==============================================
// // CONFIGURAÇÕES
// // ==============================================

// // PostgreSQL Local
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

// // Neon (Cloud)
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

// // 🔥 Troque comentando/descomentando:
// const poolConfig = localPoolConfig;  // Local
// // const poolConfig = neonPoolConfig;  // Neon

// // ==============================================
// // CRIA O POOL (DEPOIS da escolha)
// // ==============================================

// const pool = new Pool(poolConfig);

// // Eventos
// pool.on('connect', () => {
//   console.log(`✅ PostgreSQL conectado (${poolConfig.host ? 'local' : 'Neon'})`);
// });

// pool.on('error', (err: Error) => {
//   console.error('❌ Erro PostgreSQL:', err.message);
// });

// // ==============================================
// // MONGODB
// // ==============================================

// export const connectMongo = async (): Promise<void> => {
//   try {
//     await mongoose.connect(process.env.MONGO_URL as string);
//     console.log('✅ MongoDB conectado');
//   } catch (error) {
//     console.error('❌ Erro MongoDB:', error);
//     process.exit(1);
//   }
// };

// // ==============================================
// // EXPORTS
// // ==============================================

// export const testConnection = async () => {
//   const result = await pool.query('SELECT NOW()');
//   return result.rows[0];
// };

// export const closePool = async () => {
//   await pool.end();
//   console.log('✅ Pool fechado');
// };

// export default pool;



// // server.ts

// import express from 'express';
// import pool, { connectMongo, testConnection, closePool } from './config/db';

// const app = express();
// const PORT = process.env.PORT || 5000;

// // 🔥 Conecta os bancos
// (async () => {
//   await connectMongo();        // MongoDB
//   await testConnection();      // PostgreSQL
//   console.log('✅ Todos bancos conectados!');
// })();

// // Health check
// app.get('/health', async (req, res) => {
//   const pgStatus = await testConnection().catch(() => null);
//   res.json({
//     status: 'ok',
//     postgres: pgStatus ? 'connected' : 'error',
//     mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'error'
//   });
// });

// // Graceful shutdown
// process.on('SIGTERM', async () => {
//   await closePool();
//   await mongoose.disconnect();
//   process.exit(0);
// });

// app.listen(PORT, '0.0.0.0', () => {
//   console.log(`🚀 Server rodando na porta ${PORT}`);
// });