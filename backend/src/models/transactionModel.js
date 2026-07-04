const db = require('../config/db');

function findById(id) {
  return db.prepare('SELECT * FROM transactions WHERE id = ?').get(id);
}

function createTransaction({ userId, type, category, description, amount }) {
  const info = db
    .prepare(
      `INSERT INTO transactions (user_id, type, category, description, amount)
       VALUES (?, ?, ?, ?, ?)`
    )
    .run(userId, type, category, description, amount);
  return findById(info.lastInsertRowid);
}

function findByUserInRange(userId, start, end) {
  return db
    .prepare(
      `SELECT * FROM transactions
       WHERE user_id = ? AND created_at >= ? AND created_at < ?
       ORDER BY created_at DESC`
    )
    .all(userId, start, end);
}

function deleteByIdAndUser(id, userId) {
  return db
    .prepare('DELETE FROM transactions WHERE id = ? AND user_id = ?')
    .run(id, userId);
}

module.exports = {
  findById,
  createTransaction,
  findByUserInRange,
  deleteByIdAndUser,
};
