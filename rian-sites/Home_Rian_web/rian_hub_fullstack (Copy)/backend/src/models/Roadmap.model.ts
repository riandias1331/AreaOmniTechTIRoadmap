import { Schema, model } from 'mongoose';

// fase -> sub-fases -> itens (checklist)
const itemSchema = new Schema({ t: { type: String, default: '' }, d: { type: Number, default: 0 } }, { _id: false });
const subSchema = new Schema({ t: { type: String, default: '' }, i: { type: [itemSchema], default: () => [] } }, { _id: false });
const phaseSchema = new Schema(
  {
    num: { type: String, default: '' },   // ← ADICIONE
    t: { type: String, default: '' }, // título
    w: { type: String, default: '' }, // duração
    o: { type: Number, default: 0 }, // aberta?
    s: { type: [subSchema], default: () => [] },
  },
  { _id: false },
);

const roadmapSchema = new Schema(
  {
    key: { type: String, default: 'default', unique: true },
    rm: { type: [phaseSchema], default: () => [] },
  },
  { timestamps: true, minimize: false },
);

export const Roadmap = model('Roadmap', roadmapSchema);
