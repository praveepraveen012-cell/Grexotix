const path = require('node:path');
const { createRequire } = require('node:module');
const backendRequire = createRequire(path.resolve(__dirname, '../../../backend/package.json'));
const mysql = backendRequire('mysql2/promise');
const bcrypt = backendRequire('bcryptjs');
const nodemailer = backendRequire('nodemailer');
const poolModule = require('../../../backend/src/database/pool');
const { env } = require('../../../backend/src/config/env');
const { sendEnquiryNotification, sendNewsletterNotification, resolveFormMeta, resetTransporterCache } = require('../../../backend/src/services/mailService');
const enquiryService = require('../../../backend/src/services/enquiryService');
const authService = require('../../../backend/src/services/authService');

describe('mailService', () => {
  const originalSmtp = { ...env.smtp };

  afterEach(() => {
    resetTransporterCache();
    Object.assign(env.smtp, originalSmtp);
    vi.restoreAllMocks();
  });

  it('returns SMTP_NOT_CONFIGURED when SMTP is disabled', async () => {
    env.smtp.enabled = false;
    const result = await sendEnquiryNotification({
      referenceCode: 'CNT-261215-AAAAAA',
      enquiryType: 'CONTACT',
      fullName: 'Test User',
      email: 'user@example.com',
      phone: '9876543210',
      message: 'Hello Grexotix',
    });
    expect(result).toEqual({ sent: false, reason: 'SMTP_NOT_CONFIGURED' });
  });

  it('sends escaped HTML email and returns sent: true when configured', async () => {
    const sendMail = vi.fn().mockResolvedValueOnce({ messageId: 'msg-1' });
    vi.spyOn(nodemailer, 'createTransport').mockReturnValue({ sendMail });

    env.smtp.enabled = true;
    env.smtp.host = 'smtp.example.com';
    env.smtp.user = 'mailer@example.com';
    env.smtp.pass = 'test-pass';
    env.smtp.to = 'info@grexotix.com';

    const result = await sendEnquiryNotification({
      referenceCode: 'CNT-261215-BBBBBB',
      enquiryType: 'CONTACT',
      fullName: '<script>alert(1)</script>',
      organization: 'Acme & Co',
      email: 'user@example.com',
      phone: '9876543210',
      message: '<b>Interested</b> in web development',
    });

    expect(result.sent).toBe(true);
    expect(result.to).toBe('info@grexotix.com');
    expect(result.replyTo).toBe('user@example.com');
    expect(result.subject).toBe('New Website Contact Enquiry – Grexotix');
    expect(sendMail).toHaveBeenCalledTimes(1);
    const mailArgs = sendMail.mock.calls[0][0];
    expect(mailArgs.to).toBe('info@grexotix.com');
    expect(mailArgs.replyTo).toBe('user@example.com');
    expect(mailArgs.subject).toBe('New Website Contact Enquiry – Grexotix');
    expect(mailArgs.html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
    expect(mailArgs.html).toContain('Acme &amp; Co');
    expect(mailArgs.html).toContain('Submission Date &amp; Time');
    expect(mailArgs.html).not.toContain('<script>');
  });

  it('derives clear subjects for WordPress, Appointments, Training, Careers, Internships, Events, and Newsletter', () => {
    expect(resolveFormMeta({ enquiryType: 'CONTACT', sourcePage: '/services/wordpress-development', interestedService: 'WordPress Development' }).subject).toBe('New WordPress Development Enquiry – Grexotix');
    expect(resolveFormMeta({ enquiryType: 'CONTACT', sourcePage: '/contact-us', metadata: { selectedEnquiryCategory: 'Consulting' } }).subject).toBe('New Appointment Request – Grexotix');
    expect(resolveFormMeta({ enquiryType: 'TRAINING', sourcePage: '/campus-to-corporate' }).subject).toBe('New Education & Training Enquiry – Grexotix');
    expect(resolveFormMeta({ enquiryType: 'CAREER', sourcePage: '/careers' }).subject).toBe('New Job Application – Grexotix');
    expect(resolveFormMeta({ enquiryType: 'INTERNSHIP', sourcePage: '/internship' }).subject).toBe('New Internship Application – Grexotix');
    expect(resolveFormMeta({ enquiryType: 'EVENT', sourcePage: '/register-for-events' }).subject).toBe('New Event Registration – Grexotix');
    expect(resolveFormMeta({ enquiryType: 'NEWSLETTER', sourcePage: 'footer' }).subject).toBe('New Newsletter Subscription – Grexotix');
  });

  it('sends newsletter notification email to info@grexotix.com with subscriber Reply-To', async () => {
    const sendMail = vi.fn().mockResolvedValueOnce({ messageId: 'news-1' });
    vi.spyOn(nodemailer, 'createTransport').mockReturnValue({ sendMail });

    env.smtp.enabled = true;
    env.smtp.host = 'smtp.example.com';
    env.smtp.user = 'mailer@example.com';
    env.smtp.pass = 'test-pass';
    env.smtp.to = 'info@grexotix.com';

    const result = await sendNewsletterNotification({ email: 'subscriber@example.com', source: 'footer' });
    expect(result.sent).toBe(true);
    const mailArgs = sendMail.mock.calls[0][0];
    expect(mailArgs.to).toBe('info@grexotix.com');
    expect(mailArgs.replyTo).toBe('subscriber@example.com');
    expect(mailArgs.subject).toBe('New Newsletter Subscription – Grexotix');
  });

  it('returns SMTP_SEND_FAILED gracefully when sendMail throws', async () => {
    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const sendMail = vi.fn().mockRejectedValueOnce(Object.assign(new Error('auth failed'), { code: 'EAUTH' }));
    // Re-use already cached transporter if created; spy on its prototype/instance via createTransport fallback
    env.smtp.enabled = true;
    env.smtp.host = 'smtp.example.com';
    env.smtp.user = 'mailer@example.com';
    env.smtp.pass = 'test-pass';

    // Fresh require to reset cached transporter cleanly
    const mailPath = require.resolve('../../../backend/src/services/mailService');
    delete require.cache[mailPath];
    vi.spyOn(nodemailer, 'createTransport').mockReturnValue({ sendMail });
    const freshMailService = require('../../../backend/src/services/mailService');

    const result = await freshMailService.sendEnquiryNotification({
      referenceCode: 'CNT-261215-CCCCCC',
      enquiryType: 'CONTACT',
      fullName: 'Fail User',
      email: 'fail@example.com',
      phone: '9876543210',
      message: 'Testing SMTP error path',
    });

    expect(result).toEqual({ sent: false, reason: 'SMTP_SEND_FAILED' });
    expect(errSpy).toHaveBeenCalled();
  });
});

describe('database pool pingDatabase', () => {
  let fakePool;

  beforeEach(async () => {
    await poolModule.closePool();
    fakePool = {
      execute: vi.fn(),
      query: vi.fn(),
      end: vi.fn().mockResolvedValue(undefined),
    };
    vi.spyOn(mysql, 'createPool').mockReturnValue(fakePool);
  });

  afterEach(async () => {
    await poolModule.closePool();
    vi.restoreAllMocks();
  });

  it('reports ok true when SELECT 1 succeeds and ok false on failure', async () => {
    fakePool.query.mockResolvedValueOnce([[{ ok: 1 }]]);
    expect(await poolModule.pingDatabase()).toEqual({ ok: true });

    fakePool.query.mockRejectedValueOnce(Object.assign(new Error('refused'), { code: 'ECONNREFUSED' }));
    expect(await poolModule.pingDatabase()).toEqual({ ok: false, code: 'ECONNREFUSED' });
  });
});

describe('enquiryService', () => {
  let fakePool;
  let sendMailMock;
  const originalSmtp = { ...env.smtp };

  beforeEach(async () => {
    env.smtp.enabled = true;
    env.smtp.host = 'smtp.example.com';
    env.smtp.user = 'mailer@example.com';
    env.smtp.pass = 'test-pass';
    env.smtp.to = 'info@grexotix.com';
    sendMailMock = vi.fn().mockResolvedValue({ messageId: 'ok-1' });
    vi.spyOn(nodemailer, 'createTransport').mockReturnValue({ sendMail: sendMailMock });

    await poolModule.closePool();
    fakePool = {
      execute: vi.fn(),
      query: vi.fn(),
      end: vi.fn().mockResolvedValue(undefined),
    };
    vi.spyOn(mysql, 'createPool').mockReturnValue(fakePool);
  });

  afterEach(async () => {
    resetTransporterCache();
    Object.assign(env.smtp, originalSmtp);
    await poolModule.closePool();
    vi.restoreAllMocks();
  });

  it('creates an enquiry using parameterized query, confirms email delivery, and returns reference code', async () => {
    fakePool.execute.mockResolvedValueOnce([{ insertId: 42 }]).mockResolvedValueOnce([{ affectedRows: 1 }]);

    const res = await enquiryService.createEnquiry(
      {
        enquiryType: 'CONTACT',
        fullName: 'Arjun Kumar',
        organization: 'Nilgiris Tech',
        email: 'arjun@example.com',
        phone: '9876543210',
        country: 'India',
        interestedService: 'Web Development',
        message: 'Looking for a corporate website redesign.',
        sourcePage: '/contact-us',
      },
      { idempotencyKey: 'idem-key-123456', ipHash: 'iphash123' },
    );

    expect(res.id).toBe(42);
    expect(res.referenceCode).toMatch(/^CNT-\d{6}-[A-F0-9]{6}$/);
    expect(res.enquiryType).toBe('CONTACT');
    expect(res.notificationSent).toBe(true);
    expect(fakePool.execute.mock.calls[0][0]).toContain('INSERT INTO enquiries');
    expect(fakePool.execute.mock.calls[0][1]).toContain('idem-key-123456');
    expect(fakePool.execute.mock.calls[1][0]).toContain('UPDATE enquiries SET notification_sent = 1');
    expect(sendMailMock).toHaveBeenCalledTimes(1);
    expect(sendMailMock.mock.calls[0][0].to).toBe('info@grexotix.com');
    expect(sendMailMock.mock.calls[0][0].replyTo).toBe('arjun@example.com');
  });

  it('throws 503 EMAIL_DELIVERY_FAILED when SMTP is disabled so success is never faked', async () => {
    env.smtp.enabled = false;
    fakePool.execute.mockResolvedValueOnce([{ insertId: 99 }]);

    await expect(
      enquiryService.createEnquiry(
        {
          enquiryType: 'CONTACT',
          fullName: 'Arjun Kumar',
          email: 'arjun@example.com',
          phone: '9876543210',
          message: 'Email failure test message.',
          sourcePage: '/contact-us',
        },
        { idempotencyKey: 'fail-key-123456' },
      ),
    ).rejects.toMatchObject({ statusCode: 503, code: 'EMAIL_DELIVERY_FAILED' });
  });

  it('deduplicates matching idempotency key and throws 409 on mismatched payload', async () => {
    const dupErr = Object.assign(new Error('Duplicate'), { code: 'ER_DUP_ENTRY' });

    fakePool.execute
      .mockRejectedValueOnce(dupErr)
      .mockResolvedValueOnce([[{ id: 9, reference_code: 'CNT-261215-ABCDEF', enquiry_type: 'CONTACT', email: 'a@b.com', notification_sent: 1 }]]);

    const dedup = await enquiryService.createEnquiry(
      { enquiryType: 'CONTACT', fullName: 'A', email: 'a@b.com', phone: '9876543210', message: 'Hello world' },
      { idempotencyKey: 'dup-key-123456' },
    );
    expect(dedup).toEqual({
      id: 9,
      referenceCode: 'CNT-261215-ABCDEF',
      enquiryType: 'CONTACT',
      notificationSent: true,
      deduplicated: true,
    });

    fakePool.execute
      .mockRejectedValueOnce(dupErr)
      .mockResolvedValueOnce([[{ id: 9, reference_code: 'CNT-261215-ABCDEF', enquiry_type: 'CONTACT', email: 'other@b.com', notification_sent: 0 }]]);

    await expect(
      enquiryService.createEnquiry(
        { enquiryType: 'CONTACT', fullName: 'A', email: 'a@b.com', phone: '9876543210', message: 'Hello world' },
        { idempotencyKey: 'dup-key-123456' },
      ),
    ).rejects.toMatchObject({ statusCode: 409, code: 'IDEMPOTENCY_CONFLICT' });
  });

  it('subscribes newsletter, sends notification email, and returns dashboard stats with numeric coercion', async () => {
    fakePool.execute.mockResolvedValueOnce([{ affectedRows: 1 }]);
    const sub = await enquiryService.subscribeNewsletter({ email: 'news@example.com', source: 'footer', ipHash: 'h1' });
    expect(sub).toEqual({ email: 'news@example.com', status: 'ACTIVE', notificationSent: true });
    expect(sendMailMock).toHaveBeenCalledTimes(1);
    expect(sendMailMock.mock.calls[0][0].subject).toBe('New Newsletter Subscription – Grexotix');

    fakePool.execute
      .mockResolvedValueOnce([
        [
          {
            totalEnquiries: '12',
            newEnquiries: '4',
            pendingEnquiries: '3',
            resolvedEnquiries: '5',
            contactCount: '6',
            quoteCount: '0',
            trainingCount: '3',
            eventCount: '1',
            talentCount: '2',
            last7Days: '5',
          },
        ],
      ])
      .mockResolvedValueOnce([[{ activeSubscribers: '9' }]]);

    const stats = await enquiryService.getDashboardStats();
    expect(stats.totalEnquiries).toBe(12);
    expect(stats.activeSubscribers).toBe(9);
  });

  it('lists enquiries with filters, parses metadata_json, handles get/update/delete', async () => {
    const sampleRow = {
      id: 101,
      reference_code: 'CNT-261215-111111',
      enquiry_type: 'CONTACT',
      full_name: 'Arjun',
      organization: 'Acme',
      email: 'arjun@example.com',
      phone: '9876543210',
      whatsapp: null,
      country: 'India',
      interested_service: 'SEO',
      training_program: null,
      participants_count: null,
      training_format: 'Not Applicable',
      preferred_duration: null,
      preferred_date: null,
      message: '=SUM(A1)',
      metadata_json: '{"category":"SEO"}',
      source_page: '/contact-us',
      status: 'NEW',
      admin_notes: '',
      notification_sent: 1,
      created_at: new Date('2026-12-15T09:00:00Z'),
      updated_at: new Date('2026-12-15T09:00:00Z'),
    };

    fakePool.execute
      .mockResolvedValueOnce([[{ total: 1 }]])
      .mockResolvedValueOnce([[sampleRow]]);

    const list = await enquiryService.listEnquiries({ page: 1, pageSize: 20, search: 'Arjun', type: 'CONTACT', status: 'NEW' });
    expect(list.pagination).toEqual({ page: 1, pageSize: 20, totalItems: 1, totalPages: 1 });
    expect(list.data[0].metadata).toEqual({ category: 'SEO' });
    expect(list.data[0].notificationSent).toBe(true);

    // Not found
    fakePool.execute.mockResolvedValueOnce([[]]);
    await expect(enquiryService.getEnquiryById(999)).rejects.toMatchObject({ statusCode: 404, code: 'NOT_FOUND' });

    // Update enquiry (select existing, update, insert audit, re-select)
    fakePool.execute
      .mockResolvedValueOnce([[sampleRow]])
      .mockResolvedValueOnce([{ affectedRows: 1 }])
      .mockResolvedValueOnce([{ insertId: 1 }])
      .mockResolvedValueOnce([[{ ...sampleRow, status: 'CONTACTED', admin_notes: 'Called back' }]]);

    const updated = await enquiryService.updateEnquiry(101, { status: 'CONTACTED', adminNotes: 'Called back' }, 1, 'iphash');
    expect(updated.status).toBe('CONTACTED');
    expect(updated.adminNotes).toBe('Called back');

    // Delete enquiry
    fakePool.execute
      .mockResolvedValueOnce([[sampleRow]])
      .mockResolvedValueOnce([{ affectedRows: 1 }])
      .mockResolvedValueOnce([{ insertId: 2 }]);
    await enquiryService.deleteEnquiry(101, 1, 'iphash');
    expect(fakePool.execute.mock.calls.at(-2)[0]).toContain('DELETE FROM enquiries');

    // Export CSV neutralizes formula injection
    fakePool.execute.mockResolvedValueOnce([[sampleRow]]);
    const csv = await enquiryService.exportEnquiriesCsv({ search: '', type: 'ALL', status: 'ALL' });
    expect(csv.startsWith('\uFEFF')).toBe(true);
    expect(csv).toContain('"\'=SUM(A1)"');

    // Subscribers
    fakePool.execute.mockResolvedValueOnce([[{ id: 1, email: 'sub@example.com', status: 'ACTIVE', source: 'footer', created_at: '2026-12-15' }]]);
    const subs = await enquiryService.listSubscribers();
    expect(subs).toEqual([{ id: 1, email: 'sub@example.com', status: 'ACTIVE', source: 'footer', createdAt: '2026-12-15' }]);
  });
});

describe('authService', () => {
  let fakePool;

  beforeEach(async () => {
    await poolModule.closePool();
    fakePool = {
      execute: vi.fn(),
      query: vi.fn(),
      end: vi.fn().mockResolvedValue(undefined),
    };
    vi.spyOn(mysql, 'createPool').mockReturnValue(fakePool);
  });

  afterEach(async () => {
    await poolModule.closePool();
    vi.restoreAllMocks();
  });

  it('logs in active admin with matching password and creates session + audit log', async () => {
    const hash = await bcrypt.hash('StrongPass123!', 4);
    fakePool.execute
      .mockResolvedValueOnce([
        [
          {
            id: 1,
            full_name: 'Grexotix Admin',
            email: 'admin@grexotix.com',
            password_hash: hash,
            role: 'SUPER_ADMIN',
            is_active: 1,
            last_login_at: null,
          },
        ],
      ])
      .mockResolvedValueOnce([{ affectedRows: 0 }])
      .mockResolvedValueOnce([{ insertId: 10 }])
      .mockResolvedValueOnce([{ affectedRows: 1 }])
      .mockResolvedValueOnce([{ insertId: 20 }]);

    const result = await authService.loginAdmin({
      email: 'admin@grexotix.com',
      password: 'StrongPass123!',
      ipHash: 'iphash',
      userAgent: 'Vitest',
    });

    expect(result.token.length).toBeGreaterThanOrEqual(60);
    expect(result.user.email).toBe('admin@grexotix.com');
    expect(result.user.password_hash).toBeUndefined();
    expect(fakePool.execute).toHaveBeenCalledTimes(5);
  });

  it('rejects invalid password, inactive user, or unknown email with 401', async () => {
    const hash = await bcrypt.hash('StrongPass123!', 4);

    // Unknown user
    fakePool.execute.mockResolvedValueOnce([[]]);
    await expect(
      authService.loginAdmin({ email: 'nobody@grexotix.com', password: 'wrong' }),
    ).rejects.toMatchObject({ statusCode: 401, code: 'INVALID_CREDENTIALS' });

    // Inactive user
    fakePool.execute.mockResolvedValueOnce([
      [{ id: 2, full_name: 'Old', email: 'old@grexotix.com', password_hash: hash, role: 'STAFF', is_active: 0 }],
    ]);
    await expect(
      authService.loginAdmin({ email: 'old@grexotix.com', password: 'StrongPass123!' }),
    ).rejects.toMatchObject({ statusCode: 401, code: 'INVALID_CREDENTIALS' });

    // Wrong password
    fakePool.execute.mockResolvedValueOnce([
      [{ id: 1, full_name: 'Admin', email: 'admin@grexotix.com', password_hash: hash, role: 'SUPER_ADMIN', is_active: 1 }],
    ]);
    await expect(
      authService.loginAdmin({ email: 'admin@grexotix.com', password: 'wrongPassword' }),
    ).rejects.toMatchObject({ statusCode: 401, code: 'INVALID_CREDENTIALS' });
  });

  it('handles getSessionUser short/missing token and logoutAdmin cleanup', async () => {
    expect(await authService.getSessionUser(null)).toBeNull();
    expect(await authService.getSessionUser('short')).toBeNull();
    expect(fakePool.execute).not.toHaveBeenCalled();

    fakePool.execute.mockResolvedValueOnce([{ affectedRows: 1 }]).mockResolvedValueOnce([{ insertId: 5 }]);
    await authService.logoutAdmin('session-token-1234567890-abcdef', 1, 'iphash');
    expect(fakePool.execute.mock.calls[0][0]).toContain('DELETE FROM admin_sessions');
    expect(fakePool.execute.mock.calls[1][0]).toContain('ADMIN_LOGOUT');
  });
});
