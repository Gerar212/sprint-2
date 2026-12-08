# PRD — Catálogo y ventas

## Propósito
API de catálogo con persistencia propia en PostgreSQL, gestión de existencias, clientes y ventas.

## Modelo entidad-relación

```mermaid
erDiagram
  CATEGORIES ||--o{ PRODUCTS : categoriza
  PRODUCTS ||--o| INVENTORY : tiene
  CUSTOMERS ||--o{ SALES : realiza
  SALES ||--|{ SALE_ITEMS : contiene
  PRODUCTS ||--o{ SALE_ITEMS : vendido_en
  PRODUCTS ||--o{ PRODUCT_TAGS : etiquetado
  TAGS ||--o{ PRODUCT_TAGS : clasifica

  CATEGORIES { bigint id PK; varchar name UK }
  PRODUCTS { bigint id PK; bigint category_id FK; varchar name UK; numeric price; varchar sku UK }
  INVENTORY { bigint id PK; bigint product_id FK_UK; integer quantity }
  CUSTOMERS { bigint id PK; varchar name; varchar email UK }
  SALES { bigint id PK; bigint customer_id FK; varchar status; numeric total }
  SALE_ITEMS { bigint id PK; bigint sale_id FK; bigint product_id FK; integer quantity; numeric unit_price }
  TAGS { bigint id PK; varchar name UK }
  PRODUCT_TAGS { bigint product_id PK_FK; bigint tag_id PK_FK }
```

El vínculo muchos-a-muchos entre productos y etiquetas se implementa mediante `product_tags`, con clave primaria compuesta `(product_id, tag_id)`. La migración `db/migrations/002_product_catalog.sql` incluye claves primarias/foráneas y restricciones `NOT NULL`, `UNIQUE` y `CHECK`.
