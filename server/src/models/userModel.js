import { pool } from '../db.js';

export async function findOrCreate(githubId, username, avatarUrl) {
  const found = await pool.query('SELECT * FROM users WHERE github_id = $1', [githubId]);
  if (found.rows.length > 0) return found.rows[0];

  const { rows } = await pool.query(
    'INSERT INTO users (github_id, username, avatar_url) VALUES ($1, $2, $3) RETURNING *',
    [githubId, username, avatarUrl]
  );
  return rows[0];
}