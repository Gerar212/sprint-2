# Sprint 2 · Corrección H10

La migración PostgreSQL fue corregida para eliminar sintaxis inválida y mantener las claves foráneas y restricciones.

Antes de integrar:

1. Ejecutar `npm ci`.
2. Ejecutar `npm run migrate` con una base PostgreSQL disponible.
3. Ejecutar `npm run seed`.
4. Verificar `SELECT COUNT(*) AS products FROM products;` devuelve `10000`.
