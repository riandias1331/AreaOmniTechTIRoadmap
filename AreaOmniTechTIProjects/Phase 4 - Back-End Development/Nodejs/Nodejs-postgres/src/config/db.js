import pkg from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const { Pool } = pkg;

// Pool para Postgres local
const localPool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

// Pool para Neon usando connectionString
const neonPool = new Pool({
    connectionString: process.env.NEON_DB_URL,
    ssl: { rejectUnauthorized: false }
});
localPool.on('connect', () => {
    console.log('Connected to the local Postgres database');
});

neonPool.on('connect', () => {
    console.log('Connected to the Neon database');
});

export { localPool, neonPool };