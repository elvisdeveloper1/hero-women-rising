import pool from "../config/database.js";

const publicColumns = "id, name, email, role, google_id, auth_provider, created_at, updated_at";

const User = {
  async findByEmail(email) {
    const [rows] = await pool.execute(
      `SELECT ${publicColumns}, password FROM users WHERE email = ? LIMIT 1`,
      [email],
    );
    return rows[0] || null;
  },

  async findById(id) {
    const [rows] = await pool.execute(
      `SELECT ${publicColumns} FROM users WHERE id = ? LIMIT 1`,
      [id],
    );
    return rows[0] || null;
  },

  async create({ name, email, passwordHash, role = "user", googleId = null, authProvider = "local" }) {
    const [result] = await pool.execute(
      "INSERT INTO users (name, email, password, role, google_id, auth_provider) VALUES (?, ?, ?, ?, ?, ?)",
      [name, email, passwordHash, role, googleId, authProvider],
    );
    return this.findById(result.insertId);
  },

  async setGoogleId(id, googleId) {
    await pool.execute("UPDATE users SET google_id = ?, auth_provider = 'google' WHERE id = ?", [googleId, id]);
    return this.findById(id);
  },

  async updateName(id, name) {
    await pool.execute("UPDATE users SET name = ? WHERE id = ?", [name, id]);
    return this.findById(id);
  },

  async updatePassword(id, passwordHash) {
    await pool.execute("UPDATE users SET password = ? WHERE id = ?", [passwordHash, id]);
  },

  async listAll() {
    const [rows] = await pool.execute(
      `SELECT ${publicColumns} FROM users ORDER BY created_at DESC, id DESC`,
    );
    return rows;
  },

  async updateByAdmin(id, { name, email, role, passwordHash }) {
    const fields = ["name = ?", "email = ?", "role = ?"];
    const values = [name, email, role];
    if (passwordHash) {
      fields.push("password = ?");
      values.push(passwordHash);
    }
    values.push(id);
    await pool.execute(`UPDATE users SET ${fields.join(", ")} WHERE id = ?`, values);
    return this.findById(id);
  },
};

export default User;
