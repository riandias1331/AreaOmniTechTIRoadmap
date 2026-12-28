import { Desenvolvimento } from '../models/Desenvolvimento.model'

const PROJECTION = { _id: 0, __v: 0, key: 0, createdAt: 0, updatedAt: 0 }

export const getDesenvolvimento = () => Desenvolvimento.findOne({ key: 'default' }, PROJECTION).lean()

export const saveDesenvolvimento = (data: unknown) =>
  Desenvolvimento.findOneAndUpdate(
    { key: 'default' },
    { $set: { data } },
    { upsert: true, new: true, setDefaultsOnInsert: true, projection: PROJECTION },
  ).lean()