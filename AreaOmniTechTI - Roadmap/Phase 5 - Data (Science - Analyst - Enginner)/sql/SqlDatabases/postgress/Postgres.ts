// Db.ts
// import { Pool, PoolConfig } from 'pg';
// import mongoose from 'mongoose';
// import dotenv from 'dotenv';

// dotenv.config();

// // ==============================================
// // CONFIGURAÇÃO PARA POSTGRES LOCAL (Docker/Compose)
// // ==============================================
// // Use esta seção para desenvolvimento local com Docker Compose
// const localPoolConfig: PoolConfig = {
//   host: process.env.DB_HOST || 'localhost',
//   port: parseInt(process.env.DB_PORT || '5432'),
//   database: process.env.DB_NAME,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
//   // Para desenvolvimento local, connectionTimeoutMillis pode ser menor
//   connectionTimeoutMillis: 5000,
//   idleTimeoutMillis: 30000,
//   max: 20, // Conexões máximas no pool
//   // SSL não é necessário para localhost
//   ssl: false
// };

// // ==============================================
// // CONFIGURAÇÃO PARA NEON (Cloud PostgreSQL)
// // ==============================================
// // Use esta seção para produção/staging com Neon
// const neonPoolConfig: PoolConfig = {
//   // Usando connection string do Neon (disponível no dashboard)
//   connectionString: process.env.NEON_DATABASE_URL,
//   // Neon requer SSL
//   ssl: {
//     rejectUnauthorized: false
//   },
//   // Configurações otimizadas para cloud
//   connectionTimeoutMillis: 10000,
//   idleTimeoutMillis: 60000,
//   max: 50, // Neon permite mais conexões simultâneas
//   // Keep-alive para conexões persistentes
//   keepAlive: true
// };
// export const testPgConnection = async () => {
//   const result = await pool.query('SELECT NOW()');
//   return result.rows[0];
// };

//server.ts
// 🔥 Conecta nos bancos
// (async () => {
//   await connectMongo();

//   // testar postgres
//   await pool.query('SELECT 1');
//   console.log('✅ PostgreSQL testado');

//     // Cria tabela de usuários se não existir
//     await createUserTable();
// })();











// Db.ts
        // import { Pool, PoolConfig } from 'pg';
        // import dotenv from 'dotenv';

        // dotenv.config();


        // // Verifica se todas as variáveis de ambiente necessárias estão definidas
        // const requiredEnvVars = ['DB_USER', 'DB_HOST', 'DB_NAME', 'DB_PASSWORD', 'DB_PORT'];
        // for (const envVar of requiredEnvVars) {
        //     if (!process.env[envVar]) {
        //         throw new Error(`Missing required environment variable: ${envVar}`);
        //     }
        // }

        // const poolConfig: PoolConfig = {
        //  connectionString: process.env.DATABASE_URL
        // };

        // const pool = new Pool(poolConfig);

        // pool.on('connect', () => {
        //   console.log("Connection pool established with Database");
        // });

        // pool.on('error', (err: Error) => {
        //   console.error('Unexpected error on idle client', err);
        //   process.exit(-1);
        // });

        // export default pool;

// Model ts
    // import pool from "../config/db";
    // import { QueryResult } from 'pg';

    // // Interface para o modelo User
    // interface User {
    //     id: number;
    //     name: string;
    //     email: string;
    //     password: string;
    //     created_at?: Date;
    // }

    // interface DeleteAllResponse {
    //     count: number;
    //     users: User[];
    // }

    // export const getAllUsersService = async (): Promise<User[]> => {
    //     const result: QueryResult<User> = await pool.query("SELECT * FROM users");
    //     return result.rows;
    // };

    // export const getUserByIdService = async (id: number): Promise<User | null> => {
    //     const result: QueryResult<User> = await pool.query("SELECT * FROM users WHERE id = $1", [id]);
    //     return result.rows[0] || null;
    // };

    // export const createUserService = async (name: string, email: string, password:string): Promise<User> => {
    //     const result: QueryResult<User> = await pool.query(
    //         "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *",
    //         [name, email, password]
    //     );
    //     return result.rows[0];
    // };

    // export const updateUserService = async (id: number, name: string, email: string, password: string): Promise<User | null> => {
    //     const result: QueryResult<User> = await pool.query(
    //     "UPDATE users SET name = $1, email = $2, password = $3 WHERE id = $4 RETURNING *",
    //         [name, email, password, id]
    //     );
    //     return result.rows[0] || null;
    // };

    // export const deleteUserService = async (id: number): Promise<User | null> => {
    //     const result: QueryResult<User> = await pool.query(
    //         "DELETE FROM users WHERE id = $1 RETURNING *",
    //         [id]
    //     );
    //     return result.rows[0] || null;
    // };

    // export const deleteUserAllService = async (): Promise<DeleteAllResponse> => {
    //     if (process.env.NODE_ENV === 'production') {
    //         throw new Error("Operation not allowed in production");
    //     }

    //     const result: QueryResult<User> = await pool.query("DELETE FROM users RETURNING *");
    //     return {
    //         count: result.rowCount || 0,
    //         users: result.rows || []
    //     };
    // };


// Server
    // Databse Postgres
        // createUserTable()
        // app.get('/test-error-pg', async(req, res) => {
        //     const result = await pool.query("SELECT current_database()")
        //     res.send(`The database name is : ${result.rows[0].current_database}`)
        // })