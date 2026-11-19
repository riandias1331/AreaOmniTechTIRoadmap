import { Schema, model } from 'mongoose'

const itemSchema = new Schema({ t: { type: String, default: '' }, d: { type: Number, default: 0 } }, { _id: false })
const subSchema = new Schema({ name: { type: String, default: '' }, tasks: { type: [itemSchema], default: () => [] } }, { _id: false })
const phaseSchema = new Schema(
  {
    num: { type: String, default: '' },
    title: { type: String, default: '' },
    time: { type: String, default: '' },
    icon: { type: String, default: '📘' },
    subs: { type: [subSchema], default: () => [] },
    tasks: { type: [itemSchema], default: () => [] },
  },
  { _id: false },
)

const schoolSchema = new Schema(
  {
    key: { type: String, default: 'default', unique: true },
    data: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true, minimize: false },
)

export const School = model('School', schoolSchema)