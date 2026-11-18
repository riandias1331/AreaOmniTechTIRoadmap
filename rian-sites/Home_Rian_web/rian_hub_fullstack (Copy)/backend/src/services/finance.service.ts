import { QueryResult } from 'pg';
import pool from '../config/db';
import { ENTITIES, Entity } from '../models/finance.models';
import { HttpError } from '../utils/HttpError';
import { parseSalario, pickColumns, resolveEntity } from '../utils/validator';

type Row = Record<string, unknown>;
type Q = (text: string, params?: unknown[]) => Promise<QueryResult>;
const q: Q = (text, params) => pool.query(text, params);

const MAX_ROWS = 2000;
const colList = (e: Entity) => ['id', ...Object.keys(e.cols).map((c) => `"${c}"`)].join(', ');

const insertRow = async (db: Q, e: Entity, vals: Row): Promise<Row> => {
  const names = Object.keys(vals);
  const cols = names.map((n) => `"${n}"`).join(', ');
  const params = names.map((_, i) => `$${i + 1}`).join(', ');
  const r = await db(
    `INSERT INTO ${e.table} (${cols}) VALUES (${params}) RETURNING ${colList(e)}`,
    names.map((n) => vals[n]),
  );
  return r.rows[0];
};

const getSetting = async <T>(key: string, fallback: T): Promise<T> => {
  const r = await q('SELECT value FROM fin_settings WHERE key = $1', [key]);
  return r.rows[0] ? (r.rows[0].value as T) : fallback;
};

const setSetting = (db: Q, key: string, value: unknown) =>
  db(
    `INSERT INTO fin_settings (key, value) VALUES ($1, $2::jsonb)
     ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`,
    [key, JSON.stringify(value)],
  );

/* ---------- CRUD ---------- */
export const list = async (slug: string): Promise<Row[]> => {
  const e = resolveEntity(slug);
  return (await q(`SELECT ${colList(e)} FROM ${e.table} ORDER BY id`)).rows;
};

export const create = async (slug: string, body: unknown): Promise<Row> => {
  const e = resolveEntity(slug);
  return insertRow(q, e, pickColumns(e, body, false));
};

export const update = async (slug: string, id: number, body: unknown): Promise<Row> => {
  const e = resolveEntity(slug);
  const vals = pickColumns(e, body, true);
  const names = Object.keys(vals);
  if (!names.length) throw new HttpError(400, 'Nenhum campo válido enviado');
  const sets = names.map((n, i) => `"${n}" = $${i + 1}`).join(', ');
  const r = await q(
    `UPDATE ${e.table} SET ${sets}, updated_at = now() WHERE id = $${names.length + 1} RETURNING ${colList(e)}`,
    [...names.map((n) => vals[n]), id],
  );
  if (!r.rows[0]) throw new HttpError(404, 'Registro não encontrado');
  return r.rows[0];
};

export const remove = async (slug: string, id: number): Promise<void> => {
  const e = resolveEntity(slug);
  const r = await q(`DELETE FROM ${e.table} WHERE id = $1`, [id]);
  if (!r.rowCount) throw new HttpError(404, 'Registro não encontrado');
};

/* ---------- agregados ---------- */
export const getBootstrap = async () => {
  const slugs = Object.keys(ENTITIES);
  const [salario, seeded, ...lists] = await Promise.all([
    getSetting<number>('salario', 840),
    getSetting<boolean>('seeded', false),
    ...slugs.map((s) => list(s)),
  ]);
  return { salario, seeded, data: Object.fromEntries(slugs.map((s, i) => [s, lists[i]])) };
};

export const setSalario = async (v: unknown): Promise<number> => {
  const n = parseSalario(v);
  await setSetting(q, 'salario', n);
  return n;
};

/** Substitui TODOS os dados (seed inicial, reset e migração do localStorage antigo). */
export const importAll = async (payload: { salario?: unknown; data?: Record<string, unknown> }) => {
  if (!payload || typeof payload.data !== 'object' || payload.data === null) {
    throw new HttpError(400, 'Payload inválido: esperado { salario, data }');
  }
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const tx: Q = (text, params) => client.query(text, params);
    for (const [slug, e] of Object.entries(ENTITIES)) {
      const rows = payload.data[slug];
      if (rows === undefined) continue;
      if (!Array.isArray(rows) || rows.length > MAX_ROWS) throw new HttpError(400, `Dados inválidos em "${slug}"`);
      await tx(`TRUNCATE ${e.table} RESTART IDENTITY`);
      for (const r of rows) await insertRow(tx, e, pickColumns(e, r, false));
    }
    if (payload.salario !== undefined) await setSetting(tx, 'salario', parseSalario(payload.salario));
    await setSetting(tx, 'seeded', true);
    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
  return getBootstrap();
};


/* ---------- planilha anual ---------- */
const PL_KEY = 'planilha';

export const getPlanilha = async () => {
  const v = await getSetting<unknown>(PL_KEY, null);
  return v; // null = ainda não existe, front cai no padrão
};

export const setPlanilha = async (payload: unknown) => {
  if (payload === null || typeof payload !== 'object') {
    throw new HttpError(400, 'Payload inválido: esperado objeto da planilha');
  }
  await setSetting(q, PL_KEY, payload);
  return payload;
};