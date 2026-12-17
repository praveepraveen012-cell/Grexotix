/**
 * Read-only verification of MySQL connectivity, required tables, and critical columns.
 * Usage:
 *   npm run db:check
 */
const { env } = require('../config/env');
const { query, closePool } = require('../database/pool');

const REQUIRED_TABLES = [
  'enquiries',
  'newsletter_subscribers',
  'admin_users',
  'admin_sessions',
  'audit_logs',
];

const REQUIRED_COLUMNS = {
  enquiries: [
    'reference_code',
    'enquiry_type',
    'full_name',
    'email',
    'phone',
    'message',
    'notification_sent',
    'resume_original_name',
    'resume_storage_key',
    'resume_mime_type',
    'resume_size_bytes',
    'idempotency_key',
    'created_at',
  ],
  newsletter_subscribers: ['email', 'status', 'source', 'created_at', 'updated_at'],
};

async function main() {
  if (!env.db.user || !env.db.database) {
    console.error('[db:check] FAILED: DB_USER or DB_NAME is missing in backend/.env.');
    process.exit(1);
  }

  await query('SELECT 1 AS ok');
  console.log(`[db:check] Connected to MySQL database "${env.db.database}" at ${env.db.host}:${env.db.port}`);

  const tableRows = await query(
    `SELECT TABLE_NAME AS tableName
     FROM information_schema.TABLES
     WHERE TABLE_SCHEMA = ?`,
    [env.db.database],
  );
  const existingTables = new Set(tableRows.map((r) => r.tableName));

  let ok = true;
  for (const tbl of REQUIRED_TABLES) {
    if (existingTables.has(tbl)) {
      console.log(`[db:check] Table OK: ${tbl}`);
    } else {
      console.error(`[db:check] Table MISSING: ${tbl}`);
      ok = false;
    }
  }

  for (const [tbl, cols] of Object.entries(REQUIRED_COLUMNS)) {
    if (!existingTables.has(tbl)) continue;
    const colRows = await query(
      `SELECT COLUMN_NAME AS colName
       FROM information_schema.COLUMNS
       WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ?`,
      [env.db.database, tbl],
    );
    const existingCols = new Set(colRows.map((r) => r.colName));
    for (const col of cols) {
      if (!existingCols.has(col)) {
        console.error(`[db:check] Column MISSING: ${tbl}.${col}`);
        ok = false;
      }
    }
  }

  const adminRows = existingTables.has('admin_users')
    ? await query('SELECT COUNT(*) AS cnt FROM admin_users WHERE is_active = 1')
    : [{ cnt: 0 }];
  console.log(`[db:check] Active admin accounts: ${Number(adminRows[0]?.cnt || 0)}`);

  await closePool();

  if (!ok) {
    console.error('[db:check] Schema incomplete — import database/schema.sql or run npm run db:init.');
    process.exit(1);
  }

  console.log('[db:check] All required tables and columns verified.');
}

main().catch(async (err) => {
  console.error('[db:check] FAILED:', err.code || err.message);
  await closePool();
  process.exit(1);
});
