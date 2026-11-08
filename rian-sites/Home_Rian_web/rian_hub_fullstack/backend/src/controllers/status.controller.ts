import { asyncHandler } from '../utils/http';
import { mongoReady } from '../utils/mongo';
import { pgPing } from '../utils/pg';
import { renderStatus } from '../views/status.view';

export const page = asyncHandler(async (_req, res) => {
  res.type('html').send(renderStatus({ mongo: mongoReady(), pg: await pgPing() }));
});

export const health = asyncHandler(async (_req, res) => {
  const mongo = mongoReady();
  const pg = await pgPing();
  res.status(mongo && pg ? 200 : 503).json({ ok: mongo && pg, mongo, pg });
});
