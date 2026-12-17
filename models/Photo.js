import pool from "../config/database.js";

const columns = "id, label, caption, url, position, created_at, updated_at";

function serialize(photo) {
  return {
    id: photo.id,
    label: photo.label,
    caption: photo.caption,
    url: photo.url,
    position: photo.position,
    createdAt: photo.created_at,
    updatedAt: photo.updated_at,
  };
}

const Photo = {
  async list() {
    const [rows] = await pool.execute(
      `SELECT ${columns} FROM photos ORDER BY position ASC, id ASC`,
    );
    return rows.map(serialize);
  },

  async replace(photos) {
    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();

      const keptIds = [];
      for (const photo of photos) {
        if (photo.id) {
          await connection.execute(
            `UPDATE photos
             SET label = ?, caption = ?, url = ?, position = ?
             WHERE id = ?`,
            [photo.label, photo.caption, photo.url, photo.position, photo.id],
          );
          keptIds.push(photo.id);
        } else {
          const [result] = await connection.execute(
            `INSERT INTO photos (label, caption, url, position)
             VALUES (?, ?, ?, ?)`,
            [photo.label, photo.caption, photo.url, photo.position],
          );
          keptIds.push(result.insertId);
        }
      }

      if (keptIds.length > 0) {
        const placeholders = keptIds.map(() => "?").join(",");
        await connection.execute(
          `DELETE FROM photos WHERE id NOT IN (${placeholders})`,
          keptIds,
        );
      } else {
        await connection.execute("DELETE FROM photos");
      }

      await connection.commit();
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
    return this.list();
  },
};

export default Photo;
