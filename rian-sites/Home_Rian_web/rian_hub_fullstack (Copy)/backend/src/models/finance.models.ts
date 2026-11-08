export type ColType = 'text' | 'num' | 'bool';
export interface Entity {
  table: string;
  cols: Record<string, ColType>;
}

const nums = (list: string[]): Record<string, ColType> => Object.fromEntries(list.map((m) => [m, 'num' as ColType]));
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

/** slug da rota -> tabela + colunas (única fonte de verdade; nomes de colunas nunca vêm do cliente). */
export const ENTITIES: Record<string, Entity> = {
  'fixos-meta': { table: 'fin_fixos_meta', cols: { despesa: 'text', valor: 'num', status: 'text', obs: 'text' } },
  'fixos-atual': { table: 'fin_fixos_atual', cols: { despesa: 'text', valor: 'num', status: 'text', obs: 'text' } },
  'cartoes-limite': { table: 'fin_cartoes_limite', cols: { cartao: 'text', limite: 'num', gasto: 'num', status: 'text' } },
  'parcelas-futuras': {
    table: 'fin_parcelas_futuras',
    cols: { cartao: 'text', ...nums(['jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']) },
  },
  investimentos: { table: 'fin_investimentos', cols: { nome: 'text', valor: 'num', prioridade: 'text', meta: 'text' } },
  metas: { table: 'fin_metas', cols: { nome: 'text', valor: 'num', concluido: 'bool' } },
  lazer: { table: 'fin_lazer', cols: { categoria: 'text', valor: 'num', obs: 'text' } },
  aportes: { table: 'fin_aportes', cols: { investimento: 'text', ...nums(MESES) } },
  dividas: { table: 'fin_dividas', cols: { item: 'text', total: 'num', pago: 'num', status: 'text', obs: 'text' } },
  desejos: {
    table: 'fin_desejos',
    cols: { item: 'text', valor: 'num', comprado: 'bool', categoria: 'text', obs: 'text', prioridade: 'text' },
  },
};

const SQL_TYPE: Record<ColType, string> = {
  text: "TEXT NOT NULL DEFAULT ''",
  num: 'NUMERIC(14,2) NOT NULL DEFAULT 0',
  bool: 'BOOLEAN NOT NULL DEFAULT false',
};

export const createTableSql = (e: Entity): string => {
  const cols = Object.entries(e.cols)
    .map(([name, t]) => `"${name}" ${SQL_TYPE[t]}`)
    .join(',\n  ');
  return `CREATE TABLE IF NOT EXISTS ${e.table} (
  id SERIAL PRIMARY KEY,
  ${cols},
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);`;
};

export const SETTINGS_SQL = `CREATE TABLE IF NOT EXISTS fin_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL
);`;
