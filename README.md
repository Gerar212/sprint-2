# Sprint 2 API

## Requisitos

- Node.js 20+
- PostgreSQL 15+

## Configuración

```bash
cp dotenv.example .env
npm install
npm run migrate
npm run seed
npm run dev
```

La API queda disponible en `http://localhost:3000`.

## Endpoints

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/products?page=1&limit=20` | Lista productos activos |
| GET | `/api/products/:id` | Obtiene un producto |
| POST | `/api/products` | Crea un producto |
| PUT | `/api/products/:id` | Actualiza un producto |
| DELETE | `/api/products/:id` | Baja lógica de un producto |

Ejemplo:

```bash
curl -X POST http://localhost:3000/api/products \
  -H 'Content-Type: application/json' \
  -d '{"category_id":1,"name":"Teclado","description":"Teclado USB","price":29.99,"sku":"KEY-001"}'
```
