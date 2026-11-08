import { Roadmap } from '../models/Roadmap.model';

const PROJECTION = { _id: 0, __v: 0, key: 0, createdAt: 0, updatedAt: 0 };

export const getRoadmap = () => Roadmap.findOne({ key: 'default' }, PROJECTION).lean();

export const saveRoadmap = (rm: unknown[]) =>
  Roadmap.findOneAndUpdate(
    { key: 'default' },
    { $set: { rm } },
    { upsert: true, new: true, setDefaultsOnInsert: true, projection: PROJECTION, runValidators: true },
  ).lean();
