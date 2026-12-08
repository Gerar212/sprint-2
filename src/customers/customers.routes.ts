import { Router } from 'express';
import { getPool } from '../database.js';
import { customerQueries } from './customers.sql.js';

export const customerRoutes = Router();

customerRoutes.get('/', async (_request, response) => {
  const result = await getPool().query(customerQueries.findAll);
  return response.json({ data: result.rows });
});

customerRoutes.get('/:id', async (request, response) => {
  const result = await getPool().query(customerQueries.findById, [request.params.id]);
  if (!result.rows[0]) return response.status(404).json({ error: 'Cliente no encontrado' });
  return response.json(result.rows[0]);
});
