import { Schema, model } from 'mongoose';

const { Mixed } = Schema.Types;

/**
 * Estado da página Rotina (documento único, key = "default").
 * L  = listas editadas pelo usuário   { [cardKey]: [{ id, c: [texto, obs] }] }
 * k  = checks por período             { "2026-11-08:hab0": 1 }
 * h  = % de hábitos por dia           { "2026-11-08": 80 }
 * rev= respostas da revisão semanal   { "0": "..." }
 */
const routineSchema = new Schema(
  {
    key: { type: String, default: 'default', unique: true },
    L: { type: Mixed, default: () => ({}) },
    k: { type: Mixed, default: () => ({}) },
    h: { type: Mixed, default: () => ({}) },
    rev: { type: Mixed, default: () => ({}) },
    n: { type: String, default: '' },
    d21: { type: [Number], default: () => [] },
    th: { type: String, default: '' },
  },
  { timestamps: true, minimize: false },
);

export const RoutineState = model('RoutineState', routineSchema);
