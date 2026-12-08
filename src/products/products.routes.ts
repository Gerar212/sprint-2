import { Router } from 'express';
import pg from 'pg';
import { PRODUCT_SQL } from './products.sql.js';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
export const productRoutes = Router();

productRoutes.get('/', async (req, res) => {
  const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 100);
  const offset = Math.max(Number(req.query.offset) || 0, 0);
  const result = await pool.query(PRODUCT_SQL.list, [limit, offset]);
  res.json(result.rows);
});

productRoutes.get('/:id', async (req, res) => {
  const result = await pool.query(PRODUCT_SQL.getById, [req.params.id]);
  if (!result.rows[0]) return res.status(404).json({ error: 'Product not found' });
  res.json(result.rows[0]);
});

productRoutes.post('/', async (req, res) => {
  const { categoryId, name, description, price, sku, active } = req.body;
  const result = await pool.query(PRODUCT_SQL.create, [categoryId, name, description ?? null, price, sku, active]);
  res.status(201).json(result.rows[0]);
});

productRoutes.put('/:id', async (req, res) => {
  const { categoryId, name, description, price, sku, active } = req.body;
  const result = await pool.query(PRODUCT_SQL.update, [req.params.id, categoryId, name, description, price, sku, active]);
  if (!result.rows[0]) return res.status(404).json({ error: 'Product not found' });
  res.json(result.rows[0]);
});

productRoutes.delete('/:id', async (req, res) => {
  const result = await pool.query(PRODUCT_SQL.remove, [req.params.id]);
  if (!result.rows[0]) return res.status(404).json({ error: 'Product not found' });
  res.status(204).send();
});
