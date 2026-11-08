import { RoutineState } from '../models/RoutineState.model';

const PROJECTION = { _id: 0, __v: 0, key: 0, createdAt: 0, updatedAt: 0 };

export const getRoutine = () => RoutineState.findOne({ key: 'default' }, PROJECTION).lean();

export const saveRoutine = (fields: Record<string, unknown>) =>
  RoutineState.findOneAndUpdate(
    { key: 'default' },
    { $set: fields },
    { upsert: true, new: true, setDefaultsOnInsert: true, projection: PROJECTION },
  ).lean();
