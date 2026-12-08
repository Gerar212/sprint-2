import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

export interface PageResult<T> {
  items: T[];
  page: number;
  limit: number;
}

export function getPool(): pg.Pool {
  return pool;
}

export async function checkDatabase(): Promise<boolean> {
  await pool.query('SELECT 1');
  return true;
}
