import { api, ApiError, createIdempotencyKey } from '../../../frontend/src/services/api';

function mockJsonResponse(status, body, contentType = 'application/json') {
  return {
    ok: status >= 200 && status < 300,
    status,
    headers: { get: (name) => (name.toLowerCase() === 'content-type' ? contentType : null) },
    json: async () => body,
  };
}

describe('frontend API service', () => {
  test('createIdempotencyKey returns non-empty unique keys', () => {
    const k1 = createIdempotencyKey();
    const k2 = createIdempotencyKey();
    expect(typeof k1).toBe('string');
    expect(k1.length).toBeGreaterThanOrEqual(8);
    expect(k1).not.toBe(k2);
  });

  test('sends JSON body, Idempotency-Key header, and credentials include on POST endpoints', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      mockJsonResponse(201, { data: { referenceCode: 'CNT-1' } }),
    );

    await api.submitContact({ fullName: 'Test' }, 'idem-12345678');
    expect(fetchSpy).toHaveBeenCalledWith(
      '/api/enquiries/contact',
      expect.objectContaining({
        method: 'POST',
        credentials: 'include',
        headers: expect.objectContaining({
          'Content-Type': 'application/json',
          'Idempotency-Key': 'idem-12345678',
        }),
        body: JSON.stringify({ fullName: 'Test' }),
      }),
    );

    await api.submitTraining({ institutionName: 'ABC' }, 'idem-2');
    await api.submitEventRegistration({ fullName: 'Evt' }, 'idem-3');
    await api.submitCareer({ position: 'Dev' }, 'idem-4');
    await api.submitInternship({ coreTrack: 'Web' }, 'idem-5');
    await api.submitNewsletter({ email: 'a@b.com' });
    await api.authLogin({ email: 'admin@b.com', password: 'pw' });
    await api.authLogout();
    await api.authMe();
    await api.adminDashboard();
    await api.adminGetEnquiry(10);
    await api.adminUpdateEnquiry(10, { status: 'RESOLVED' });
    await api.adminDeleteEnquiry(10);
    await api.adminSubscribers();
    expect(fetchSpy).toHaveBeenCalledTimes(14);
  });

  test('builds filtered query string for adminEnquiries and adminExportUrl', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      mockJsonResponse(200, { data: [], pagination: {} }),
    );

    await api.adminEnquiries({ page: 2, search: 'Ooty', type: 'CONTACT', status: '', empty: null });
    expect(fetchSpy.mock.calls[0][0]).toBe('/api/admin/enquiries?page=2&search=Ooty&type=CONTACT');

    const exportUrl = api.adminExportUrl({ type: 'TRAINING', status: 'NEW', skip: undefined });
    expect(exportUrl).toBe('/api/admin/enquiries-export?type=TRAINING&status=NEW');
    expect(api.adminResumeUrl(42)).toBe('/api/admin/enquiries/42/resume');
  });

  test('sends FormData without overriding Content-Type header for career resume uploads', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      mockJsonResponse(201, { data: { referenceCode: 'JOB-1' } }),
    );
    const fd = new FormData();
    fd.append('fullName', 'Candidate');
    await api.submitCareer(fd, 'idem-fd-123');
    const opts = fetchSpy.mock.calls[0][1];
    expect(opts.body).toBe(fd);
    expect(opts.headers['Content-Type']).toBeUndefined();
    expect(opts.headers['Idempotency-Key']).toBe('idem-fd-123');
  });

  test('throws structured ApiError for HTTP error JSON and non-JSON responses', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      mockJsonResponse(422, {
        error: { code: 'VALIDATION_ERROR', message: 'Check fields.', details: { email: ['Invalid'] } },
      }),
    );

    await expect(api.submitContact({})).rejects.toMatchObject({
      name: 'ApiError',
      status: 422,
      code: 'VALIDATION_ERROR',
      message: 'Check fields.',
      details: { email: ['Invalid'] },
    });

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      mockJsonResponse(502, null, 'text/html'),
    );
    await expect(api.adminDashboard()).rejects.toMatchObject({
      status: 502,
      code: 'REQUEST_FAILED',
      message: 'Request failed (502). Please try again or email info@grexotix.com directly.',
    });

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      mockJsonResponse(404, null, 'text/html'),
    );
    await expect(api.submitContact({})).rejects.toMatchObject({
      status: 404,
      code: 'REQUEST_FAILED',
      message: 'The submission service is currently unavailable (404). Please try again shortly or email info@grexotix.com directly.',
    });

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      mockJsonResponse(405, null, 'text/html'),
    );
    await expect(api.submitContact({})).rejects.toMatchObject({
      status: 405,
      code: 'REQUEST_FAILED',
      message: 'The submission service is currently unable to accept POST requests (405). Please try again shortly or email info@grexotix.com directly.',
    });
  });

  test('throws NETWORK_ERROR ApiError when fetch rejects', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new TypeError('Failed to fetch'));
    await expect(api.authMe()).rejects.toBeInstanceOf(ApiError);

    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new TypeError('offline'));
    await expect(api.authMe()).rejects.toMatchObject({
      status: 0,
      code: 'NETWORK_ERROR',
    });
  });
});
