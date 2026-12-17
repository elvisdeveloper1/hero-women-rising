import pool from "../config/database.js";

function parsePayload(value) {
  if (value === null || value === undefined) return {};
  if (typeof value === "object") return value;
  try {
    return JSON.parse(value);
  } catch {
    return {};
  }
}

const SiteContent = {
  async all() {
    const [rows] = await pool.execute(
      "SELECT section, payload, updated_at FROM site_content ORDER BY section",
    );
    return rows.reduce((content, row) => {
      content[row.section] = {
        ...parsePayload(row.payload),
        updatedAt: row.updated_at,
      };
      return content;
    }, {});
  },

  async update(sections, updatedBy) {
    const entries = Object.entries(sections);
    for (const [section, payload] of entries) {
      const cleanPayload = { ...payload };
      delete cleanPayload.updatedAt;
      await pool.execute(
        `INSERT INTO site_content (section, payload, updated_at, updated_by)
         VALUES (?, ?, CURRENT_TIMESTAMP, ?)
         ON DUPLICATE KEY UPDATE
           payload = VALUES(payload),
           updated_at = CURRENT_TIMESTAMP,
           updated_by = VALUES(updated_by)`,
        [section, JSON.stringify(cleanPayload), updatedBy || null],
      );
    }
    return this.all();
  },
};

export default SiteContent;
