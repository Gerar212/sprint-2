export const saleQueries = {
  findAll: 'SELECT id, customer_id, status, total, created_at FROM sales ORDER BY id DESC',
  findById: 'SELECT id, customer_id, status, total, created_at FROM sales WHERE id = $1',
} as const;
