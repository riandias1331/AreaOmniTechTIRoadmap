import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import routes from './routes.js';

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || '*' }));
app.use(express.json());
app.get('/health', (_, res) => res.json({ ok: true }));
app.use(routes);

mongoose.connect(process.env.MONGO_URL).then(() => {
  const port = process.env.PORT || 3333;
  app.listen(port, () => console.log(`API rodando na porta ${port}`));
}).catch((e) => { console.error('Erro ao conectar no MongoDB:', e.message); process.exit(1); });
