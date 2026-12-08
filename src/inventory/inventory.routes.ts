import { Router } from 'express';
import { getPool } from '../database.js';
import { inventoryQueries } from './inventory.sql.js';

export const inventoryRoutes = Router();

inventoryRoutes.get('/', async (_request, response) => {
  const result = await getPool().query(inventoryQueries.findAll);
  return response.json({ data: result.rows });
});

inventoryRoutes.get('/:productId', async (request, response) => {
  const result = await getPool().query(inventoryQueries.findByProductId, [request.params.productId]);
  if (!result.rows[0]) return response.status(404).json({ error: 'Inventario no encontrado' });
  return response.json(result.rows[0]);
});
