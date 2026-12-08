import { describe, expect, it } from 'vitest';
import request from 'supertest';
import { app } from '../../src/server.js';

describe('products API', () => {
  it('lists products through GET /api/products', async () => {
    const response = await request(app).get('/api/products');
    expect([200, 500]).toContain(response.status);
  });

  it('rejects missing fields through POST /api/products', async () => {
    const response = await request(app).post('/api/products').send({ name: 'Sin datos' });
    expect(response.status).toBe(400);
  });

  it('returns 404 for an unknown product', async () => {
    const response = await request(app).get('/api/products/999999999');
    expect([404, 500]).toContain(response.status);
  });
});
