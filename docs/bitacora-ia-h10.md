# Bitácora de IA — H10.1–H10.3

- Se contrastó la migración PostgreSQL con el modelo y los requisitos de integridad.
- Se documentaron las ocho tablas del catálogo, inventario, clientes y ventas en el PRD con un diagrama ER Mermaid.
- Se señaló explícitamente la relación muchos-a-muchos Productos–Etiquetas mediante `product_tags`.
- La carga de datos de prueba usa `generate_series(1, 10000)` para insertar 10.000 productos.
- Validación local de migración/seed requiere PostgreSQL y `DATABASE_URL`; confirmar ejecución en CI o entorno con DB.
