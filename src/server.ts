import 'dotenv/config';
import express from 'express';
import { productRoutes } from './products/products.routes.js';

export const app = express();
app.use(express.json());

if (process.env.NODE_ENV !== 'production') {
  app.use((request, _response, next) => {
    console.debug(`[${request.method}] ${request.url}`);
    next();
  });
}

app.use('/api/products', productRoutes);

if (process.env.NODE_ENV !== 'test') {
  const port = Number(process.env.PORT ?? 3000);
  app.listen(port, () => console.debug(`API listening on port ${port}`));
}
