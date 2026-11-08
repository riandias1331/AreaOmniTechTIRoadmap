import mongoose from 'mongoose';
import { app } from './app';
import { initFinanceSchema } from './services/finance.service';
import { env } from './utils/env';
import { connectMongo } from './utils/mongo';
import { pool } from './utils/pg';

async function main() {
  await connectMongo();
  await initFinanceSchema();

  const server = app.listen(env.port, () => console.log(`[api] http://localhost:${env.port}`));

  const stop = async () => {
    server.close();
    await mongoose.disconnect();
    await pool.end();
    process.exit(0);
  };
  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
}

main().catch((e) => {
  console.error('Falha ao iniciar:', e.message);
  process.exit(1);
});
