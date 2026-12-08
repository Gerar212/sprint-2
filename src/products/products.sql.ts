export const productQueries = {
  findAll: `
    SELECT p.*, c.name AS category_name
    FROM products p
    JOIN categories c ON c.id = p.category_id
    WHERE p.active = true
    ORDER BY p.id
    LIMIT $1 OFFSET $2
  `,
  findById: 'SELECT p.*, c.name AS category_name FROM products p JOIN categories c ON c.id = p.category_id WHERE p.id = $1',
  create: `
    INSERT INTO products (category_id, name, description, price, sku)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *
  `,
  update: `
    UPDATE products
    SET category_id = COALESCE($2, category_id),
        name = COALESCE($3, name),
        description = COALESCE($4, description),
        price = COALESCE($5, price),
        sku = COALESCE($6, sku),
        updated_at = NOW()
    WHERE id = $1
    RETURNING *
  `,
  remove: 'UPDATE products SET active = false, updated_at = NOW() WHERE id = $1 RETURNING *',
};
