import { Pool, types } from 'pg';
import { env } from './env';

// NUMERIC (oid 1700) volta como string por padrão; converte para number
types.setTypeParser(1700, (v) => parseFloat(v));

// Neon exige SSL (já vem no ?sslmode=require da connection string)
export const pool = new Pool({
  connectionString: env.databaseUrl,
  max: 5,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 15_000, // o Neon pode "acordar" do scale-to-zero
});

pool.on('error', (e) => console.error('[pg] erro no pool:', e.message));

export async function pgPing(): Promise<boolean> {
  try {
    await pool.query('SELECT 1');
    return true;
  } catch {
    return false;
  }
}
