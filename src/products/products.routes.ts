import { Router } from 'express';
import pg from 'pg';
import { PRODUCT_SQL } from './products.sql.js';
import type { CreateProductInput, UpdateProductInput } from './products.model.js';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
export const productRoutes = Router();
const validId = (id: string): boolean => /^\\d+$/.test(id) && Number(id) > 0;

productRoutes.get('/', async (req, res, next) => {
  try {
    const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 100);
    const offset = Math.max(Number(req.query.offset) || 0, 0);
    const result = await pool.query(PRODUCT_SQL.list, [limit, offset]);
    res.json(result.rows);
  } catch (error) { next(error); }
});

productRoutes.get('/:id', async (req, res, next) => {
  if (!validId(req.params.id)) return res.status(400).json({ error: 'Invalid product id' });
  try {
    const result = await pool.query(PRODUCT_SQL.getById, [req.params.id]);
    if (!result.rows[0]) return res.status(404).json({ error: 'Product not found' });
    res.json(result.rows[0]);
  } catch (error) { next(error); }
});

productRoutes.post('/', async (req, res, next) => {
  const input = req.body as CreateProductInput;
  if (!Number.isInteger(input.categoryId) || typeof input.name !== 'string' || !input.name.trim() || typeof input.sku !== 'string' || !input.sku.trim() || !Number.isFinite(input.price) || input.price < 0) return res.status(400).json({ error: 'categoryId, name, sku and a non-negative price are required' });
  try {
    const result = await pool.query(PRODUCT_SQL.create, [input.categoryId, input.name.trim(), input.description ?? null, input.price, input.sku.trim(), input.active ?? true]);
    res.status(201).json(result.rows[0]);
  } catch (error) { next(error); }
});

productRoutes.put('/:id', async (req, res, next) => {
  if (!validId(req.params.id)) return res.status(400).json({ error: 'Invalid product id' });
  const input = req.body as UpdateProductInput;
  if (input.price !== undefined && (!Number.isFinite(input.price) || input.price < 0)) return res.status(400).json({ error: 'price must be non-negative' });
  try {
    const result = await pool.query(PRODUCT_SQL.update, [req.params.id, input.categoryId ?? null, input.name?.trim() ?? null, input.description ?? null, input.price ?? null, input.sku?.trim() ?? null, input.active ?? null]);
    if (!result.rows[0]) return res.status(404).json({ error: 'Product not found' });
    res.json(result.rows[0]);
  } catch (error) { next(error); }
});

productRoutes.delete('/:id', async (req, res, next) => {
  if (!validId(req.params.id)) return res.status(400).json({ error: 'Invalid product id' });
  try {
    const result = await pool.query(PRODUCT_SQL.remove, [req.params.id]);
    if (!result.rows[0]) return res.status(404).json({ error: 'Product not found' });
    res.status(204).send();
  } catch (error) { next(error); }
});
