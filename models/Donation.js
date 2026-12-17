import pool from "../config/database.js";

const Donation = {
  async create({ donorName, donorEmail, amount, currency, method, reference, message }) {
    const [result] = await pool.execute(
      `INSERT INTO donations (donor_name, donor_email, amount, currency, method, reference, message)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [donorName, donorEmail, amount, currency, method, reference, message],
    );
    return { id: result.insertId };
  },

  async listAll() {
    const [rows] = await pool.execute(
      `SELECT id, donor_name, donor_email, amount, currency, method, reference, message, status, created_at
       FROM donations
       ORDER BY created_at DESC, id DESC`,
    );
    return rows;
  },

  async updateStatus(id, status) {
    await pool.execute("UPDATE donations SET status = ? WHERE id = ?", [status, id]);
    const [rows] = await pool.execute(
      `SELECT id, donor_name, donor_email, amount, currency, method, reference, message, status, created_at
       FROM donations WHERE id = ? LIMIT 1`,
      [id],
    );
    return rows[0] || null;
  },
};

export default Donation;
