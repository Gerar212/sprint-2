import { Router } from 'express';
export const categoryRoutes = Router();
categoryRoutes.get('/', (_req, res) => res.json([]));
