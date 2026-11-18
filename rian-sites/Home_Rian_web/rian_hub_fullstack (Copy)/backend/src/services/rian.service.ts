import { Rian } from '../models/Rian.model'

const PROJECTION = { _id: 0, __v: 0, key: 0, createdAt: 0, updatedAt: 0 }

export const getRian = () => Rian.findOne({ key: 'default' }, PROJECTION).lean()

export const saveRian = (data: unknown) =>
  Rian.findOneAndUpdate(
    { key: 'default' },
    { $set: { data } },
    { upsert: true, new: true, setDefaultsOnInsert: true, projection: PROJECTION },
  ).lean()