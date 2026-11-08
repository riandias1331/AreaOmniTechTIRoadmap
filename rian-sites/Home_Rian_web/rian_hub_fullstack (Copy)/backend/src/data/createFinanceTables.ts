import pool from '../config/db';
import { ENTITIES, SETTINGS_SQL, createTableSql } from '../models/finance.models';

// Cria as tabelas de finanças no Neon, se ainda não existirem.
const createFinanceTables = async (): Promise<void> => {
  await pool.query(SETTINGS_SQL);
  for (const e of Object.values(ENTITIES)) await pool.query(createTableSql(e));
  console.log('✅ Tabelas de finanças ok');
};

export default createFinanceTables;
