const fs = require('node:fs');
const nodemailer = require('nodemailer');
const { env } = require('../config/env');
const { escapeHtml } = require('../utils/security');
const { resolveSafeResumePath } = require('../middleware/uploadResume');

let cachedTransporter = null;
let cachedSignature = '';

function sanitizeHeaderValue(value) {
  return String(value ?? '')
    .replace(/[\r\n]+/g, ' ')
    .trim();
}

function getTransporter() {
  if (!env.smtp.enabled || !env.smtp.host || !env.smtp.user || !env.smtp.pass) {
    return null;
  }
  const sig = `${env.smtp.host}|${env.smtp.port}|${env.smtp.secure}|${env.smtp.user}|${env.smtp.pass}`;
  if (!cachedTransporter || cachedSignature !== sig) {
    cachedTransporter = nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.secure,
      auth: {
        user: env.smtp.user,
        pass: env.smtp.pass,
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });
    cachedSignature = sig;
  }
  return cachedTransporter;
}

function formatSubmissionTimestamp(dateInput = new Date()) {
  const date = dateInput instanceof Date ? dateInput : new Date(dateInput);
  if (Number.isNaN(date.getTime())) return new Date().toISOString();
  try {
    const ist = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'medium',
      hour12: true,
    }).format(date);
    return `${ist} IST (${date.toISOString()})`;
  } catch {
    return date.toISOString();
  }
}

function resolveFormMeta(enquiry) {
  const type = String(enquiry.enquiryType || 'CONTACT').toUpperCase();
  const source = String(enquiry.sourcePage || '').toLowerCase();
  const service = sanitizeHeaderValue(enquiry.interestedService || '');
  const selectedCategory = sanitizeHeaderValue(enquiry.metadata?.selectedEnquiryCategory || '');

  if (type === 'TRAINING') {
    return {
      formName: 'Education & Training Proposal Form',
      subject: 'New Education & Training Enquiry – Grexotix',
    };
  }
  if (type === 'EVENT') {
    return {
      formName: 'Event / Workshop Registration Form',
      subject: 'New Event Registration – Grexotix',
    };
  }
  if (type === 'CAREER') {
    return {
      formName: 'Career Application Form',
      subject: 'New Job Application – Grexotix',
    };
  }
  if (type === 'INTERNSHIP') {
    return {
      formName: 'Internship Application Form',
      subject: 'New Internship Application – Grexotix',
    };
  }
  if (type === 'NEWSLETTER') {
    return {
      formName: 'Footer Newsletter Subscription Form',
      subject: 'New Newsletter Subscription – Grexotix',
    };
  }

  // CONTACT submissions: detect service pages & consultation/appointment requests
  if (source.startsWith('/services/')) {
    if (/wordpress/i.test(service) || source.includes('wordpress')) {
      return {
        formName: 'WordPress Development Enquiry Form',
        subject: 'New WordPress Development Enquiry – Grexotix',
      };
    }
    const label = service || 'Service';
    return {
      formName: `${label} Enquiry Form`,
      subject: `New ${label} Enquiry – Grexotix`,
    };
  }

  if (
    /consulting|appointment|consultation/i.test(selectedCategory) ||
    /consulting|appointment|consultation/i.test(service) ||
    source.includes('consulting')
  ) {
    return {
      formName: 'Appointment / Consultation Request Form',
      subject: 'New Appointment Request – Grexotix',
    };
  }

  return {
    formName: 'Contact Us Enquiry Form',
    subject: 'New Website Contact Enquiry – Grexotix',
  };
}

function renderEmailShell({ formName, subject, referenceCode, rows }) {
  const visibleRows = rows.filter(([, value]) => value !== undefined && value !== null && value !== '' && value !== '—');

  const htmlRows = visibleRows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:10px 14px;border:1px solid #e2dce8;background:#f7f4fa;font-weight:700;color:#200142;width:190px;vertical-align:top;">${escapeHtml(label)}</td><td style="padding:10px 14px;border:1px solid #e2dce8;color:#1f1630;white-space:pre-line;word-break:break-word;">${escapeHtml(value)}</td></tr>`,
    )
    .join('');

  const textBody = visibleRows.map(([label, value]) => `${label}: ${value}`).join('\n');

  const html = `
    <div style="font-family:'Segoe UI',Arial,sans-serif;max-width:660px;margin:0 auto;border:1px solid #e2dce8;border-radius:10px;overflow:hidden;background:#ffffff;">
      <div style="background:#200142;color:#ffffff;padding:20px 24px;border-bottom:3px solid #f47721;">
        <h2 style="margin:0;font-size:19px;font-weight:700;">${escapeHtml(subject)}</h2>
        <p style="margin:6px 0 0;color:#d0ccd8;font-size:13px;">${escapeHtml(formName)}${referenceCode ? ` · Reference: ${escapeHtml(referenceCode)}` : ''}</p>
      </div>
      <div style="padding:20px 24px;background:#ffffff;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.5;">${htmlRows}</table>
        <p style="margin:18px 0 0;font-size:12px;color:#655a76;">Reply directly to this email to respond to the sender (Reply-To is set to the customer's email address).</p>
      </div>
    </div>
  `;

  return { textBody: `${subject}\n${formName}\n\n${textBody}`, html };
}

