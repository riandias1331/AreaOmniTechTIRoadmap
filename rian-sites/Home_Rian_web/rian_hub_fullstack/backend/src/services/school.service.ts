import { School } from '../models/School.model'

const PROJECTION = { _id: 0, __v: 0, key: 0, createdAt: 0, updatedAt: 0 }

export const getSchool = () => School.findOne({ key: 'default' }, PROJECTION).lean()

export const saveSchool = (data: unknown) =>
  School.findOneAndUpdate(
    { key: 'default' },
    { $set: { data } },
    { upsert: true, new: true, setDefaultsOnInsert: true, projection: PROJECTION },
  ).lean()