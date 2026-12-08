import { describe, expect, it, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import pg from 'pg';
import { app } from '../../src/server.js';

const databaseUrl = process.env.DATABASE_URL;
const integration = databaseUrl ? describe : describe.skip;
const pool = databaseUrl ? new pg.Pool({ connectionString: databaseUrl }) : undefined;
let categoryId: number;
let productId: number;
const sku = `IT-${Date.now()}`;

integration('Products REST API (requires migrated PostgreSQL database)', () => {
  beforeAll(async () => {
    const category = await pool!.query("INSERT INTO categories (name) VALUES ($1) ON CONFLICT (name) DO UPDATE SET name = EXCLUDED.name RETURNING id", [`Integration ${Date.now()}`]);
    categoryId = Number(category.rows[0].id);
  });

  afterAll(async () => {
    if (productId) await pool!.query('DELETE FROM products WHERE id = $1', [productId]);
    if (categoryId) await pool!.query('DELETE FROM categories WHERE id = $1', [categoryId]);
    await pool?.end();
  });

  it('creates, lists, reads, updates and deletes a product', async () => {
    const created = await request(app).post('/api/products').send({ categoryId, name: `Integration ${sku}`, sku, price: 12.5 });
    expect(created.status).toBe(201);
    productId = Number(created.body.id);
    expect(created.body.sku).toBe(sku);

    const listed = await request(app).get('/api/products?limit=100').expect(200);
    expect(listed.body.some((product: { id: number }) => product.id === productId)).toBe(true);
    await request(app).get(`/api/products/${productId}`).expect(200);
    const updated = await request(app).put(`/api/products/${productId}`).send({ name: 'Updated integration product' }).expect(200);
    expect(updated.body.name).toBe('Updated integration product');
    await request(app).delete(`/api/products/${productId}`).expect(204);
    productId = 0;
    await request(app).get(`/api/products/${created.body.id}`).expect(404);
  });

  it('rejects invalid IDs and invalid create payloads', async () => {
    await request(app).get('/api/products/nope').expect(400);
    await request(app).post('/api/products').send({ name: 'Missing required data' }).expect(400);
  });
});
