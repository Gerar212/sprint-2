import { Router } from 'express';
export const inventoryRoutes = Router();
inventoryRoutes.get('/', (_req, res) => res.json([]));
