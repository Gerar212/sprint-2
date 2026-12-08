import 'dotenv/config';
import pg from 'pg';

const { Pool } = pg;
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function main(): Promise<void> {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query(`
      INSERT INTO categories (name)
      VALUES ('Electrónica'), ('Hogar'), ('Deportes'), ('Libros'), ('Juguetes')
      ON CONFLICT (name) DO NOTHING
    `);
    await client.query(`
      INSERT INTO tags (name)
      VALUES ('nuevo'), ('oferta'), ('popular'), ('básico'), ('premium')
      ON CONFLICT (name) DO NOTHING
    `);
    await client.query(`
      INSERT INTO products (category_id, name, description, price, sku)
      SELECT categories.id,
             'Producto ' || lpad(series.i::text, 5, '0'),
             'Producto de prueba número ' || series.i,
             (10 + ((series.i * 37) % 990))::numeric(12,2),
             'SKU-' || lpad(series.i::text, 6, '0')
      FROM generate_series(1, 10000) AS series(i)
      CROSS JOIN LATERAL (
        SELECT id FROM categories ORDER BY id OFFSET ((series.i - 1) % (SELECT count(*) FROM categories)) LIMIT 1
      ) AS categories
      ON CONFLICT (name) DO NOTHING
    `);
    await client.query(`
      INSERT INTO inventory (product_id, quantity)
      SELECT id, ((id * 13) % 501) FROM products
      ON CONFLICT (product_id) DO UPDATE SET quantity = EXCLUDED.quantity
    `);
    await client.query(`
      INSERT INTO product_tags (product_id, tag_id)
      SELECT p.id, t.id
      FROM products p
      CROSS JOIN LATERAL (SELECT id FROM tags ORDER BY id OFFSET ((p.id - 1) % (SELECT count(*) FROM tags)) LIMIT 1) t
      ON CONFLICT DO NOTHING
    `);
    const count = await client.query('SELECT count(*)::int AS count FROM products');
    await client.query('COMMIT');
    if (process.env.NODE_ENV === 'development') console.debug(`Seed completado: ${count.rows[0].count} productos`);
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
