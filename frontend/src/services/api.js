const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');

export class ApiError extends Error {
  constructor(message, { status = 0, code = 'NETWORK_ERROR', details = null } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export function createIdempotencyKey() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `gx-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}

async function request(path, { method = 'GET', body, headers = {}, idempotencyKey } = {}) {
  const reqHeaders = { ...headers };
  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;
  if (body !== undefined && !isFormData) {
    reqHeaders['Content-Type'] = 'application/json';
  }
  if (idempotencyKey) {
    reqHeaders['Idempotency-Key'] = idempotencyKey;
  }

  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      method,
      headers: reqHeaders,
      credentials: 'include',
      body: body !== undefined ? (isFormData ? body : JSON.stringify(body)) : undefined,
    });
  } catch {
    throw new ApiError(
      'Unable to reach the server right now. Please check your connection or contact us directly at info@grexotix.com.',
      { status: 0, code: 'NETWORK_ERROR' },
    );
  }

  const contentType = response.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json');
  const data = isJson ? await response.json().catch(() => null) : null;

  if (!response.ok) {
    const errPayload = data?.error || {};
    const fallbackMessage =
      !isJson && response.status === 404
        ? 'The submission service is currently unavailable (404). Please try again shortly or email info@grexotix.com directly.'
        : !isJson && response.status === 405
          ? 'The submission service is currently unable to accept POST requests (405). Please try again shortly or email info@grexotix.com directly.'
          : `Request failed (${response.status}). Please try again or email info@grexotix.com directly.`;
    throw new ApiError(
      errPayload.message || fallbackMessage,
      {
        status: response.status,
        code: errPayload.code || 'REQUEST_FAILED',
        details: errPayload.details || null,
      },
    );
  }

  return data;
}

export const api = {
  submitContact: (payload, idempotencyKey) =>
    request('/api/enquiries/contact', { method: 'POST', body: payload, idempotencyKey }),
  submitTraining: (payload, idempotencyKey) =>
    request('/api/enquiries/training', { method: 'POST', body: payload, idempotencyKey }),
  submitEventRegistration: (payload, idempotencyKey) =>
    request('/api/enquiries/event-registration', { method: 'POST', body: payload, idempotencyKey }),
  submitCareer: (payload, idempotencyKey) =>
    request('/api/enquiries/career', { method: 'POST', body: payload, idempotencyKey }),
  submitInternship: (payload, idempotencyKey) =>
    request('/api/enquiries/internship', { method: 'POST', body: payload, idempotencyKey }),
  submitNewsletter: (payload) =>
    request('/api/enquiries/newsletter', { method: 'POST', body: payload }),

  authMe: () => request('/api/auth/me'),
  authLogin: (payload) => request('/api/auth/login', { method: 'POST', body: payload }),
  authLogout: () => request('/api/auth/logout', { method: 'POST' }),

  adminDashboard: () => request('/api/admin/dashboard'),
  adminEnquiries: (params = {}) => {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') qs.set(k, String(v));
    });
    return request(`/api/admin/enquiries?${qs.toString()}`);
  },
  adminGetEnquiry: (id) => request(`/api/admin/enquiries/${id}`),
  adminResumeUrl: (id) => `${API_BASE}/api/admin/enquiries/${id}/resume`,
  adminUpdateEnquiry: (id, payload) =>
    request(`/api/admin/enquiries/${id}`, { method: 'PATCH', body: payload }),
  adminDeleteEnquiry: (id) =>
    request(`/api/admin/enquiries/${id}`, { method: 'DELETE' }),
  adminSubscribers: () => request('/api/admin/subscribers'),
  adminExportUrl: (params = {}) => {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') qs.set(k, String(v));
    });
    return `${API_BASE}/api/admin/enquiries-export?${qs.toString()}`;
  },
};
