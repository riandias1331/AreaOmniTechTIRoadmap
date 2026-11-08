import { asyncHandler } from '../middlewares/middlewares';
import * as service from '../services/roadmap.service';
import { validateRoadmapBody } from '../utils/validator';

export const getRoadmap = asyncHandler(async (_req, res) => {
  res.json(await service.getRoadmap());
});

export const saveRoadmap = asyncHandler(async (req, res) => {
  res.json(await service.saveRoadmap(validateRoadmapBody(req.body)));
});
