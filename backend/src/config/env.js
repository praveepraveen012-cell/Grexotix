const path = require('node:path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const nodeEnv = process.env.NODE_ENV || 'development';
const isProd = nodeEnv === 'production';

const parseOrigins = (raw) =>
  (raw || '')
    .split(',')
    .map((s) => s.trim().replace(/\/+$/, ''))
    .filter(Boolean);

const defaultDevOrigins = ['http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost:4173'];

const env = {
  nodeEnv,
  isProd,
  port: Number.parseInt(process.env.PORT || '5000', 10),
  trustProxy: Number.parseInt(process.env.TRUST_PROXY || (isProd ? '1' : '0'), 10),
  allowedOrigins: parseOrigins(process.env.ALLOWED_ORIGINS).length
    ? parseOrigins(process.env.ALLOWED_ORIGINS)
    : isProd
      ? ['https://grexotix.com', 'https://www.grexotix.com']
      : defaultDevOrigins,
  db: {
    host: process.env.DB_HOST || 'localhost',
    port: Number.parseInt(process.env.DB_PORT || '3306', 10),
    user: process.env.DB_USER || '',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || '',
    connectionLimit: Math.min(Math.max(Number.parseInt(process.env.DB_CONNECTION_LIMIT || '10', 10), 2), 30),
  },
  session: {
    cookieName: process.env.SESSION_COOKIE_NAME || 'gx_admin_session',
    ttlHours: Math.min(Math.max(Number.parseInt(process.env.SESSION_TTL_HOURS || '12', 10), 1), 168),
    cookieDomain: process.env.COOKIE_DOMAIN ? process.env.COOKIE_DOMAIN.trim() : undefined,
    cookieSecure: process.env.COOKIE_SECURE ? process.env.COOKIE_SECURE === 'true' : isProd,
    ipHashSalt: process.env.IP_HASH_SALT || process.env.SESSION_SECRET || 'dev-only-ip-salt-change-in-prod',
  },
  smtp: {
    enabled: process.env.SMTP_ENABLED === 'true',
    host: process.env.SMTP_HOST || '',
    port: Number.parseInt(process.env.SMTP_PORT || '465', 10),
    secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : true,
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    from:
      process.env.MAIL_FROM ||
      (process.env.SMTP_USER ? `Grexotix Website <${process.env.SMTP_USER}>` : 'Grexotix Website <no-reply@grexotix.com>'),
    to: process.env.MAIL_TO || 'info@grexotix.com',
  },
};

function warnIfMisconfigured() {
  if (!env.db.user || !env.db.database) {
    console.warn('[config] DB_USER or DB_NAME is not set. Database endpoints will fail until configured.');
  }
  if (isProd && (!process.env.IP_HASH_SALT || process.env.IP_HASH_SALT.includes('replace_with'))) {
    console.warn('[config] IP_HASH_SALT / SESSION_SECRET should be set to a strong random value in production.');
  }
  if (!env.smtp.enabled) {
    console.warn('[config] SMTP_ENABLED is not true. Form submissions will return 503 until SMTP is enabled and configured.');
  } else if (!env.smtp.host || !env.smtp.user || !env.smtp.pass) {
    console.warn('[config] SMTP_ENABLED=true but SMTP credentials (SMTP_HOST, SMTP_USER, SMTP_PASS) are incomplete.');
  }
}

module.exports = { env, warnIfMisconfigured };
