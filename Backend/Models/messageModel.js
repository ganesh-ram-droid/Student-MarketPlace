import db from "../Config/db.js";

export const createMessage = async ({ senderId, receiverId, productId, message }) => {
  const [result] = await db.query(
    "INSERT INTO messages (sender_id, receiver_id, product_id, message) VALUES (?, ?, ?, ?)",
    [senderId, receiverId, productId, message]
  );
  return result.insertId;
};

export const getConversation = async ({ productId, userA, userB }) => {
  const [rows] = await db.query(
    `SELECT id, sender_id, receiver_id, product_id, message, created_at
     FROM messages
     WHERE product_id = ?
       AND ((sender_id = ? AND receiver_id = ?) OR (sender_id = ? AND receiver_id = ?))
     ORDER BY created_at ASC`,
    [productId, userA, userB, userB, userA]
  );

  return rows;
};
