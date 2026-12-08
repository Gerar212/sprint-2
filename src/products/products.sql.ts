export const PRODUCT_SQL = {
  list: 'SELECT id, category_id AS "categoryId", name, description, price, sku, active, created_at AS "createdAt" FROM products ORDER BY id LIMIT $1 OFFSET $2',
  getById: 'SELECT id, category_id AS "categoryId", name, description, price, sku, active, created_at AS "createdAt" FROM products WHERE id = $1',
  create: 'INSERT INTO products (category_id, name, description, price, sku, active) VALUES ($1, $2, $3, $4, $5, COALESCE($6, true)) RETURNING id, category_id AS "categoryId", name, description, price, sku, active, created_at AS "createdAt"',
  update: 'UPDATE products SET category_id = COALESCE($2, category_id), name = COALESCE($3, name), description = COALESCE($4, description), price = COALESCE($5, price), sku = COALESCE($6, sku), active = COALESCE($7, active), updated_at = NOW() WHERE id = $1 RETURNING id, category_id AS "categoryId", name, description, price, sku, active, created_at AS "createdAt"',
  remove: 'DELETE FROM products WHERE id = $1 RETURNING id'
};
