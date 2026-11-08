import 'dotenv/config';

function need(key: string): string {
  const v = process.env[key];
  if (!v) throw new Error(`Variável ${key} ausente no .env`);
  return v;
}

export const env = {
  port: Number(process.env.PORT || 3333),
  corsOrigin: (process.env.CORS_ORIGIN || 'http://localhost:5173').split(',').map((s) => s.trim()),
  mongoUri: need('MONGODB_URI'),
  databaseUrl: need('DATABASE_URL'),
};
