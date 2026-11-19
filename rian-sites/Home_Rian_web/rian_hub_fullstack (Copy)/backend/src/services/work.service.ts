import { Work } from '../models/Work.model'

const PROJECTION = { _id: 0, __v: 0, key: 0, createdAt: 0, updatedAt: 0 }

export const getWork = () => Work.findOne({ key: 'default' }, PROJECTION).lean()

export const saveWork = (data: unknown) =>
  Work.findOneAndUpdate(
    { key: 'default' },
    { $set: { data } },
    { upsert: true, new: true, setDefaultsOnInsert: true, projection: PROJECTION },
  ).lean()