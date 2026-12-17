import pool from "../config/database.js";

const Message = {
  async create({ name, email, subject, message }) {
    const [result] = await pool.execute(
      `INSERT INTO contact_messages (name, email, subject, message)
       VALUES (?, ?, ?, ?)`,
      [name, email, subject, message],
    );
    return { id: result.insertId, name, email, subject, message, status: "new" };
  },

  async listAll() {
    const [rows] = await pool.execute(
      `SELECT id, name, email, subject, message, status, created_at
       FROM contact_messages
       ORDER BY created_at DESC, id DESC`,
    );
    return rows;
  },

  async updateStatus(id, status) {
    await pool.execute("UPDATE contact_messages SET status = ? WHERE id = ?", [status, id]);
    const [rows] = await pool.execute(
      `SELECT id, name, email, subject, message, status, created_at
       FROM contact_messages WHERE id = ? LIMIT 1`,
      [id],
    );
    return rows[0] || null;
  },
};

export default Message;
