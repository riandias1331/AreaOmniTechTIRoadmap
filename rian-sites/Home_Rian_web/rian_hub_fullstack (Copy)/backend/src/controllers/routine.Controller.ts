import { asyncHandler } from '../middlewares/middlewares';
import * as service from '../services/routine.service';
import { validateRoutineBody } from '../utils/validator';

export const getRoutine = asyncHandler(async (_req, res) => {
  res.json(await service.getRoutine()); // null quando ainda não existe
});

export const saveRoutine = asyncHandler(async (req, res) => {
  res.json(await service.saveRoutine(validateRoutineBody(req.body)));
});
