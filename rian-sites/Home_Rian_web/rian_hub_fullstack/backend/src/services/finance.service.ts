import { QueryResult } from 'pg';
import { ColType, ENTITIES, Entity, SETTINGS_SQL, createTableSql } from '../models/finance.model';
import { HttpError } from '../utils/http';
import { pool } from '../utils/pg';

type Row = Record<string, unknown>;
type Q = (text: string, params?: unknown[]) => Promise<QueryResult>;
const q: Q = (text, params) => pool.query(text, params);

const MAX_ROWS = 2000;

/* ---------- helpers ---------- */
function getEntity(slug: string): Entity {
  if (!Object.prototype.hasOwnProperty.call(ENTITIES, slug)) throw new HttpError(404, 'Entidade desconhecida');
  return ENTITIES[slug];
}

const colList = (e: Entity) => ['id', ...Object.keys(e.cols).map((c) => `"${c}"`)].join(', ');

function coerce(t: ColType, v: unknown): unknown {
  if (t === 'num') {
    const n = Number(v);
    return Number.isFinite(n) ? n : 0;
  }
  if (t === 'bool') return v === true || v === 'true';
  return v == null ? '' : String(v).slice(0, 500);
}

/** Só aceita colunas da whitelist. partial=true (UPDATE) ignora campos ausentes. */
function pick(e: Entity, body: unknown, partial: boolean): Row {
  const src = (body && typeof body === 'object' ? body : {}) as Row;
  const out: Row = {};
  for (const [c, t] of Object.entries(e.cols)) {
    if (src[c] !== undefined) out[c] = coerce(t, src[c]);
    else if (!partial) out[c] = coerce(t, undefined);
  }
  return out;
}

async function insertRow(db: Q, e: Entity, vals: Row): Promise<Row> {
  const names = Object.keys(vals);
  const cols = names.map((n) => `"${n}"`).join(', ');
  const params = names.map((_, i) => `$${i + 1}`).join(', ');
  const r = await db(
    `INSERT INTO ${e.table} (${cols}) VALUES (${params}) RETURNING ${colList(e)}`,
    names.map((n) => vals[n]),
  );
  return r.rows[0];
}

async function getSetting<T>(key: string, fallback: T): Promise<T> {
  const r = await q('SELECT value FROM fin_settings WHERE key = $1', [key]);
  return r.rows[0] ? (r.rows[0].value as T) : fallback;
}

const setSetting = (db: Q, key: string, value: unknown) =>
  db(
    `INSERT INTO fin_settings (key, value) VALUES ($1, $2::jsonb)
     ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`,
    [key, JSON.stringify(value)],
  );

function parseSalario(v: unknown): number {
  const n = Number(v);
  if (!Number.isFinite(n) || n < 0) throw new HttpError(400, 'Salário inválido');
  return n;
}

/* ---------- schema ---------- */
export async function initFinanceSchema(): Promise<void> {
  await q(SETTINGS_SQL);
  for (const e of Object.values(ENTITIES)) await q(createTableSql(e));
  console.log('[pg] tabelas de finanças ok');
}

/* ---------- CRUD ---------- */
export async function list(slug: string): Promise<Row[]> {
  const e = getEntity(slug);
  return (await q(`SELECT ${colList(e)} FROM ${e.table} ORDER BY id`)).rows;
}

export async function create(slug: string, body: unknown): Promise<Row> {
  const e = getEntity(slug);
  return insertRow(q, e, pick(e, body, false));
}

export async function update(slug: string, id: number, body: unknown): Promise<Row> {
  const e = getEntity(slug);
  const vals = pick(e, body, true);
  const names = Object.keys(vals);
  if (!names.length) throw new HttpError(400, 'Nenhum campo válido enviado');
  const sets = names.map((n, i) => `"${n}" = $${i + 1}`).join(', ');
  const r = await q(
    `UPDATE ${e.table} SET ${sets}, updated_at = now() WHERE id = $${names.length + 1} RETURNING ${colList(e)}`,
    [...names.map((n) => vals[n]), id],
  );
  if (!r.rows[0]) throw new HttpError(404, 'Registro não encontrado');
  return r.rows[0];
}

export async function remove(slug: string, id: number): Promise<void> {
  const e = getEntity(slug);
  const r = await q(`DELETE FROM ${e.table} WHERE id = $1`, [id]);
  if (!r.rowCount) throw new HttpError(404, 'Registro não encontrado');
}

/* ---------- agregados ---------- */
export async function getBootstrap() {
  const slugs = Object.keys(ENTITIES);
  const [salario, seeded, ...lists] = await Promise.all([
    getSetting<number>('salario', 840),
    getSetting<boolean>('seeded', false),
    ...slugs.map((s) => list(s)),
  ]);
  return { salario, seeded, data: Object.fromEntries(slugs.map((s, i) => [s, lists[i]])) };
}

export async function setSalario(v: unknown): Promise<number> {
  const n = parseSalario(v);
  await setSetting(q, 'salario', n);
  return n;
}

/** Substitui TODOS os dados (seed inicial, reset e migração do localStorage antigo). */
export async function importAll(payload: { salario?: unknown; data?: Record<string, unknown> }) {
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
      for (const r of rows) await insertRow(tx, e, pick(e, r, false));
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
}
