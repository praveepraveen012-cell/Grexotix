/**
 * Verify live SMTP configuration and optionally send a real test email to MAIL_TO.
 * Usage:
 *   npm run smtp:verify
 *   npm run smtp:verify -- --send-test
 */
const { env } = require('../config/env');
const { verifySmtpConnection } = require('../services/mailService');
const nodemailer = require('nodemailer');

async function main() {
  const sendTest = process.argv.includes('--send-test');
  const status = await verifySmtpConnection();

  if (!status.ok) {
    console.error('[smtp:verify] FAILED:', status.reason, status.message || '');
    console.error(
      '[smtp:verify] Required env vars in backend/.env: SMTP_ENABLED=true, SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_TO=info@grexotix.com',
    );
    process.exit(1);
  }

  console.log('[smtp:verify] SMTP connection verified:', {
    host: status.host,
    port: status.port,
    user: status.user,
    to: status.to,
  });

  if (sendTest) {
    const transporter = nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.secure,
      auth: { user: env.smtp.user, pass: env.smtp.pass },
    });
    const info = await transporter.sendMail({
      from: env.smtp.from,
      to: env.smtp.to || 'info@grexotix.com',
      subject: 'SMTP Verification Test – Grexotix',
      text: `Live SMTP test sent at ${new Date().toISOString()} to verify grexotix.com form email delivery.`,
    });
    console.log('[smtp:verify] Test email accepted by SMTP server. Message ID:', info.messageId);
  }
}

main().catch((err) => {
  console.error('[smtp:verify] Unexpected error:', err.code || err.message);
  process.exit(1);
});
