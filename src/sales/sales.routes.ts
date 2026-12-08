import { Router } from 'express';
import { getPool } from '../database.js';
import { saleQueries } from './sales.sql.js';

export const saleRoutes = Router();

saleRoutes.get('/', async (_request, response) => {
  const result = await getPool().query(saleQueries.findAll);
  return response.json({ data: result.rows });
});

saleRoutes.get('/:id', async (request, response) => {
  const result = await getPool().query(saleQueries.findById, [request.params.id]);
  if (!result.rows[0]) return response.status(404).json({ error: 'Venta no encontrada' });
  return response.json(result.rows[0]);
});
