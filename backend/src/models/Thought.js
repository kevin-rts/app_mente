const { pool } = require('../config/database');

class Thought {
  static async create(userId, text) {
    const result = await pool.query(
      'INSERT INTO thoughts (user_id, text) VALUES ($1, $2) RETURNING *',
      [userId, text]
    );
    
    return result.rows[0];
  }

  static async findByUserId(userId) {
    const result = await pool.query(
      'SELECT * FROM thoughts WHERE user_id = $1 ORDER BY created_at DESC',
      [userId]
    );
    
    return result.rows;
  }

  static async findById(id, userId) {
    const result = await pool.query(
      'SELECT * FROM thoughts WHERE id = $1 AND user_id = $2',
      [id, userId]
    );
    
    return result.rows[0] || null;
  }

  static async update(id, userId, text) {
    const result = await pool.query(
      'UPDATE thoughts SET text = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 AND user_id = $3 RETURNING *',
      [text, id, userId]
    );
    
    return result.rows[0] || null;
  }

  static async delete(id, userId) {
    const result = await pool.query(
      'DELETE FROM thoughts WHERE id = $1 AND user_id = $2 RETURNING *',
      [id, userId]
    );
    
    return result.rows[0] || null;
  }
}

module.exports = Thought;
