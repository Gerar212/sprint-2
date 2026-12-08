import { Router } from 'express';
import { getPool } from '../database.js';
import { productQueries } from './products.sql.js';

export const productRoutes = Router();

productRoutes.get('/', async (request, response) => {
  const page = Math.max(1, Number(request.query.page ?? 1));
  const limit = Math.min(100, Math.max(1, Number(request.query.limit ?? 20)));
  const offset = (page - 1) * limit;
  const result = await getPool().query(productQueries.findAll, [limit, offset]);
  response.json({ data: result.rows, page, limit });
});

productRoutes.get('/:id', async (request, response) => {
  const result = await getPool().query(productQueries.findById, [request.params.id]);
  if (!result.rows[0]) return response.status(404).json({ error: 'Producto no encontrado' });
  return response.json(result.rows[0]);
});

productRoutes.post('/', async (request, response) => {
  const { category_id, name, description = null, price, sku = null } = request.body;
  if (!category_id || !name || price === undefined) {
    return response.status(400).json({ error: 'category_id, name y price son requeridos' });
  }
  try {
    const result = await getPool().query(productQueries.create, [category_id, name, description, price, sku]);
    return response.status(201).json(result.rows[0]);
  } catch (error) {
    return response.status(409).json({ error: 'Producto duplicado o categoría inválida' });
  }
});

productRoutes.put('/:id', async (request, response) => {
  const { category_id = null, name = null, description = null, price = null, sku = null } = request.body;
  const result = await getPool().query(productQueries.update, [request.params.id, category_id, name, description, price, sku]);
  if (!result.rows[0]) return response.status(404).json({ error: 'Producto no encontrado' });
  return response.json(result.rows[0]);
});

productRoutes.delete('/:id', async (request, response) => {
  const result = await getPool().query(productQueries.remove, [request.params.id]);
  if (!result.rows[0]) return response.status(404).json({ error: 'Producto no encontrado' });
  return response.status(204).send();
});
