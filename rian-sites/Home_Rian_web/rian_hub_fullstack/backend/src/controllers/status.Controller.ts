import { mongoReady, pgPing } from '../config/db';
import { asyncHandler } from '../middlewares/middlewares';

// GET /  -> página EJS com o status dos bancos
export const page = asyncHandler(async (_req, res) => {
  res.render('index', { mongo: mongoReady(), pg: await pgPing() });
});

// GET /health/db  -> JSON (503 se algum banco estiver fora)
export const health = asyncHandler(async (_req, res) => {
  const mongo = mongoReady();
  const pg = await pgPing();
  res.status(mongo && pg ? 200 : 503).json({ ok: mongo && pg, mongo, pg });
});
