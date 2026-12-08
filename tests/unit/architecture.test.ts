import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync } from 'node:fs';

const features = ['categories', 'customers', 'inventory', 'products', 'sales'] as const;
const featureFiles = ['model', 'sql', 'routes', 'page'] as const;

describe('Screaming architecture', () => {
  it('organizes source code by product feature', () => {
    const folders = readdirSync('src', { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name);

    for (const feature of features) {
      expect(folders, `missing src/${feature}`).toContain(feature);
    }
  });

  it('keeps model, SQL, routes and screen metadata inside each feature', () => {
    for (const feature of features) {
      for (const file of featureFiles) {
        expect(existsSync(`src/${feature}/${feature}.${file}.ts`), `missing ${feature}.${file}.ts`)
          .toBe(true);
      }
    }
  });

  it('does not introduce technical-layer directories under src', () => {
    const folders = readdirSync('src', { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name);

    for (const forbidden of ['controllers', 'models', 'services']) {
      expect(folders).not.toContain(forbidden);
    }
  });
});
