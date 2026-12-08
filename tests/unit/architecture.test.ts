import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync } from 'node:fs';

describe('Screaming architecture', () => {
  it('uses feature folders under src', () => {
    const folders = readdirSync('src', { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name);
    expect(folders.length).toBeGreaterThanOrEqual(3);
    expect(folders).toContain('products');
  });

  it('each feature has model, sql and routes files', () => {
    for (const feature of ['products', 'categories', 'sales', 'customers', 'inventory']) {
      expect(existsSync(`src/${feature}/${feature}.model.ts`)).toBe(true);
      expect(existsSync(`src/${feature}/${feature}.sql.ts`)).toBe(true);
      expect(existsSync(`src/${feature}/${feature}.routes.ts`)).toBe(true);
    }
  });

  it('does not contain forbidden technical folders', () => {
    const folders = readdirSync('src', { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name);
    for (const folder of ['controllers', 'models', 'services']) expect(folders).not.toContain(folder);
  });
});
