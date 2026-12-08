# Arquitectura

El código de `src/` se organiza por capacidades del producto (**Screaming Architecture**), no por capas técnicas. Cada funcionalidad reúne sus tipos (`*.model.ts`), consultas PostgreSQL (`*.sql.ts`), endpoints (`*.routes.ts`) y metadatos de presentación (`*.page.ts`).

```text
src/
  categories/
    categories.model.ts
    categories.sql.ts
    categories.routes.ts
    categories.page.ts
  customers/
    customers.model.ts
    customers.sql.ts
    customers.routes.ts
    customers.page.ts
  inventory/
    inventory.model.ts
    inventory.sql.ts
    inventory.routes.ts
    inventory.page.ts
  products/
    products.model.ts
    products.sql.ts
    products.routes.ts
    products.page.ts
  sales/
    sales.model.ts
    sales.sql.ts
    sales.routes.ts
    sales.page.ts
  database.ts
```

`database.ts` es infraestructura transversal compartida por las funcionalidades. No se crean directorios globales `controllers/`, `models/` ni `services/`: la lógica propia de cada capacidad permanece dentro de su carpeta. Las rutas de productos se montan en `/api/products`; las demás capacidades pueden exponer sus rutas desde sus módulos sin mover su implementación a una capa técnica.
