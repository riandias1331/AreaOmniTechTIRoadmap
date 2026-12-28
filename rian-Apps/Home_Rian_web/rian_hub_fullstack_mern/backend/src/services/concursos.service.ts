import { Concursos } from '../models/Concursos.model'

const PROJECTION = { _id: 0, __v: 0, key: 0, createdAt: 0, updatedAt: 0 }

export const getConcursos = () => Concursos.findOne({ key: 'default' }, PROJECTION).lean()

export const saveConcursos = (data: unknown) =>
  Concursos.findOneAndUpdate(
    { key: 'default' },
    { $set: { data } },
    { upsert: true, new: true, setDefaultsOnInsert: true, projection: PROJECTION },
  ).lean()
