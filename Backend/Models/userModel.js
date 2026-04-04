import db from "../Config/db.js";

export const findUserByEmail = async (email) => {
  const [rows] = await db.query("SELECT id, name, email, password_hash, role, created_at FROM users WHERE email = ?", [email]);
  return rows[0] || null;
};

export const findUserById = async (id) => {
  const [rows] = await db.query("SELECT id, name, email, role, created_at FROM users WHERE id = ?", [id]);
  return rows[0] || null;
};

export const createUser = async ({ name, email, passwordHash }) => {
  const [result] = await db.query(
    "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, 'student')",
    [name, email, passwordHash]
  );
  return result.insertId;
};
