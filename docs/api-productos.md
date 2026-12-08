# Sprint 2 · API REST de productos

## Ejecución

1. Instalar dependencias: `npm ci`
2. Crear `.env` desde `dotenv.example`
3. Ejecutar migración: `npm run migrate`
4. Cargar datos: `npm run seed`
5. Iniciar API: `npm run dev`

## Endpoints

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/products?limit=20&offset=0` | Lista productos paginados |
| GET | `/api/products/:id` | Obtiene un producto |
| POST | `/api/products` | Crea un producto |
| PUT | `/api/products/:id` | Actualiza un producto |
| DELETE | `/api/products/:id` | Elimina un producto |

Todas las consultas SQL de la rama usan parámetros posicionales de PostgreSQL; las entradas no se interpolan directamente.
