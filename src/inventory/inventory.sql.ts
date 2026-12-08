export const inventoryQueries = {
  findAll: 'SELECT id, product_id, quantity, updated_at FROM inventory ORDER BY product_id',
  findByProductId: 'SELECT id, product_id, quantity, updated_at FROM inventory WHERE product_id = $1',
} as const;
