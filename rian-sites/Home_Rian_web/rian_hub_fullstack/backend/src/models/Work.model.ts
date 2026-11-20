import { Schema, model } from 'mongoose'

const workSchema = new Schema(
  {
    key: { type: String, default: 'default', unique: true },
    data: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true, minimize: false },
)

export const Work = model('Work', workSchema)