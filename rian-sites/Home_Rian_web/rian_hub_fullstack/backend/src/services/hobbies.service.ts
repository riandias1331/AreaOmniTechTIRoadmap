// services/hobbies.service.ts
import { Hobbies } from '../models/Hobbies.model'

const PROJECTION = { _id: 0, __v: 0, key: 0, createdAt: 0, updatedAt: 0 }

export const getHobbies = () => Hobbies.findOne({ key: 'default' }, PROJECTION).lean()

export const saveHobbies = (data: unknown) =>
  Hobbies.findOneAndUpdate(
    { key: 'default' },
    { $set: { data } },
    { upsert: true, new: true, setDefaultsOnInsert: true, projection: PROJECTION },
  ).lean()