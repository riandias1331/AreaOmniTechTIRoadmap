import { Schema, model } from 'mongoose'

const concursosSchema = new Schema(
  {
    key: { type: String, default: 'default', unique: true },
    data: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true, minimize: false },
)

export const Concursos = model('Concursos', concursosSchema)
