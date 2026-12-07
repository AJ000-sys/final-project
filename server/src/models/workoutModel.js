import { pool } from '../db.js';

export async function getAll(userId, type) {
  if (type) {
    const { rows } = await pool.query(
      'SELECT * FROM workouts WHERE user_id = $1 AND type = $2 ORDER BY workout_date DESC, id DESC',
      [userId, type]
    );
    return rows;
  }
  const { rows } = await pool.query(
    'SELECT * FROM workouts WHERE user_id = $1 ORDER BY workout_date DESC, id DESC',
    [userId]
  );
  return rows;
}

export async function find(id, userId) {
  const { rows } = await pool.query(
    'SELECT * FROM workouts WHERE id = $1 AND user_id = $2',
    [id, userId]
  );
  return rows[0];
}

export async function create(userId, w) {
  const { rows } = await pool.query(
    'INSERT INTO workouts (user_id, title, type, duration_min, notes, workout_date) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
    [userId, w.title, w.type, w.duration_min, w.notes, w.workout_date]
  );
  return rows[0];
}

export async function update(id, userId, w) {
  const { rows } = await pool.query(
    'UPDATE workouts SET title = $1, type = $2, duration_min = $3, notes = $4, workout_date = $5 WHERE id = $6 AND user_id = $7 RETURNING *',
    [w.title, w.type, w.duration_min, w.notes, w.workout_date, id, userId]
  );
  return rows[0];
}

export async function remove(id, userId) {
  const result = await pool.query(
    'DELETE FROM workouts WHERE id = $1 AND user_id = $2',
    [id, userId]
  );
  return result.rowCount > 0;
}