import { RoutineState } from '../models/RoutineState.model';
import { HttpError } from '../utils/http';
import { hasUnsafeKeys } from '../utils/sanitize';

const FIELDS = ['L', 'k', 'h', 'rev', 'n', 'd21', 'th'] as const;
const PROJECTION = { _id: 0, __v: 0, key: 0, createdAt: 0, updatedAt: 0 };

export const getRoutine = () => RoutineState.findOne({ key: 'default' }, PROJECTION).lean();

export async function saveRoutine(body: Record<string, unknown>) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new HttpError(400, 'Corpo inválido');
  if (hasUnsafeKeys(body)) throw new HttpError(400, 'Chaves inválidas (não use "$" nem "." em nomes de chave)');

  const $set: Record<string, unknown> = {};
  for (const f of FIELDS) if (body[f] !== undefined) $set[f] = body[f];
  if (!Object.keys($set).length) throw new HttpError(400, 'Nenhum campo válido enviado');

  return RoutineState.findOneAndUpdate(
    { key: 'default' },
    { $set },
    { upsert: true, new: true, setDefaultsOnInsert: true, projection: PROJECTION },
  ).lean();
}
