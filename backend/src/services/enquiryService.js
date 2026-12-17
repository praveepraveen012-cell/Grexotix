const { query } = require('../database/pool');
const { AppError } = require('../utils/errors');
const { generateReferenceCode, sanitizeCsvCell } = require('../utils/security');
const { sendEnquiryNotification, sendNewsletterNotification } = require('./mailService');
const { deleteResumeFile } = require('../middleware/uploadResume');

function mapEnquiryRow(row) {
  let metadata = null;
  if (row.metadata_json) {
    if (typeof row.metadata_json === 'string') {
      try {
        metadata = JSON.parse(row.metadata_json);
      } catch {
        metadata = null;
      }
    } else {
      metadata = row.metadata_json;
    }
  }

  return {
    id: row.id,
    referenceCode: row.reference_code,
    enquiryType: row.enquiry_type,
    fullName: row.full_name,
    organization: row.organization,
    email: row.email,
    phone: row.phone,
    whatsapp: row.whatsapp,
    country: row.country,
    interestedService: row.interested_service,
    trainingProgram: row.training_program,
    participantsCount: row.participants_count,
    trainingFormat: row.training_format,
    preferredDuration: row.preferred_duration,
    preferredDate: row.preferred_date,
    message: row.message,
    metadata,
    sourcePage: row.source_page,
    status: row.status,
    adminNotes: row.admin_notes,
    notificationSent: Boolean(row.notification_sent),
    resume: row.resume_storage_key
      ? {
          originalName: row.resume_original_name || 'resume',
          mimeType: row.resume_mime_type || 'application/octet-stream',
          sizeBytes: row.resume_size_bytes || 0,
          downloadUrl: `/api/admin/enquiries/${row.id}/resume`,
        }
      : null,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

async function createEnquiry(record, { idempotencyKey, ipHash }) {
  const cleanKey =
    idempotencyKey && /^[a-zA-Z0-9._:-]{8,128}$/.test(String(idempotencyKey))
      ? String(idempotencyKey)
      : null;

  const prefixMap = {
    CONTACT: 'CNT',
    QUOTE: 'QTE',
    TRAINING: 'TRN',
    EVENT: 'EVT',
    CAREER: 'JOB',
    INTERNSHIP: 'INT',
  };
  const referenceCode = generateReferenceCode(prefixMap[record.enquiryType] || 'GX');

  try {
    const result = await query(
      `INSERT INTO enquiries (
        reference_code, enquiry_type, full_name, organization, email, phone, whatsapp,
        country, interested_service, training_program, participants_count,
        training_format, preferred_duration, preferred_date, message,
        metadata_json, source_page, status,
        resume_original_name, resume_storage_key, resume_mime_type, resume_size_bytes,
        idempotency_key, ip_hash
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'NEW', ?, ?, ?, ?, ?, ?)`,
      [
        referenceCode,
        record.enquiryType,
        record.fullName,
        record.organization || null,
        record.email,
        record.phone,
        record.whatsapp || null,
        record.country || 'India',
        record.interestedService || null,
        record.trainingProgram || null,
        record.participantsCount ?? null,
        record.trainingFormat || 'Not Applicable',
        record.preferredDuration || null,
        record.preferredDate || null,
        record.message || '',
        record.metadata ? JSON.stringify(record.metadata) : null,
        record.sourcePage || null,
        record.resume?.originalName || null,
        record.resume?.storageKey || null,
        record.resume?.mimeType || null,
        record.resume?.sizeBytes || null,
        cleanKey,
        ipHash || null,
      ],
    );

    const saved = {
      id: result.insertId,
      referenceCode,
      submittedAt: new Date(),
      ...record,
    };

    const mailResult = await sendEnquiryNotification(saved);
    if (!mailResult.sent) {
      throw new AppError(
        503,
        'EMAIL_DELIVERY_FAILED',
        'We could not complete email delivery right now. Please try again shortly or email info@grexotix.com directly.',
      );
    }

    await query('UPDATE enquiries SET notification_sent = 1 WHERE id = ?', [result.insertId]);

    return {
      id: result.insertId,
      referenceCode,
      enquiryType: record.enquiryType,
      notificationSent: true,
      ...(record.resume
        ? { resume: { originalName: record.resume.originalName, sizeBytes: record.resume.sizeBytes } }
        : {}),
    };
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY' && cleanKey) {
      const existing = await query(
        `SELECT id, reference_code, enquiry_type, email, notification_sent,
                resume_original_name, resume_storage_key, resume_mime_type, resume_size_bytes
         FROM enquiries WHERE idempotency_key = ? LIMIT 1`,
        [cleanKey],
      );
      if (existing.length > 0 && existing[0].email === record.email && existing[0].enquiry_type === record.enquiryType) {
        if (!existing[0].notification_sent) {
          const retryPayload = {
            id: existing[0].id,
            referenceCode: existing[0].reference_code,
            submittedAt: new Date(),
            ...record,
            resume: existing[0].resume_storage_key
              ? {
                  originalName: existing[0].resume_original_name,
                  storageKey: existing[0].resume_storage_key,
                  mimeType: existing[0].resume_mime_type,
                  sizeBytes: existing[0].resume_size_bytes,
                }
              : record.resume,
          };
          const retryMail = await sendEnquiryNotification(retryPayload);
          if (!retryMail.sent) {
            throw new AppError(
              503,
              'EMAIL_DELIVERY_FAILED',
              'We could not complete email delivery right now. Please try again shortly or email info@grexotix.com directly.',
            );
          }
          await query('UPDATE enquiries SET notification_sent = 1 WHERE id = ?', [existing[0].id]);
        }

        return {
          id: existing[0].id,
          referenceCode: existing[0].reference_code,
          enquiryType: existing[0].enquiry_type,
          notificationSent: true,
          deduplicated: true,
        };
      }
      throw new AppError(409, 'IDEMPOTENCY_CONFLICT', 'This submission key was already used with different details.');
    }
    throw err;
  }
}

async function subscribeNewsletter({ email, source, ipHash }) {
  await query(
    `INSERT INTO newsletter_subscribers (email, status, source, ip_hash)
     VALUES (?, 'ACTIVE', ?, ?)
     ON DUPLICATE KEY UPDATE status = 'ACTIVE', updated_at = CURRENT_TIMESTAMP`,
    [email, source || 'footer', ipHash || null],
  );

  const mailResult = await sendNewsletterNotification({
    email,
    source: source || 'footer',
    submittedAt: new Date(),
  });
  if (!mailResult.sent) {
    throw new AppError(
      503,
      'EMAIL_DELIVERY_FAILED',
      'We could not complete email delivery right now. Please try again shortly or email info@grexotix.com directly.',
    );
  }

  return { email, status: 'ACTIVE', notificationSent: true };
}

async function getDashboardStats() {
  const [counts] = await query(`
    SELECT
      COUNT(*) AS totalEnquiries,
      SUM(status = 'NEW') AS newEnquiries,
      SUM(status IN ('IN_PROGRESS', 'CONTACTED')) AS pendingEnquiries,
      SUM(status = 'RESOLVED') AS resolvedEnquiries,
      SUM(enquiry_type = 'CONTACT') AS contactCount,
      SUM(enquiry_type = 'QUOTE') AS quoteCount,
      SUM(enquiry_type = 'TRAINING') AS trainingCount,
      SUM(enquiry_type = 'EVENT') AS eventCount,
      SUM(enquiry_type IN ('CAREER', 'INTERNSHIP')) AS talentCount,
      SUM(created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)) AS last7Days
    FROM enquiries
  `);
  const [subs] = await query("SELECT COUNT(*) AS activeSubscribers FROM newsletter_subscribers WHERE status = 'ACTIVE'");

  return {
    totalEnquiries: Number(counts.totalEnquiries || 0),
    newEnquiries: Number(counts.newEnquiries || 0),
    pendingEnquiries: Number(counts.pendingEnquiries || 0),
    resolvedEnquiries: Number(counts.resolvedEnquiries || 0),
    contactCount: Number(counts.contactCount || 0),
    quoteCount: Number(counts.quoteCount || 0),
    trainingCount: Number(counts.trainingCount || 0),
    eventCount: Number(counts.eventCount || 0),
    talentCount: Number(counts.talentCount || 0),
    last7Days: Number(counts.last7Days || 0),
    activeSubscribers: Number(subs.activeSubscribers || 0),
  };
}

function buildFilterWhere({ search, type, status }) {
  const clauses = [];
  const params = [];

  if (type && type !== 'ALL') {
    clauses.push('enquiry_type = ?');
    params.push(type);
  }
  if (status && status !== 'ALL') {
    clauses.push('status = ?');
    params.push(status);
  }
  if (search) {
    const like = `%${search}%`;
    clauses.push(
      '(full_name LIKE ? OR email LIKE ? OR organization LIKE ? OR reference_code LIKE ? OR interested_service LIKE ? OR training_program LIKE ?)',
    );
    params.push(like, like, like, like, like, like);
  }

  return {
    whereSql: clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '',
    params,
  };
}

async function listEnquiries(filters) {
  const { page, pageSize } = filters;
  const offset = (page - 1) * pageSize;
  const { whereSql, params } = buildFilterWhere(filters);

  const [countRow] = await query(`SELECT COUNT(*) AS total FROM enquiries ${whereSql}`, params);
  const totalItems = Number(countRow.total || 0);

  const rows = await query(
    `SELECT * FROM enquiries ${whereSql} ORDER BY created_at DESC LIMIT ${Number(pageSize)} OFFSET ${Number(offset)}`,
    params,
  );

  return {
    data: rows.map(mapEnquiryRow),
    pagination: {
      page,
      pageSize,
      totalItems,
      totalPages: Math.max(1, Math.ceil(totalItems / pageSize)),
    },
  };
}

async function getEnquiryById(id) {
  const rows = await query('SELECT * FROM enquiries WHERE id = ? LIMIT 1', [id]);
  if (rows.length === 0) {
    throw new AppError(404, 'NOT_FOUND', 'Enquiry not found.');
  }
  return mapEnquiryRow(rows[0]);
}

async function updateEnquiry(id, updates, adminUserId, ipHash) {
  const existing = await getEnquiryById(id);

  const fields = [];
  const params = [];

  if (updates.status !== undefined) {
    fields.push('status = ?');
    params.push(updates.status);
  }
  if (updates.adminNotes !== undefined) {
    fields.push('admin_notes = ?');
    params.push(updates.adminNotes);
  }

  params.push(id);
  await query(`UPDATE enquiries SET ${fields.join(', ')} WHERE id = ?`, params);

  await query(
    `INSERT INTO audit_logs (admin_user_id, action, entity_type, entity_id, details_json, ip_hash)
     VALUES (?, 'ENQUIRY_UPDATED', 'enquiries', ?, ?, ?)`,
    [
      adminUserId,
      String(id),
      JSON.stringify({ previousStatus: existing.status, updates }),
      ipHash || null,
    ],
  );

  return getEnquiryById(id);
}

async function getResumeDownloadInfo(id) {
  const rows = await query(
    'SELECT id, resume_original_name, resume_storage_key, resume_mime_type FROM enquiries WHERE id = ? LIMIT 1',
    [id],
  );
  if (rows.length === 0) {
    throw new AppError(404, 'NOT_FOUND', 'Enquiry not found.');
  }
  const row = rows[0];
  if (!row.resume_storage_key) {
    throw new AppError(404, 'RESUME_NOT_FOUND', 'No resume attachment exists for this application.');
  }
  return {
    originalName: row.resume_original_name || 'resume',
    storageKey: row.resume_storage_key,
    mimeType: row.resume_mime_type || 'application/octet-stream',
  };
}

async function deleteEnquiry(id, adminUserId, ipHash) {
  const rows = await query('SELECT id, reference_code, enquiry_type, resume_storage_key FROM enquiries WHERE id = ? LIMIT 1', [id]);
  if (rows.length === 0) {
    throw new AppError(404, 'NOT_FOUND', 'Enquiry not found.');
  }
  const existing = rows[0];
  await query('DELETE FROM enquiries WHERE id = ?', [id]);
  if (existing.resume_storage_key) {
    await deleteResumeFile(existing.resume_storage_key);
  }
  await query(
    `INSERT INTO audit_logs (admin_user_id, action, entity_type, entity_id, details_json, ip_hash)
     VALUES (?, 'ENQUIRY_DELETED', 'enquiries', ?, ?, ?)`,
    [
      adminUserId,
      String(id),
      JSON.stringify({ referenceCode: existing.reference_code, enquiryType: existing.enquiry_type }),
      ipHash || null,
    ],
  );
}

async function exportEnquiriesCsv(filters) {
  const { whereSql, params } = buildFilterWhere(filters);
  const rows = await query(`SELECT * FROM enquiries ${whereSql} ORDER BY created_at DESC LIMIT 5000`, params);

  const headers = [
    'Reference Code',
    'Enquiry Type',
    'Status',
    'Full Name',
    'Organisation',
    'Email',
    'Phone',
    'WhatsApp',
    'Country',
    'Interested Service',
    'Training Program',
    'Participants',
    'Format',
    'Preferred Duration',
    'Preferred Date',
    'Message',
    'Admin Notes',
    'Source Page',
    'Created At',
  ];

  const lines = [headers.map(sanitizeCsvCell).join(',')];
  for (const row of rows) {
    lines.push(
      [
        row.reference_code,
        row.enquiry_type,
        row.status,
        row.full_name,
        row.organization,
        row.email,
        row.phone,
        row.whatsapp,
        row.country,
        row.interested_service,
        row.training_program,
        row.participants_count,
        row.training_format,
        row.preferred_duration,
        row.preferred_date,
        row.message,
        row.admin_notes,
        row.source_page,
        row.created_at instanceof Date ? row.created_at.toISOString() : row.created_at,
      ]
        .map(sanitizeCsvCell)
        .join(','),
    );
  }
  return `\uFEFF${lines.join('\r\n')}`;
}

async function listSubscribers() {
  const rows = await query(
    'SELECT id, email, status, source, created_at FROM newsletter_subscribers ORDER BY created_at DESC LIMIT 500',
  );
  return rows.map((r) => ({
    id: r.id,
    email: r.email,
    status: r.status,
    source: r.source,
    createdAt: r.created_at,
  }));
}

module.exports = {
  createEnquiry,
  subscribeNewsletter,
  getDashboardStats,
  listEnquiries,
  getEnquiryById,
  getResumeDownloadInfo,
  updateEnquiry,
  deleteEnquiry,
  exportEnquiriesCsv,
  listSubscribers,
};
