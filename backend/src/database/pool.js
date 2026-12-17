const mysql = require('mysql2/promise');
const { env } = require('../config/env');

let pool = null;

function getPool() {
  if (!pool) {
    pool = mysql.createPool({
      host: env.db.host,
      port: env.db.port,
      user: env.db.user,
      password: env.db.password,
      database: env.db.database,
      waitForConnections: true,
      connectionLimit: env.db.connectionLimit,
      connectTimeout: 8000,
      queueLimit: 50,
      charset: 'utf8mb4',
      timezone: '+05:30',
      decimalNumbers: true,
    });
  }
  return pool;
}

async function query(sql, params = []) {
  const [rows] = await getPool().execute(sql, params);
  return rows;
}

async function pingDatabase() {
  try {
    await getPool().query('SELECT 1 AS ok');
    return { ok: true };
  } catch (err) {
    return { ok: false, code: err.code || 'DB_UNAVAILABLE' };
  }
}

async function closePool() {
  if (pool) {
    await pool.end();
    pool = null;
  }
}

module.exports = { getPool, query, pingDatabase, closePool };
