import db from "../Config/db.js";

export const createOrderInterest = async ({ buyerId, productId, note }) => {
  const [result] = await db.query(
    "INSERT INTO orders (buyer_id, product_id, status, note) VALUES (?, ?, 'interested', ?)",
    [buyerId, productId, note || null]
  );
  return result.insertId;
};

export const getMyInterests = async (buyerId) => {
  const [rows] = await db.query(
    `SELECT o.id, o.status, o.note, o.created_at,
            p.id AS product_id, p.title, p.price, p.image_url,
            u.name AS seller_name, u.email AS seller_email
     FROM orders o
     JOIN products p ON p.id = o.product_id
     JOIN users u ON u.id = p.seller_id
     WHERE o.buyer_id = ?
     ORDER BY o.created_at DESC`,
    [buyerId]
  );
  return rows;
};
