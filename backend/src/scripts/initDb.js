const fs = require('node:fs/promises');
const path = require('node:path');
const mysql = require('mysql2/promise');
const { env } = require('../config/env');

async function resolveSchemaPath() {
  const candidates = [
    path.resolve(__dirname, '../../database/schema.sql'), // Standalone cPanel deployment (grexotix-api/database/schema.sql)
    path.resolve(__dirname, '../../../database/schema.sql'), // Monorepo layout (Grexotix/database/schema.sql)
  ];
  for (const candidate of candidates) {
    try {
      await fs.access(candidate);
      return candidate;
    } catch {
      // Try next candidate
    }
  }
  throw new Error('Could not locate database/schema.sql. Upload schema.sql into grexotix-api/database/schema.sql.');
}

async function main() {
  const schemaPath = await resolveSchemaPath();
  const sql = await fs.readFile(schemaPath, 'utf8');

  const conn = await mysql.createConnection({
    host: env.db.host,
    port: env.db.port,
    user: env.db.user,
    password: env.db.password,
    database: env.db.database,
    multipleStatements: true,
    charset: 'utf8mb4',
  });

  try {
    await conn.query(sql);
    console.log('[db:init] Schema applied successfully.');
  } finally {
    await conn.end();
  }
}

main().catch((err) => {
  console.error('[db:init] Failed:', err.message);
  process.exit(1);
});
