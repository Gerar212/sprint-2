export const categoryQueries = {
  findAll: 'SELECT id, name, created_at FROM categories ORDER BY id',
  findById: 'SELECT id, name, created_at FROM categories WHERE id = $1',
} as const;
