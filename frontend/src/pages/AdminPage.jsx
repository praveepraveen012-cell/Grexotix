import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Eye,
  Loader2,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import Seo from '../components/Seo';
import Button from '../components/ui/Button';
import { SITE } from '../data/site';
import { api } from '../services/api';

const STATUS_BADGES = {
  NEW: 'bg-[#0E2244] text-white border-white/30',
  IN_PROGRESS: 'bg-amber-500/15 text-amber-200 border-amber-400/35',
  CONTACTED: 'bg-white/12 text-[#C8D4E6] border-white/25',
  RESOLVED: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35',
  ARCHIVED: 'bg-white/[0.06] text-[#C8D4E6] border-white/14',
};

const INPUT_CLASS = 'gx-input';

function formatDate(val) {
  if (!val) return '—';
  const d = new Date(val);
  if (Number.isNaN(d.getTime())) return String(val);
  return d.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
}

export default function AdminPage() {
  const [authState, setAuthState] = useState({ loading: true, user: null });
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [stats, setStats] = useState(null);
  const [enquiries, setEnquiries] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pageSize: 20, totalItems: 0, totalPages: 1 });
  const [filters, setFilters] = useState({ search: '', type: 'ALL', status: 'ALL', page: 1 });
  const [listLoading, setListLoading] = useState(false);
  const [listError, setListError] = useState('');

  const [selected, setSelected] = useState(null);
  const [editStatus, setEditStatus] = useState('NEW');
  const [editNotes, setEditNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [actionNotice, setActionNotice] = useState('');

  const checkSession = useCallback(async () => {
    try {
      const res = await api.authMe();
      setAuthState({ loading: false, user: res?.data?.user || null });
    } catch {
      setAuthState({ loading: false, user: null });
    }
  }, []);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  const loadData = useCallback(async () => {
    if (!authState.user) return;
    setListLoading(true);
    setListError('');
    try {
      const [dashRes, listRes] = await Promise.all([
        api.adminDashboard(),
        api.adminEnquiries(filters),
      ]);
      setStats(dashRes.data);
      setEnquiries(listRes.data || []);
      setPagination(listRes.pagination || { page: 1, pageSize: 20, totalItems: 0, totalPages: 1 });
    } catch (err) {
      if (err.status === 401) {
        setAuthState({ loading: false, user: null });
      } else {
        setListError(err.message);
      }
    } finally {
      setListLoading(false);
    }
  }, [authState.user, filters]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      const res = await api.authLogin(loginForm);
      setAuthState({ loading: false, user: res.data.user });
      setLoginForm({ email: '', password: '' });
    } catch (err) {
      setLoginError(err.message);
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await api.authLogout();
    } finally {
      setAuthState({ loading: false, user: null });
      setStats(null);
      setEnquiries([]);
      setSelected(null);
    }
  };

  const openDetail = (row) => {
    setSelected(row);
    setEditStatus(row.status);
    setEditNotes(row.adminNotes || '');
    setActionNotice('');
  };

  const saveEnquiry = async () => {
    if (!selected) return;
    setSaving(true);
    setActionNotice('');
    try {
      const res = await api.adminUpdateEnquiry(selected.id, {
        status: editStatus,
        adminNotes: editNotes,
      });
      setSelected(res.data);
      setActionNotice('Saved changes.');
      loadData();
    } catch (err) {
      setActionNotice(err.message);
    } finally {
      setSaving(false);
    }
  };

  const deleteEnquiry = async (row) => {
    if (!window.confirm(`Delete enquiry ${row.referenceCode} from ${row.fullName}? This cannot be undone.`)) return;
    try {
      await api.adminDeleteEnquiry(row.id);
      if (selected?.id === row.id) setSelected(null);
      loadData();
    } catch (err) {
      setListError(err.message);
    }
  };

  if (authState.loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-white/[0.045]">
        <Loader2 className="h-8 w-8 animate-spin text-white" aria-label="Checking session" />
      </div>
    );
  }

  if (!authState.user) {
    return (
      <>
        <Seo title="Admin Sign In" description="Protected Grexotix enquiry management portal." path="/admin" noIndex />
        <section className="flex min-h-[78vh] items-center justify-center gx-section-alt px-4 py-16">
          <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0E2244] p-8 shadow-[var(--shadow-card)] gx-card-hover">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center rounded-md bg-white px-3 py-1.5">
                <img src={SITE.logo} alt="Grexotix" className="h-8 w-auto object-contain" />
              </span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-[#C8D4E6]">
                <Lock className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <h1 className="mt-6 text-2xl font-bold text-white">Admin Enquiry Portal</h1>
            <p className="mt-1.5 text-sm text-body-muted">
              Sign in with your authorized administrator account to manage website enquiries.
            </p>

            {loginError && (
              <div role="alert" className="mt-5 flex items-start gap-2 rounded-lg border border-red-400/35 bg-red-500/15 p-3 text-sm text-red-100">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label htmlFor="admin-email" className="mb-1.5 block text-xs font-semibold tracking-wide text-white uppercase">
                  Email Address
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm((p) => ({ ...p, email: e.target.value }))}
                  className={`${INPUT_CLASS} w-full`}
                />
              </div>
              <div>
                <label htmlFor="admin-password" className="mb-1.5 block text-xs font-semibold tracking-wide text-white uppercase">
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm((p) => ({ ...p, password: e.target.value }))}
                  className={`${INPUT_CLASS} w-full`}
                />
              </div>
              <Button type="submit" variant="navy" size="lg" disabled={loggingIn} className="w-full">
                {loggingIn ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Lock className="h-4 w-4" aria-hidden="true" />}
                Sign In Securely
              </Button>
            </form>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <Seo title="Admin Dashboard — Enquiries" description="Protected Grexotix Admin Dashboard." path="/admin" noIndex />
      <section className="min-h-[82vh] gx-section-alt py-10">
        <div className="gx-container">
          {/* Top Bar */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white sm:text-3xl">Enquiry Management Dashboard</h1>
              <p className="mt-1 text-sm text-body-muted">
                Signed in as <strong className="text-white">{authState.user.fullName}</strong> ({authState.user.email})
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Button variant="outline" size="sm" onClick={loadData}>
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                Refresh
              </Button>
              <a
                href={api.adminExportUrl({ search: filters.search, type: filters.type, status: filters.status })}
                className="gx-btn-hover inline-flex items-center gap-2 rounded-lg border border-white/25 bg-[#0E2244] px-4 py-2 font-heading text-sm font-semibold text-white hover:border-white/45 hover:bg-[#142D57]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Export CSV
              </a>
              <Button variant="navy" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Sign Out
              </Button>
            </div>
          </div>

          {/* KPI Cards */}
          {stats && (
            <div className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-5">
              {[
                ['Total Enquiries', stats.totalEnquiries, 'text-white'],
                ['New', stats.newEnquiries, 'text-[#C8D4E6]'],
                ['Pending / Active', stats.pendingEnquiries, 'text-[#F2C230]'],
                ['Resolved', stats.resolvedEnquiries, 'text-emerald-300'],
                ['Subscribers', stats.activeSubscribers, 'text-white'],
              ].map(([label, val, color]) => (
                <div key={label} className="rounded-xl border border-white/15 bg-[#0E2244] p-5 shadow-[var(--shadow-card)] gx-card-hover">
                  <p className="text-xs font-semibold tracking-wider text-body-muted uppercase">{label}</p>
                  <p className={`mt-2 font-heading text-3xl font-bold ${color}`}>{val}</p>
                </div>
              ))}
            </div>
          )}

          {/* Filters */}
          <div className="mt-7 flex flex-col gap-3 rounded-xl border border-white/15 bg-[#0E2244] p-4 shadow-[var(--shadow-card)] gx-card-hover md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#C8D4E6]/80" aria-hidden="true" />
              <input
                type="search"
                value={filters.search}
                onChange={(e) => setFilters((p) => ({ ...p, search: e.target.value, page: 1 }))}
                placeholder="Search name, email, ref code, organisation..."
                className={`${INPUT_CLASS} w-full pl-9`}
              />
            </div>
            <select
              aria-label="Filter by enquiry type"
              value={filters.type}
              onChange={(e) => setFilters((p) => ({ ...p, type: e.target.value, page: 1 }))}
              className={INPUT_CLASS}
            >
              <option value="ALL">All Types</option>
              <option value="CONTACT">Contact</option>
              <option value="QUOTE">Quote</option>
              <option value="TRAINING">Training (C2C)</option>
              <option value="EVENT">Event Registration</option>
              <option value="CAREER">Career</option>
              <option value="INTERNSHIP">Internship</option>
            </select>
            <select
              aria-label="Filter by status"
              value={filters.status}
              onChange={(e) => setFilters((p) => ({ ...p, status: e.target.value, page: 1 }))}
              className={INPUT_CLASS}
            >
              <option value="ALL">All Statuses</option>
              <option value="NEW">New</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="CONTACTED">Contacted</option>
              <option value="RESOLVED">Resolved</option>
              <option value="ARCHIVED">Archived</option>
            </select>
          </div>

          {listError && (
            <div role="alert" className="mt-5 flex items-center gap-2 rounded-lg border border-red-400/35 bg-red-500/15 p-3.5 text-sm text-red-100">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{listError}</span>
            </div>
          )}

          {/* Table */}
          <div className="mt-5 overflow-hidden rounded-xl border border-white/15 bg-[#0E2244] shadow-[var(--shadow-card)] gx-card-hover">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] border-collapse text-left text-sm">
                <thead className="bg-[#0E2244] text-xs tracking-wider text-white/90 uppercase">
                  <tr>
                    <th className="px-4 py-3.5">Ref</th>
                    <th className="px-4 py-3.5">Type</th>
                    <th className="px-4 py-3.5">Contact</th>
                    <th className="px-4 py-3.5">Organisation / Topic</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5">Submitted</th>
                    <th className="px-4 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {listLoading ? (
                    <tr>
                      <td colSpan={7} className="px-4 py-12 text-center text-body-muted">
                        <Loader2 className="mx-auto h-6 w-6 animate-spin text-white" aria-hidden="true" />
                      </td>
                    </tr>
                  ) : enquiries.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-4 py-12 text-center text-body-muted">
                        No enquiries match the selected filters.
                      </td>
                    </tr>
                  ) : (
                    enquiries.map((row) => (
                      <tr key={row.id} className="hover:bg-white/[0.05]">
                        <td className="px-4 py-3 font-mono text-xs font-semibold text-white">{row.referenceCode}</td>
                        <td className="px-4 py-3">
                          <span className="rounded bg-white/[0.08] px-2 py-0.5 text-xs font-bold text-white">
                            {row.enquiryType}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <p className="font-semibold text-white">{row.fullName}</p>
                          <p className="text-xs text-body-muted">{row.email}</p>
                        </td>
                        <td className="px-4 py-3">
                          <p className="font-medium text-white">{row.organization || '—'}</p>
                          <p className="max-w-[220px] truncate text-xs text-body-muted">
                            {row.trainingProgram || row.interestedService || '—'}
                          </p>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${STATUS_BADGES[row.status] || STATUS_BADGES.NEW}`}>
                            {row.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-xs text-body-muted">{formatDate(row.createdAt)}</td>
                        <td className="px-4 py-3 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => openDetail(row)}
                              aria-label={`View ${row.referenceCode}`}
                              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/15 text-white hover:bg-white/[0.1]"
                            >
                              <Eye className="h-4 w-4" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteEnquiry(row)}
                              aria-label={`Delete ${row.referenceCode}`}
                              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-red-400/35 text-red-300 hover:bg-red-500/15"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 px-4 py-3 text-xs text-body-muted">
              <span>
                Showing page {pagination.page} of {pagination.totalPages} ({pagination.totalItems} total)
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={pagination.page <= 1}
                  onClick={() => setFilters((p) => ({ ...p, page: Math.max(1, p.page - 1) }))}
                  className="cursor-pointer rounded-md border border-white/15 px-3 py-1 font-semibold text-white disabled:opacity-40"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={pagination.page >= pagination.totalPages}
                  onClick={() => setFilters((p) => ({ ...p, page: p.page + 1 }))}
                  className="cursor-pointer rounded-md border border-white/15 px-3 py-1 font-semibold text-white disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061124]/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0E2244] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close detail"
              className="absolute top-4 right-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 text-white hover:bg-white/[0.1]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <span className="font-mono text-xs font-bold text-[#C8D4E6]">{selected.referenceCode} · {selected.enquiryType}</span>
            <h2 className="mt-1 text-2xl font-bold text-white">{selected.fullName}</h2>
            <p className="text-sm text-body-muted">{formatDate(selected.createdAt)} · Source: {selected.sourcePage || '—'}</p>

            <dl className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-white/15 bg-white/[0.045] p-4 text-sm sm:grid-cols-2">
              <div><dt className="text-xs font-bold text-body-muted uppercase">Email</dt><dd className="text-white">{selected.email}</dd></div>
              <div><dt className="text-xs font-bold text-body-muted uppercase">Phone</dt><dd className="text-white">{selected.phone}</dd></div>
              <div><dt className="text-xs font-bold text-body-muted uppercase">Organisation</dt><dd className="text-white">{selected.organization || '—'}</dd></div>
              <div><dt className="text-xs font-bold text-body-muted uppercase">Country</dt><dd className="text-white">{selected.country || '—'}</dd></div>
              <div><dt className="text-xs font-bold text-body-muted uppercase">Service / Program</dt><dd className="text-white">{selected.trainingProgram || selected.interestedService || '—'}</dd></div>
              <div><dt className="text-xs font-bold text-body-muted uppercase">Format / Count</dt><dd className="text-white">{selected.trainingFormat || '—'} {selected.participantsCount ? `· ${selected.participantsCount} learners` : ''}</dd></div>
            </dl>

            <div className="mt-5">
              <p className="text-xs font-bold tracking-wider text-white uppercase">Message / Requirements</p>
              <p className="mt-1.5 whitespace-pre-line rounded-lg border border-white/15 bg-[#0E2244] p-3.5 text-sm text-body">
                {selected.message}
              </p>
            </div>

            {selected.resume && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/20 bg-white/10 p-4">
                <div className="min-w-0">
                  <p className="text-xs font-bold tracking-wider text-white uppercase">Attached Resume / Portfolio</p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-white">{selected.resume.originalName}</p>
                  <p className="text-xs text-body-muted">
                    {selected.resume.sizeBytes ? `${(selected.resume.sizeBytes / 1024).toFixed(1)} KB` : 'File attached'}
                  </p>
                </div>
                <a
                  href={api.adminResumeUrl(selected.id)}
                  className="gx-btn-hover inline-flex items-center gap-2 rounded-lg border border-white/25 bg-[#0E2244] px-4 py-2 text-xs font-bold text-white hover:border-white/45 hover:bg-[#142D57]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </a>
              </div>
            )}

            {selected.metadata && (
              <div className="mt-4">
                <p className="text-xs font-bold tracking-wider text-white uppercase">Additional Submission Details</p>
                <pre className="mt-1.5 overflow-x-auto rounded-lg bg-white/[0.045] p-3 text-xs text-body">
                  {JSON.stringify(selected.metadata, null, 2)}
                </pre>
              </div>
            )}

            <div className="mt-6 space-y-4 border-t border-white/15 pt-5">
              <div>
                <label htmlFor="detail-status" className="mb-1.5 block text-xs font-bold text-white uppercase">
                  Enquiry Status
                </label>
                <select
                  id="detail-status"
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value)}
                  className={`${INPUT_CLASS} w-full`}
                >
                  <option value="NEW">NEW</option>
                  <option value="IN_PROGRESS">IN_PROGRESS</option>
                  <option value="CONTACTED">CONTACTED</option>
                  <option value="RESOLVED">RESOLVED</option>
                  <option value="ARCHIVED">ARCHIVED</option>
                </select>
              </div>
              <div>
                <label htmlFor="detail-notes" className="mb-1.5 block text-xs font-bold text-white uppercase">
                  Internal Admin Notes
                </label>
                <textarea
                  id="detail-notes"
                  rows={3}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  placeholder="Add follow-up notes, call summary, or proposal status..."
                  className={`${INPUT_CLASS} w-full`}
                />
              </div>

              {actionNotice && (
                <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {actionNotice}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary" disabled={saving} onClick={saveEnquiry}>
                  {saving ? 'Saving...' : 'Save Changes'}
                </Button>
                <Button variant="outline" onClick={() => setSelected(null)}>
                  Close
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
