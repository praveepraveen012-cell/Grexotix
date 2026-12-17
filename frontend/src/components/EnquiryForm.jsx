import { useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { COUNTRIES, ENQUIRY_TYPES, INTERESTED_SERVICES } from '../data/site';
import { api, createIdempotencyKey } from '../services/api';
import Button from './ui/Button';

const INPUT_CLASS = 'gx-input';
const LABEL_CLASS = 'gx-label';

export default function EnquiryForm({
  compact = false,
  defaultEnquiryType = 'General Enquiry',
  defaultService = '',
  defaultMessage = '',
  sourcePage = '/contact-us',
  title = 'Send Us an Enquiry',
  subtitle = 'Share your requirements and our team will respond promptly.',
}) {
  const startedAtRef = useRef(Date.now());
  const idempotencyRef = useRef(createIdempotencyKey());
  const [form, setForm] = useState({
    fullName: '',
    organization: '',
    email: '',
    phone: '',
    country: 'India',
    enquiryType: defaultEnquiryType,
    interestedService: defaultService,
    message: defaultMessage,
    website: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [state, setState] = useState({ status: 'idle', message: '', referenceCode: '' });

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validateClient = () => {
    const errs = {};
    if (form.fullName.trim().length < 2) errs.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = 'Please enter a valid email address.';
    if (!/^[+]?[\d\s\-().]{7,25}$/.test(form.phone.trim())) errs.phone = 'Please enter a valid phone number.';
    if (form.message.trim().length < 10) errs.message = 'Please enter at least 10 characters describing your requirement.';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (state.status === 'loading') return;

    const errs = validateClient();
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      setState({ status: 'error', message: 'Please review the highlighted fields before submitting.', referenceCode: '' });
      return;
    }

    setState({ status: 'loading', message: '', referenceCode: '' });
    setFieldErrors({});

    try {
      const res = await api.submitContact(
        {
          ...form,
          sourcePage,
          formStartedAt: startedAtRef.current,
        },
        idempotencyRef.current,
      );

      setState({
        status: 'success',
        message: res.message || 'Your enquiry has been received.',
        referenceCode: res.data?.referenceCode || '',
      });
      setForm({
        fullName: '',
        organization: '',
        email: '',
        phone: '',
        country: 'India',
        enquiryType: defaultEnquiryType,
        interestedService: defaultService,
        message: '',
        website: '',
      });
      startedAtRef.current = Date.now();
      idempotencyRef.current = createIdempotencyKey();
    } catch (err) {
      const serverDetails = err.details && typeof err.details === 'object' ? err.details : {};
      const mapped = {};
      Object.entries(serverDetails).forEach(([k, v]) => {
        if (Array.isArray(v) && v.length > 0) mapped[k] = v[0];
      });
      setFieldErrors(mapped);
      setState({ status: 'error', message: err.message, referenceCode: '' });
    }
  };

  return (
    <div className={`gx-blue-card rounded-2xl ${compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'}`}>
      <div className={compact ? 'mb-4' : 'mb-6'}>
        <h2 className={`${compact ? 'text-[22px] sm:text-[24px]' : 'text-[24px] sm:text-[28px]'} font-bold text-white`}>{title}</h2>
        <p className={`mt-1 text-[#C8D4E6] ${compact ? 'text-[14.5px] sm:text-[15.5px]' : 'text-[16px] sm:text-[17px]'}`}>{subtitle}</p>
      </div>

      {state.status === 'success' && (
        <div role="status" className="mb-5 rounded-xl border border-emerald-400/35 bg-emerald-500/15 p-4 text-emerald-100">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" aria-hidden="true" />
            <div>
              <p className="font-semibold text-white">Enquiry Submitted Successfully</p>
              <p className="mt-1 text-[15.5px]">{state.message}</p>
              {state.referenceCode && (
                <p className="mt-2 inline-block rounded border border-emerald-300/40 bg-black/30 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-200">
                  Ref: {state.referenceCode}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {state.status === 'error' && state.message && (
        <div role="alert" className="mb-5 flex items-start gap-2.5 rounded-lg border border-red-400/40 bg-red-500/15 p-3.5 text-[15.5px] text-red-100">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" aria-hidden="true" />
          <span>{state.message}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className={compact ? 'space-y-3' : 'space-y-4'}>
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => update('website', e.target.value)}
          className="hidden"
          aria-hidden="true"
        />

        <div className={`grid grid-cols-1 sm:grid-cols-2 ${compact ? 'gap-3' : 'gap-4'}`}>
          <div>
            <label htmlFor="enq-fullName" className={LABEL_CLASS}>Full Name *</label>
            <input
              id="enq-fullName"
              type="text"
              required
              value={form.fullName}
              onChange={(e) => update('fullName', e.target.value)}
              placeholder="Your full name"
              className={INPUT_CLASS}
            />
            {fieldErrors.fullName && <p className="mt-1 text-xs text-red-300">{fieldErrors.fullName}</p>}
          </div>

          <div>
            <label htmlFor="enq-organization" className={LABEL_CLASS}>Organisation</label>
            <input
              id="enq-organization"
              type="text"
              value={form.organization}
              onChange={(e) => update('organization', e.target.value)}
              placeholder="Company, college, or school"
              className={INPUT_CLASS}
            />
          </div>

          <div>
            <label htmlFor="enq-email" className={LABEL_CLASS}>Email Address *</label>
            <input
              id="enq-email"
              type="email"
              required
              value={form.email}
              onChange={(e) => update('email', e.target.value)}
              placeholder="name@organisation.com"
              className={INPUT_CLASS}
            />
            {fieldErrors.email && <p className="mt-1 text-xs text-red-300">{fieldErrors.email}</p>}
          </div>

          <div>
            <label htmlFor="enq-phone" className={LABEL_CLASS}>Phone Number *</label>
            <input
              id="enq-phone"
              type="tel"
              required
              value={form.phone}
              onChange={(e) => update('phone', e.target.value)}
              placeholder="+91 98765 43210"
              className={INPUT_CLASS}
            />
            {fieldErrors.phone && <p className="mt-1 text-xs text-red-300">{fieldErrors.phone}</p>}
          </div>

          {!compact && (
            <>
              <div>
                <label htmlFor="enq-country" className={LABEL_CLASS}>Country *</label>
                <select
                  id="enq-country"
                  value={form.country}
                  onChange={(e) => update('country', e.target.value)}
                  className={INPUT_CLASS}
                >
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="enq-enquiryType" className={LABEL_CLASS}>Enquiry Type *</label>
                <select
                  id="enq-enquiryType"
                  value={form.enquiryType}
                  onChange={(e) => update('enquiryType', e.target.value)}
                  className={INPUT_CLASS}
                >
                  {ENQUIRY_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </>
          )}
        </div>

        <div>
          <label htmlFor="enq-interestedService" className={LABEL_CLASS}>Interested Service</label>
          <select
            id="enq-interestedService"
            value={form.interestedService}
            onChange={(e) => update('interestedService', e.target.value)}
            className={INPUT_CLASS}
          >
            <option value="">Select a service or program</option>
            {INTERESTED_SERVICES.map((svc) => (
              <option key={svc} value={svc}>{svc}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="enq-message" className={LABEL_CLASS}>Message *</label>
          <textarea
            id="enq-message"
            rows={compact ? 3 : 4}
            required
            value={form.message}
            onChange={(e) => update('message', e.target.value)}
            placeholder="Tell us about your project, training goals, audience, or questions..."
            className={INPUT_CLASS}
          />
          {fieldErrors.message && <p className="mt-1 text-xs text-red-300">{fieldErrors.message}</p>}
        </div>

        <Button type="submit" variant="primary" size="lg" disabled={state.status === 'loading'} className="w-full sm:w-auto">
          {state.status === 'loading' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Submitting...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Submit Enquiry
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
