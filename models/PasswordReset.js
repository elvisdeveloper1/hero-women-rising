import crypto from "crypto";
import pool from "../config/database.js";

const PasswordReset = {
  async create(userId) {
    const token = crypto.randomBytes(32).toString("hex");
    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000);
    await pool.execute(
      "INSERT INTO password_resets (user_id, token_hash, expires_at) VALUES (?, ?, ?)",
      [userId, tokenHash, expiresAt],
    );
    return { token, expiresAt };
  },

  async findValid(token) {
    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
    const [rows] = await pool.execute(
      `SELECT pr.id, pr.user_id, pr.expires_at, pr.used_at, u.email
       FROM password_resets pr
       JOIN users u ON u.id = pr.user_id
       WHERE pr.token_hash = ? AND pr.used_at IS NULL AND pr.expires_at > NOW()
       ORDER BY pr.id DESC LIMIT 1`,
      [tokenHash],
    );
    return rows[0] || null;
  },

  async markUsed(id) {
    await pool.execute("UPDATE password_resets SET used_at = NOW() WHERE id = ?", [id]);
  },
};

export default PasswordReset;
