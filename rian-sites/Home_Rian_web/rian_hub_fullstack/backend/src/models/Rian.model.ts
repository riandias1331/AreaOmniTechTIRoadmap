import { Schema, model } from 'mongoose'

const rianSchema = new Schema(
  {
    key: { type: String, default: 'default', unique: true },
    data: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true, minimize: false },
)

export const Rian = model('Rian', rianSchema)