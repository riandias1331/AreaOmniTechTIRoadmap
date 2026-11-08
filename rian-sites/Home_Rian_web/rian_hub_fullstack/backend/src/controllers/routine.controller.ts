import { asyncHandler } from '../utils/http';
import * as svc from '../services/routine.service';

export const get = asyncHandler(async (_req, res) => {
  res.json(await svc.getRoutine()); // null quando ainda não existe
});

export const put = asyncHandler(async (req, res) => {
  res.json(await svc.saveRoutine(req.body));
});
