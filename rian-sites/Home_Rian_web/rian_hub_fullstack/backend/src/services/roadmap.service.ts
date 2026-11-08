import { Roadmap } from '../models/Roadmap.model';
import { HttpError } from '../utils/http';

const PROJECTION = { _id: 0, __v: 0, key: 0, createdAt: 0, updatedAt: 0 };

export const getRoadmap = () => Roadmap.findOne({ key: 'default' }, PROJECTION).lean();

export async function saveRoadmap(body: { rm?: unknown }) {
  if (!body || !Array.isArray(body.rm)) throw new HttpError(400, 'Esperado { rm: [...] }');
  if (body.rm.length > 200) throw new HttpError(400, 'Fases demais');

  return Roadmap.findOneAndUpdate(
    { key: 'default' },
    { $set: { rm: body.rm } },
    { upsert: true, new: true, setDefaultsOnInsert: true, projection: PROJECTION, runValidators: true },
  ).lean();
}
