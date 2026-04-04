import db from "../Config/db.js";

export const createProduct = async ({ title, description, price, category, imageUrl, sellerId }) => {
  const [result] = await db.query(
    "INSERT INTO products (title, description, price, category, image_url, seller_id) VALUES (?, ?, ?, ?, ?, ?)",
    [title, description, price, category, imageUrl || null, sellerId]
  );
  return result.insertId;
};

export const getProductById = async (id) => {
  const [rows] = await db.query(
    `SELECT p.id, p.title, p.description, p.price, p.category, p.image_url, p.created_at, p.updated_at,
            u.id AS seller_id, u.name AS seller_name, u.email AS seller_email
     FROM products p
     JOIN users u ON u.id = p.seller_id
     WHERE p.id = ?`,
    [id]
  );
  return rows[0] || null;
};

export const getProducts = async ({ search, category, sort, page, limit }) => {
  const whereParts = [];
  const values = [];

  if (search) {
    whereParts.push("(p.title LIKE ? OR p.description LIKE ?)");
    const searchLike = `%${search}%`;
    values.push(searchLike, searchLike);
  }

  if (category && category !== "All") {
    whereParts.push("p.category = ?");
    values.push(category);
  }

  const whereClause = whereParts.length ? `WHERE ${whereParts.join(" AND ")}` : "";

  const sortMap = {
    date_desc: "p.created_at DESC",
    date_asc: "p.created_at ASC",
    price_asc: "p.price ASC",
    price_desc: "p.price DESC",
  };
  const orderBy = sortMap[sort] || sortMap.date_desc;

  const safeLimit = Number(limit) || 10;
  const safePage = Number(page) || 1;
  const offset = (safePage - 1) * safeLimit;

  const [countRows] = await db.query(`SELECT COUNT(*) AS total FROM products p ${whereClause}`, values);

  const [rows] = await db.query(
    `SELECT p.id, p.title, p.price, p.category, p.image_url, p.created_at,
            u.name AS seller_name
     FROM products p
     JOIN users u ON u.id = p.seller_id
     ${whereClause}
     ORDER BY ${orderBy}
     LIMIT ? OFFSET ?`,
    [...values, safeLimit, offset]
  );

  return {
    products: rows,
    total: countRows[0].total,
    page: safePage,
    limit: safeLimit,
  };
};

export const getProductsBySeller = async (sellerId) => {
  const [rows] = await db.query(
    "SELECT id, title, description, price, category, image_url, created_at, updated_at FROM products WHERE seller_id = ? ORDER BY created_at DESC",
    [sellerId]
  );
  return rows;
};

export const updateProductById = async ({ id, sellerId, title, description, price, category, imageUrl }) => {
  const [result] = await db.query(
    `UPDATE products
     SET title = ?, description = ?, price = ?, category = ?, image_url = COALESCE(?, image_url)
     WHERE id = ? AND seller_id = ?`,
    [title, description, price, category, imageUrl || null, id, sellerId]
  );
  return result.affectedRows > 0;
};

export const deleteProductById = async ({ id, sellerId }) => {
  const [result] = await db.query("DELETE FROM products WHERE id = ? AND seller_id = ?", [id, sellerId]);
  return result.affectedRows > 0;
};
