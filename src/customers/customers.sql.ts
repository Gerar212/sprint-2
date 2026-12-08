export const customerQueries = {
  findAll: 'SELECT id, name, email, created_at FROM customers ORDER BY id',
  findById: 'SELECT id, name, email, created_at FROM customers WHERE id = $1',
} as const;
