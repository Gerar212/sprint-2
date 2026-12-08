import { Router } from 'express';
export const customerRoutes = Router();
customerRoutes.get('/', (_req, res) => res.json([]));
