import { Router } from 'express';
export const saleRoutes = Router();
saleRoutes.get('/', (_req, res) => res.json([]));
