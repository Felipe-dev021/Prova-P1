const { pool } = require('../config/mysql.db');

class UserRepository {
  async findAll() {
    const [rows] = await pool.query('SELECT * FROM users');
    return rows;
  }

  async findById(id) {
    const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
    return rows[0];
  }

  async create(user) {
    const { name, email } = user;
    const [result] = await pool.query('INSERT INTO users (name, email) VALUES (?, ?)', [name, email]);
    return { id: result.insertId, ...user };
  }

  async update(id, user) {
    const { name, email } = user;
    await pool.query('UPDATE users SET name = ?, email = ? WHERE id = ?', [name, email, id]);
    return { id, ...user };
  }

  async delete(id) {
    await pool.query('DELETE FROM users WHERE id = ?', [id]);
    return { id };
  }
}

module.exports = new UserRepository();
