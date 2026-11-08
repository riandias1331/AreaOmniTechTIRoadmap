import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { Pool, types } from 'pg';

dotenv.config(); // garante o .env carregado antes de criar o pool

// NUMERIC (oid 1700) volta como string por padrão; converte para number
types.setTypeParser(1700, (v) => parseFloat(v));

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) throw new Error('Variável DATABASE_URL ausente no .env');

// ---------- PostgreSQL (Neon) -> Finanças ----------
const pool = new Pool({
  connectionString: databaseUrl, // Neon: termina em ?sslmode=require
  max: 5,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 15_000, // o Neon pode "acordar" do scale-to-zero
});

pool.on('error', (e) => console.error('[pg] erro no pool:', e.message));

export const pgPing = async (): Promise<boolean> => {
  try {
    await pool.query('SELECT 1');
    return true;
  } catch {
    return false;
  }
};

// ---------- MongoDB (Atlas) -> Rotina e Roadmap ----------
export const connectMongo = async (): Promise<void> => {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('Variável MONGODB_URI ausente no .env');
  mongoose.set('strictQuery', true);
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  console.log('✅ MongoDB conectado');
};

export const mongoReady = (): boolean => mongoose.connection.readyState === 1;

export default pool;
