import { Schema, model } from 'mongoose'

const taskSchema = new Schema({ t: { type: String, default: '' }, d: { type: Number, default: 0 } }, { _id: false })
const groupSchema = new Schema(
  { n: { type: String, default: '' }, c: { type: String, default: '#7fa9d0' }, tasks: { type: [taskSchema], default: () => [] } },
  { _id: false },
)
const yearSchema = new Schema(
  { a: { type: String, default: '' }, y: { type: String, default: '' }, now: { type: Number, default: 0 }, tasks: { type: [taskSchema], default: () => [] } },
  { _id: false },
)
const cardSchema = new Schema(
  {
    e: { type: String, default: '⭐' },
    t: { type: String, default: '' },
    p: { type: String, default: '' },
    u: { type: String, default: '' },
    l: { type: [String], default: () => [] },
    c: { type: [String], default: () => [] },
    cc: { type: String, default: '' },
  },
  { _id: false },
)

const desenvolvSchema = new Schema(
  {
    key: { type: String, default: 'default', unique: true },
    data: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true, minimize: false },
)

export const Desenvolvimento = model('Desenvolvimento', desenvolvSchema)