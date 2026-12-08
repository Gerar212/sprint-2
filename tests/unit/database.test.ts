import { describe, expect, it } from 'vitest';
import fs from 'node:fs/promises';

describe('database model', () => {
  it('contains the required tables', async () => {
    const sql = await fs.readFile('db/migrations/001_initial.sql', 'utf8');
    for (const table of ['categories', 'products', 'inventory', 'customers', 'sales', 'sale_items', 'tags', 'product_tags']) {
      expect(sql).toContain(`CREATE TABLE IF NOT EXISTS ${table}`);
    }
  });

  it('seed creates exactly 10000 products', async () => {
    const sql = await fs.readFile('db/seed.ts', 'utf8');
    expect(sql).toContain('generate_series(1, 10000)');
  });

  it('defines primary, foreign and unique constraints', async () => {
    const sql = await fs.readFile('db/migrations/001_initial.sql', 'utf8');
    expect(sql).toContain('PRIMARY KEY');
    expect(sql).toContain('REFERENCES');
    expect(sql).toContain('UNIQUE');
  });
});