function buildResumeAttachment(resume) {
  if (!resume?.storageKey) return [];
  const fullPath = resolveSafeResumePath(resume.storageKey);
  if (!fullPath || !fs.existsSync(fullPath)) {
    return [];
  }
  return [
    {
      filename: sanitizeHeaderValue(resume.originalName || 'resume.pdf'),
      path: fullPath,
      contentType: resume.mimeType || 'application/octet-stream',
    },
  ];
}

async function sendEnquiryNotification(enquiry) {
  const mailer = getTransporter();
  if (!mailer) {
    return { sent: false, reason: 'SMTP_NOT_CONFIGURED' };
  }

  const { formName, subject } = resolveFormMeta(enquiry);
  const submittedAt = formatSubmissionTimestamp(enquiry.submittedAt || new Date());
  const recipient = env.smtp.to || 'info@grexotix.com';
  const safeReplyTo = sanitizeHeaderValue(enquiry.email);

  const meta = enquiry.metadata && typeof enquiry.metadata === 'object' ? enquiry.metadata : {};
  const extraRows = Object.entries(meta)
    .filter(([k, v]) => k !== 'resumeOriginalName' && v !== null && v !== undefined && v !== '' && !(Array.isArray(v) && v.length === 0))
    .map(([k, v]) => {
      const label = k.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase());
      return [label, Array.isArray(v) ? v.join(', ') : String(v)];
    });

  const rows = [
    ['Form Name', formName],
    ['Source Page', enquiry.sourcePage || '—'],
    ['Submission Date & Time', submittedAt],
    ['Reference Number', enquiry.referenceCode],
    ['Enquiry Category', enquiry.enquiryType],
    ['Full Name', enquiry.fullName],
    ['Organisation', enquiry.organization || '—'],
    ['Email Address', enquiry.email],
    ['Phone Number', enquiry.phone],
    ['WhatsApp Number', enquiry.whatsapp || '—'],
    ['Country', enquiry.country || '—'],
    ['Selected Service / Track', enquiry.interestedService || '—'],
    ['Training Program', enquiry.trainingProgram || '—'],
    ['Participants', enquiry.participantsCount ?? '—'],
    ['Preferred Format / Mode', enquiry.trainingFormat && enquiry.trainingFormat !== 'Not Applicable' ? enquiry.trainingFormat : '—'],
    ['Preferred Duration', enquiry.preferredDuration || '—'],
    ['Preferred Date', enquiry.preferredDate || '—'],
    ['Uploaded Attachment', enquiry.resume?.originalName ? `${enquiry.resume.originalName} (${enquiry.resume.sizeBytes || 0} bytes)` : '—'],
    ...extraRows,
    ['Subject', subject],
    ['Message', enquiry.message || '—'],
  ];

  const { textBody, html } = renderEmailShell({
    formName,
    subject,
    referenceCode: enquiry.referenceCode,
    rows,
  });

  const attachments = buildResumeAttachment(enquiry.resume);

  try {
    await mailer.sendMail({
      from: env.smtp.from,
      to: recipient,
      replyTo: safeReplyTo,
      subject,
      text: textBody,
      html,
      ...(attachments.length > 0 ? { attachments } : {}),
    });
    return { sent: true, subject, to: recipient, replyTo: safeReplyTo, attachmentsCount: attachments.length };
  } catch (err) {
    console.error('[mailService] Failed to send enquiry notification:', err.code || err.message);
    return { sent: false, reason: 'SMTP_SEND_FAILED' };
  }
}

async function sendNewsletterNotification({ email, source = 'footer', submittedAt = new Date() }) {
  const mailer = getTransporter();
  if (!mailer) {
    return { sent: false, reason: 'SMTP_NOT_CONFIGURED' };
  }

  const { formName, subject } = resolveFormMeta({ enquiryType: 'NEWSLETTER', sourcePage: source });
  const recipient = env.smtp.to || 'info@grexotix.com';
  const safeReplyTo = sanitizeHeaderValue(email);

  const { textBody, html } = renderEmailShell({
    formName,
    subject,
    referenceCode: '',
    rows: [
      ['Form Name', formName],
      ['Source Page', source || 'footer'],
      ['Submission Date & Time', formatSubmissionTimestamp(submittedAt)],
      ['Subscriber Email', email],
      ['Subject', subject],
    ],
  });

  try {
    await mailer.sendMail({
      from: env.smtp.from,
      to: recipient,
      replyTo: safeReplyTo,
      subject,
      text: textBody,
      html,
    });
    return { sent: true, subject, to: recipient, replyTo: safeReplyTo };
  } catch (err) {
    console.error('[mailService] Failed to send newsletter notification:', err.code || err.message);
    return { sent: false, reason: 'SMTP_SEND_FAILED' };
  }
}

async function verifySmtpConnection() {
  const mailer = getTransporter();
  if (!mailer) {
    return { ok: false, reason: 'SMTP_NOT_CONFIGURED' };
  }
  try {
    await mailer.verify();
    return { ok: true, host: env.smtp.host, port: env.smtp.port, user: env.smtp.user, to: env.smtp.to };
  } catch (err) {
    return { ok: false, reason: err.code || 'SMTP_VERIFY_FAILED', message: err.message };
  }
}

function resetTransporterCache() {
  cachedTransporter = null;
  cachedSignature = '';
}

module.exports = {
  sendEnquiryNotification,
  sendNewsletterNotification,
  verifySmtpConnection,
  resolveFormMeta,
  resetTransporterCache,
};
