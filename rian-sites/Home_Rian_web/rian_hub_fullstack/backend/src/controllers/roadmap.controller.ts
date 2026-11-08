import { asyncHandler } from '../utils/http';
import * as svc from '../services/roadmap.service';

export const get = asyncHandler(async (_req, res) => {
  res.json(await svc.getRoadmap());
});

export const put = asyncHandler(async (req, res) => {
  res.json(await svc.saveRoadmap(req.body));
});
