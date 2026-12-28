import { ColType, ENTITIES, Entity } from '../models/finance.models';
import { HttpError } from './HttpError';
import { hasUnsafeKeys } from './sanitize';

type Row = Record<string, unknown>;

/* ---------- genéricos ---------- */
export const parseId = (v: string): number => {
  const n = Number(v);
  if (!Number.isInteger(n) || n <= 0) throw new HttpError(400, 'ID inválido');
  return n;
};

/* ---------- Rotina (MongoDB) ---------- */
const ROUTINE_FIELDS = ['L', 'k', 'h', 'rev', 'n', 'd21', 'th'] as const;

/** Valida o corpo e devolve só os campos permitidos. */
export function validateRoutineBody(body: unknown): Row {
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new HttpError(400, 'Corpo inválido');
  if (hasUnsafeKeys(body)) throw new HttpError(400, 'Chaves inválidas (não use "$" nem "." em nomes de chave)');
  const src = body as Row;
  const out: Row = {};
  for (const f of ROUTINE_FIELDS) if (src[f] !== undefined) out[f] = src[f];
  if (!Object.keys(out).length) throw new HttpError(400, 'Nenhum campo válido enviado');
  return out;
}

/* ---------- Roadmap (MongoDB) ---------- */
export function validateRoadmapBody(body: unknown): unknown[] {
  const rm = (body as { rm?: unknown } | null)?.rm;
  if (!Array.isArray(rm)) throw new HttpError(400, 'Esperado { rm: [...] }');
  if (rm.length > 200) throw new HttpError(400, 'Fases demais');
  return rm;
}

/* ---------- Finanças (Postgres) ---------- */
export function resolveEntity(slug: string): Entity {
  if (!Object.prototype.hasOwnProperty.call(ENTITIES, slug)) throw new HttpError(404, 'Entidade desconhecida');
  return ENTITIES[slug];
}

export function parseSalario(v: unknown): number {
  const n = Number(v);
  if (!Number.isFinite(n) || n < 0) throw new HttpError(400, 'Salário inválido');
  return n;
}

function coerce(t: ColType, v: unknown): unknown {
  if (t === 'num') {
    const n = Number(v);
    return Number.isFinite(n) ? n : 0;
  }
  if (t === 'bool') return v === true || v === 'true';
  return v == null ? '' : String(v).slice(0, 500);
}


/** ---------- Hobbies (MongoDB) ---------- */
export const validateHobbiesBody = (body: unknown) => {
  if (!body || typeof body !== 'object' || !Array.isArray((body as any).hobbies)) {
    throw new HttpError(400, 'Payload inválido: esperado { hobbies: [] }')
  }
  return (body as any).hobbies
}

/** Só aceita colunas da whitelist do model. partial=true (UPDATE) ignora campos ausentes. */
export function pickColumns(e: Entity, body: unknown, partial: boolean): Row {
  const src = (body && typeof body === 'object' ? body : {}) as Row;
  const out: Row = {};
  for (const [c, t] of Object.entries(e.cols)) {
    if (src[c] !== undefined) out[c] = coerce(t, src[c]);
    else if (!partial) out[c] = coerce(t, undefined);
  }
  return out;
}
