const path = require('node:path');
const { createRequire } = require('node:module');
const backendRequire = createRequire(path.resolve(__dirname, '../../backend/package.json'));
const request = backendRequire('supertest');
const mysql = backendRequire('mysql2/promise');
const bcrypt = backendRequire('bcryptjs');
const nodemailer = backendRequire('nodemailer');
const poolModule = require('../../backend/src/database/pool');
const { env } = require('../../backend/src/config/env');
const { createApp } = require('../../backend/src/app');
const { resetTransporterCache } = require('../../backend/src/services/mailService');

describe('Grexotix REST API integration tests', () => {
  let fakePool;
  let app;
  let consoleSpy;
  let sendMailMock;
  const originalSmtp = { ...env.smtp };

  beforeEach(async () => {
    env.smtp.enabled = true;
    env.smtp.host = 'smtp.example.com';
    env.smtp.user = 'mailer@example.com';
    env.smtp.pass = 'test-pass';
    env.smtp.to = 'info@grexotix.com';
    sendMailMock = vi.fn().mockResolvedValue({ messageId: 'int-msg-1' });
    vi.spyOn(nodemailer, 'createTransport').mockReturnValue({ sendMail: sendMailMock });

    await poolModule.closePool();
    fakePool = {
      execute: vi.fn(),
      query: vi.fn(),
      end: vi.fn().mockResolvedValue(undefined),
    };
    vi.spyOn(mysql, 'createPool').mockReturnValue(fakePool);
    consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    app = createApp();
  });

  afterEach(async () => {
    resetTransporterCache();
    Object.assign(env.smtp, originalSmtp);
    consoleSpy.mockRestore();
    await poolModule.closePool();
    vi.restoreAllMocks();
  });

  it('serves root metadata, Helmet security headers, and hides x-powered-by', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
    expect(res.body.health).toBe('/api/health');
    expect(res.headers['x-powered-by']).toBeUndefined();
    expect(res.headers['x-content-type-options']).toBe('nosniff');
  });

  it('enforces CORS allowlist and denies unknown origins with 403', async () => {
    const allowed = await request(app).get('/').set('Origin', 'http://localhost:5173');
    expect(allowed.status).toBe(200);
    expect(allowed.headers['access-control-allow-origin']).toBe('http://localhost:5173');

    const preflight = await request(app)
      .options('/api/enquiries/contact')
      .set('Origin', 'http://localhost:5173')
      .set('Access-Control-Request-Method', 'POST');
    expect(preflight.status).toBe(204);
    expect(preflight.headers['access-control-allow-methods']).toContain('POST');

    const denied = await request(app).get('/').set('Origin', 'https://evil.example');
    expect(denied.status).toBe(403);
    expect(denied.body.error.code).toBe('CORS_DENIED');
  });

  it('reports /api/health as 200 ok or 503 degraded depending on DB ping', async () => {
    fakePool.query.mockResolvedValueOnce([[{ ok: 1 }]]);
    const ok = await request(app).get('/api/health');
    expect(ok.status).toBe(200);
    expect(ok.body.database).toBe('connected');

    fakePool.query.mockRejectedValueOnce(Object.assign(new Error('down'), { code: 'ECONNREFUSED' }));
    const down = await request(app).get('/api/health');
    expect(down.status).toBe(503);
    expect(down.body.database).toBe('unavailable');
  });

  it('returns 404 for unknown endpoints and removed /api/enquiries/quote route', async () => {
    const r1 = await request(app).get('/api/does-not-exist');
    expect(r1.status).toBe(404);
    expect(r1.body.error.code).toBe('ROUTE_NOT_FOUND');

    const r2 = await request(app).post('/api/enquiries/quote').send({});
    expect(r2.status).toBe(404);
  });

  it('handles malformed JSON cleanly with 400 INVALID_JSON', async () => {
    const res = await request(app)
      .post('/api/enquiries/contact')
      .set('Content-Type', 'application/json')
      .send('{"broken":');
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('INVALID_JSON');
  });

  it('validates, protects against spam, deduplicates, and stores contact enquiries', async () => {
    // Missing/invalid fields -> 422
    const invalid = await request(app).post('/api/enquiries/contact').send({ fullName: 'A', email: 'bad' });
    expect(invalid.status).toBe(422);
    expect(invalid.body.error.code).toBe('VALIDATION_ERROR');

    // Honeypot -> 400
    const bot = await request(app).post('/api/enquiries/contact').send({
      fullName: 'Spam Bot',
      email: 'bot@example.com',
      phone: '9876543210',
      message: 'Buy something right now please!',
      website: 'https://spam.example',
    });
    expect(bot.status).toBe(400);
    expect(bot.body.error.code).toBe('INVALID_SUBMISSION');

    // Submitted too fast -> 429
    const tooFast = await request(app).post('/api/enquiries/contact').send({
      fullName: 'Fast Bot',
      email: 'fast@example.com',
      phone: '9876543210',
      message: 'This submission was sent instantly.',
      formStartedAt: Date.now() - 100,
    });
    expect(tooFast.status).toBe(429);
    expect(tooFast.body.error.code).toBe('SUBMITTED_TOO_FAST');

    // Valid -> 201
    fakePool.execute.mockResolvedValueOnce([{ insertId: 55 }]).mockResolvedValueOnce([{ affectedRows: 1 }]);
    const ok = await request(app)
      .post('/api/enquiries/contact')
      .set('Idempotency-Key', 'contact-idem-12345')
      .send({
        fullName: 'Arjun Kumar',
        organization: 'Nilgiris Tech',
        email: 'arjun@example.com',
        phone: '+91 98765 43210',
        interestedService: 'Web Development',
        message: 'We need a corporate website redesign with admin portal.',
        formStartedAt: Date.now() - 5000,
      });
    expect(ok.status).toBe(201);
    expect(ok.body.data.referenceCode).toMatch(/^CNT-/);
    expect(ok.body.data.notificationSent).toBe(true);
    expect(ok.body.message).toContain('Thank you for contacting Grexotix!');
    expect(sendMailMock).toHaveBeenCalledTimes(1);
    expect(sendMailMock.mock.calls[0][0].to).toBe('info@grexotix.com');
    expect(sendMailMock.mock.calls[0][0].replyTo).toBe('arjun@example.com');

    // Also works when cPanel Passenger strips /api prefix
    fakePool.execute.mockResolvedValueOnce([{ insertId: 56 }]).mockResolvedValueOnce([{ affectedRows: 1 }]);
    const stripped = await request(app)
      .post('/enquiries/contact')
      .send({
        fullName: 'WordPress Client',
        email: 'wp@example.com',
        phone: '+91 98765 43210',
        interestedService: 'WordPress Development',
        sourcePage: '/services/wordpress-development',
        message: 'Need a responsive WordPress business website.',
        formStartedAt: Date.now() - 5000,
      });
    expect(stripped.status).toBe(201);
    expect(sendMailMock.mock.calls.at(-1)[0].subject).toBe('New WordPress Development Enquiry – Grexotix');

    // Returns 503 EMAIL_DELIVERY_FAILED when SMTP is unavailable
    env.smtp.enabled = false;
    fakePool.execute.mockResolvedValueOnce([{ insertId: 57 }]);
    const smtpDown = await request(app)
      .post('/api/enquiries/contact')
      .send({
        fullName: 'Arjun Kumar',
        email: 'arjun@example.com',
        phone: '+91 98765 43210',
        message: 'Testing SMTP unavailable response.',
        formStartedAt: Date.now() - 5000,
      });
    expect(smtpDown.status).toBe(503);
    expect(smtpDown.body.error.code).toBe('EMAIL_DELIVERY_FAILED');
    env.smtp.enabled = true;

    // Database connection failure -> 503
    fakePool.execute.mockRejectedValueOnce(Object.assign(new Error('refused'), { code: 'ECONNREFUSED' }));
    const dbDown = await request(app).post('/api/enquiries/contact').send({
      fullName: 'Arjun Kumar',
      email: 'arjun@example.com',
      phone: '+91 98765 43210',
      message: 'Testing graceful DB unavailable handling.',
      formStartedAt: Date.now() - 5000,
    });
    expect(dbDown.status).toBe(503);
    expect(dbDown.body.error.code).toBe('SERVICE_UNAVAILABLE');
  });

  it('supports training, event registration, career, internship, and newsletter endpoints', async () => {
    fakePool.execute.mockResolvedValue([{ insertId: 77 }]);

    const trn = await request(app).post('/api/enquiries/training').send({
      institutionName: 'Heritage College',
      contactPerson: 'Dr. Kavitha',
      email: 'kavitha@college.edu',
      phone: '9443011223',
      trainingRequirement: 'Placement-Oriented Training Program',
      participantsCount: 150,
      trainingFormat: 'Offline',
      formStartedAt: Date.now() - 5000,
    });
    expect(trn.status).toBe(201);
    expect(trn.body.data.referenceCode).toMatch(/^TRN-/);

    const evt = await request(app).post('/api/enquiries/event-registration').send({
      fullName: 'Meera S',
      email: 'meera@college.edu',
      phone: '9876543210',
      whatsapp: '9876543210',
      institutionName: 'Arts College',
      designation: 'Professor',
      trainingCategories: ['AI Awareness'],
      preferredMode: 'Hybrid',
      participantsCount: 60,
      preferredDuration: '2 Days',
      referralSource: 'Website',
      agreeTerms: true,
      formStartedAt: Date.now() - 5000,
    });
    expect(evt.status).toBe(201);
    expect(evt.body.data.referenceCode).toMatch(/^EVT-/);

    const job = await request(app).post('/api/enquiries/career').send({
      fullName: 'Karthik R',
      email: 'karthik@example.com',
      phone: '9876543210',
      position: 'Frontend Developer',
      experienceLevel: 'Fresher',
      message: 'Excited to apply for the frontend developer opening.',
      formStartedAt: Date.now() - 5000,
    });
    expect(job.status).toBe(201);
    expect(job.body.data.referenceCode).toMatch(/^JOB-/);

    const intern = await request(app).post('/api/enquiries/internship').send({
      fullName: 'Divya P',
      email: 'divya@college.edu',
      phone: '9876543210',
      internshipType: 'With Training',
      institutionName: 'PSG Tech',
      degree: 'B.E.',
      department: 'CSE',
      yearOfStudy: '3rd Year',
      coreTrack: 'Web Development',
      duration: '30 days',
      joiningTimeline: 'Within 10 days',
      referredThrough: 'Individual Approach',
      formStartedAt: Date.now() - 5000,
    });
    expect(intern.status).toBe(201);
    expect(intern.body.data.referenceCode).toMatch(/^INT-/);

    const news = await request(app).post('/api/enquiries/newsletter').send({ email: 'reader@example.com' });
    expect(news.status).toBe(201);
    expect(news.body.data.status).toBe('ACTIVE');
  });

  it('supports multipart PDF resume upload on /api/enquiries/career and rejects invalid file types', async () => {
    const { deleteResumeFile } = require('../../backend/src/middleware/uploadResume');
    let savedKey = null;
    fakePool.execute
      .mockImplementationOnce(async (_sql, params) => {
        // resume_storage_key param index is 19
        savedKey = params.find((p) => typeof p === 'string' && /^[a-f0-9-]{36}\.pdf$/i.test(p)) || null;
        return [{ insertId: 88 }];
      })
      .mockResolvedValueOnce([{ affectedRows: 1 }]);

    const uploadOk = await request(app)
      .post('/api/enquiries/career')
      .field('fullName', 'Priya Dev')
      .field('email', 'priya@example.com')
      .field('phone', '9876543210')
      .field('position', 'Full Stack Developer')
      .field('experienceLevel', 'Experienced')
      .field('yearsOfExperience', '3 Years')
      .field('message', 'Experienced React and Node.js developer applying with resume.')
      .field('formStartedAt', String(Date.now() - 5000))
      .attach('resume', Buffer.from('%PDF-1.7 resume content'), {
        filename: 'priya-resume.pdf',
        contentType: 'application/pdf',
      });

    expect(uploadOk.status).toBe(201);
    expect(uploadOk.body.data.resume?.originalName).toBe('priya-resume.pdf');
    expect(savedKey).toMatch(/^[a-f0-9-]{36}\.pdf$/);
    const careerMail = sendMailMock.mock.calls.at(-1)[0];
    expect(careerMail.to).toBe('info@grexotix.com');
    expect(careerMail.replyTo).toBe('priya@example.com');
    expect(careerMail.subject).toBe('New Job Application – Grexotix');
    expect(careerMail.attachments).toHaveLength(1);
    expect(careerMail.attachments[0].filename).toBe('priya-resume.pdf');
    if (savedKey) await deleteResumeFile(savedKey);

    const badExt = await request(app)
      .post('/api/enquiries/career')
      .field('fullName', 'Priya Dev')
      .field('email', 'priya@example.com')
      .field('phone', '9876543210')
      .field('position', 'Developer')
      .field('experienceLevel', 'Fresher')
      .field('message', 'Trying to attach an invalid executable file.')
      .field('formStartedAt', String(Date.now() - 5000))
      .attach('resume', Buffer.from('plain text'), {
        filename: 'resume.txt',
        contentType: 'text/plain',
      });
    expect(badExt.status).toBe(422);
    expect(badExt.body.error.code).toBe('INVALID_FILE_TYPE');
  });

  it('denies unauthenticated admin routes and completes login -> CRUD -> CSV -> logout', async () => {
    const unauthDash = await request(app).get('/api/admin/dashboard');
    expect(unauthDash.status).toBe(401);

    const meAnon = await request(app).get('/api/auth/me');
    expect(meAnon.status).toBe(200);
    expect(meAnon.body.data.user).toBeNull();

    // Login
    const hash = await bcrypt.hash('TestAdmin#2026', 4);
    fakePool.execute
      .mockResolvedValueOnce([
        [{ id: 1, full_name: 'Admin', email: 'admin@grexotix.test', password_hash: hash, role: 'SUPER_ADMIN', is_active: 1, last_login_at: null }],
      ])
      .mockResolvedValueOnce([{ affectedRows: 0 }])
      .mockResolvedValueOnce([{ insertId: 1 }])
      .mockResolvedValueOnce([{ affectedRows: 1 }])
      .mockResolvedValueOnce([{ insertId: 2 }]);

    const loginRes = await request(app)
      .post('/api/auth/login')
      .send({ email: 'admin@grexotix.test', password: 'TestAdmin#2026' });
    expect(loginRes.status).toBe(200);
    const cookie = loginRes.headers['set-cookie']?.[0];
    expect(cookie).toContain('HttpOnly');
    expect(cookie).toContain(env.session.cookieName);

    const sessionRow = [
      { id: 1, full_name: 'Admin', email: 'admin@grexotix.test', role: 'SUPER_ADMIN', is_active: 1, last_login_at: null, session_id: 1 },
    ];
    const sampleEnquiry = {
      id: 101,
      reference_code: 'CNT-261215-A1B2C3',
      enquiry_type: 'CONTACT',
      full_name: 'Arjun',
      organization: 'Nilgiris Tech',
      email: 'arjun@example.com',
      phone: '9876543210',
      whatsapp: null,
      country: 'India',
      interested_service: 'Web Development',
      training_program: null,
      participants_count: null,
      training_format: 'Not Applicable',
      preferred_duration: null,
      preferred_date: null,
      message: '=2+2 formula attempt',
      metadata_json: null,
      source_page: '/contact-us',
      status: 'NEW',
      admin_notes: '',
      notification_sent: 1,
      created_at: new Date('2026-12-15T09:00:00Z'),
      updated_at: new Date('2026-12-15T09:00:00Z'),
    };

    // Dashboard
    fakePool.execute
      .mockResolvedValueOnce([sessionRow])
      .mockResolvedValueOnce([[{ totalEnquiries: 1, newEnquiries: 1, pendingEnquiries: 0, resolvedEnquiries: 0, contactCount: 1, quoteCount: 0, trainingCount: 0, eventCount: 0, talentCount: 0, last7Days: 1 }]])
      .mockResolvedValueOnce([[{ activeSubscribers: 2 }]]);
    const dash = await request(app).get('/api/admin/dashboard').set('Cookie', cookie);
    expect(dash.status).toBe(200);
    expect(dash.body.data.totalEnquiries).toBe(1);

    // Invalid ID -> 400
    fakePool.execute.mockResolvedValueOnce([sessionRow]);
    const badId = await request(app).get('/api/admin/enquiries/abc').set('Cookie', cookie);
    expect(badId.status).toBe(400);
    expect(badId.body.error.code).toBe('INVALID_ID');

    // List enquiries
    fakePool.execute
      .mockResolvedValueOnce([sessionRow])
      .mockResolvedValueOnce([[{ total: 1 }]])
      .mockResolvedValueOnce([[sampleEnquiry]]);
    const list = await request(app).get('/api/admin/enquiries?type=CONTACT&status=NEW').set('Cookie', cookie);
    expect(list.status).toBe(200);
    expect(list.body.data).toHaveLength(1);

    // Patch enquiry
    fakePool.execute
      .mockResolvedValueOnce([sessionRow])
      .mockResolvedValueOnce([[sampleEnquiry]])
      .mockResolvedValueOnce([{ affectedRows: 1 }])
      .mockResolvedValueOnce([{ insertId: 3 }])
      .mockResolvedValueOnce([[{ ...sampleEnquiry, status: 'IN_PROGRESS' }]]);
    const patch = await request(app)
      .patch('/api/admin/enquiries/101')
      .set('Cookie', cookie)
      .send({ status: 'IN_PROGRESS' });
    expect(patch.status).toBe(200);
    expect(patch.body.data.status).toBe('IN_PROGRESS');

    // CSV export
    fakePool.execute
      .mockResolvedValueOnce([sessionRow])
      .mockResolvedValueOnce([[sampleEnquiry]]);
    const csv = await request(app).get('/api/admin/enquiries-export').set('Cookie', cookie);
    expect(csv.status).toBe(200);
    expect(csv.headers['content-type']).toContain('text/csv');
    expect(csv.text).toContain('"\'=2+2 formula attempt"');

    // Delete enquiry
    fakePool.execute
      .mockResolvedValueOnce([sessionRow])
      .mockResolvedValueOnce([[sampleEnquiry]])
      .mockResolvedValueOnce([{ affectedRows: 1 }])
      .mockResolvedValueOnce([{ insertId: 4 }]);
    const del = await request(app).delete('/api/admin/enquiries/101').set('Cookie', cookie);
    expect(del.status).toBe(200);
    expect(del.body.data.deleted).toBe(true);

    // Logout
    fakePool.execute.mockResolvedValueOnce([{ affectedRows: 1 }]);
    const logout = await request(app).post('/api/auth/logout').set('Cookie', cookie);
    expect(logout.status).toBe(200);
    expect(logout.body.data.loggedOut).toBe(true);
  });

  it('rate limits repeated auth login attempts with 429', async () => {
    fakePool.execute.mockResolvedValue([[]]);
    let lastStatus = 0;
    for (let i = 0; i < 11; i += 1) {
      const res = await request(app)
        .post('/api/auth/login')
        .send({ email: 'brute@example.com', password: 'wrongpassword' });
      lastStatus = res.status;
    }
    expect(lastStatus).toBe(429);
  }, 15000);
});
