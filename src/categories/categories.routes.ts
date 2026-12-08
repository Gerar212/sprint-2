import { Router } from 'express';
import { getPool } from '../database.js';
import { categoryQueries } from './categories.sql.js';

export const categoryRoutes = Router();

categoryRoutes.get('/', async (_request, response) => {
  const result = await getPool().query(categoryQueries.findAll);
  return response.json({ data: result.rows });
});

categoryRoutes.get('/:id', async (request, response) => {
  const result = await getPool().query(categoryQueries.findById, [request.params.id]);
  if (!result.rows[0]) return response.status(404).json({ error: 'Categoría no encontrada' });
  return response.json(result.rows[0]);
});
