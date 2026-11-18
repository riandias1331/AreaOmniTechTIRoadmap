// models/Hobbies.model.ts
import { Schema, model } from 'mongoose'

const hobbiesSchema = new Schema(
  {
    key: { type: String, default: 'default', unique: true },
    data: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true, minimize: false },
)

export const Hobbies = model('Hobbies', hobbiesSchema)