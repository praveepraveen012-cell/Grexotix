import { useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { C2C_PROGRAMS } from '../data/campusToCorporate';
import { api, createIdempotencyKey } from '../services/api';
import Button from './ui/Button';

const INPUT_CLASS = 'gx-input';
const LABEL_CLASS = 'gx-label';

export default function TrainingEnquiryForm({
  defaultProgram = 'Employability Skills Development Program',
  sourcePage = '/campus-to-corporate',
  heading = 'Request a Training Proposal',
  subheading = 'Partner with Grexotix for customised college, school, corporate, or community training.',
}) {
  const startedAtRef = useRef(Date.now());
  const idempotencyRef = useRef(createIdempotencyKey());
  const [form, setForm] = useState({
    institutionName: '',
    contactPerson: '',
    email: '',
    phone: '',
    trainingRequirement: defaultProgram,
    participantsCount: '',
    trainingFormat: 'Offline',
    additionalRequirements: '',
    website: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [state, setState] = useState({ status: 'idle', message: '', referenceCode: '' });

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) setFieldErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (state.status === 'loading') return;

    const errs = {};
    if (form.institutionName.trim().length < 2) errs.institutionName = 'Please enter your institution or organisation name.';
    if (form.contactPerson.trim().length < 2) errs.contactPerson = 'Please enter the contact person name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = 'Please enter a valid email address.';
    if (!/^[+]?[\d\s\-().]{7,25}$/.test(form.phone.trim())) errs.phone = 'Please enter a valid phone number.';
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      setState({ status: 'error', message: 'Please review the highlighted fields before submitting.', referenceCode: '' });
      return;
    }

    setState({ status: 'loading', message: '', referenceCode: '' });
    setFieldErrors({});

    try {
      const participantsNum = form.participantsCount ? Number.parseInt(form.participantsCount, 10) : undefined;
      const res = await api.submitTraining(
        {
          institutionName: form.institutionName,
          contactPerson: form.contactPerson,
          email: form.email,
          phone: form.phone,
          trainingRequirement: form.trainingRequirement,
          participantsCount: Number.isFinite(participantsNum) && participantsNum > 0 ? participantsNum : undefined,
          trainingFormat: form.trainingFormat,
          additionalRequirements: form.additionalRequirements,
          sourcePage,
          website: form.website,
          formStartedAt: startedAtRef.current,
        },
        idempotencyRef.current,
      );

      setState({
        status: 'success',
        message: res.message || 'Training enquiry submitted successfully.',
        referenceCode: res.data?.referenceCode || '',
      });
      setForm({
        institutionName: '',
        contactPerson: '',
        email: '',
        phone: '',
        trainingRequirement: defaultProgram,
        participantsCount: '',
        trainingFormat: 'Offline',
        additionalRequirements: '',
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
    <div className="gx-blue-card rounded-2xl p-6 sm:p-8">
      <h3 className="text-[22px] font-bold text-white sm:text-[26px]">{heading}</h3>
      <p className="mt-1.5 text-[16px] text-[#C8D4E6]">{subheading}</p>

      {state.status === 'success' && (
        <div role="status" className="mt-5 rounded-xl border border-emerald-400/35 bg-emerald-500/15 p-4 text-emerald-100">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" aria-hidden="true" />
            <div>
              <p className="font-semibold text-white">Proposal Request Received</p>
              <p className="mt-1 text-[15px]">{state.message}</p>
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
        <div role="alert" className="mt-5 flex items-start gap-2.5 rounded-lg border border-red-400/40 bg-red-500/15 p-3.5 text-[15px] text-red-100">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" aria-hidden="true" />
          <span>{state.message}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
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

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="trn-institution" className={LABEL_CLASS}>Institution / Organisation Name *</label>
            <input
              id="trn-institution"
              type="text"
              required
              value={form.institutionName}
              onChange={(e) => update('institutionName', e.target.value)}
              placeholder="College, university, school, or company"
              className={INPUT_CLASS}
            />
            {fieldErrors.institutionName && <p className="mt-1 text-xs text-red-300">{fieldErrors.institutionName}</p>}
          </div>

          <div>
            <label htmlFor="trn-contactPerson" className={LABEL_CLASS}>Contact Person *</label>
            <input
              id="trn-contactPerson"
              type="text"
              required
              value={form.contactPerson}
              onChange={(e) => update('contactPerson', e.target.value)}
              placeholder="Full name & designation"
              className={INPUT_CLASS}
            />
            {fieldErrors.contactPerson && <p className="mt-1 text-xs text-red-300">{fieldErrors.contactPerson}</p>}
          </div>

          <div>
            <label htmlFor="trn-email" className={LABEL_CLASS}>Email Address *</label>
            <input
              id="trn-email"
              type="email"
              required
              value={form.email}
              onChange={(e) => update('email', e.target.value)}
              placeholder="coordinator@institution.edu"
              className={INPUT_CLASS}
            />
            {fieldErrors.email && <p className="mt-1 text-xs text-red-300">{fieldErrors.email}</p>}
          </div>

          <div>
            <label htmlFor="trn-phone" className={LABEL_CLASS}>Phone Number *</label>
            <input
              id="trn-phone"
              type="tel"
              required
              value={form.phone}
              onChange={(e) => update('phone', e.target.value)}
              placeholder="+91 98765 43210"
              className={INPUT_CLASS}
            />
            {fieldErrors.phone && <p className="mt-1 text-xs text-red-300">{fieldErrors.phone}</p>}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="trn-program" className={LABEL_CLASS}>Training Requirement *</label>
            <select
              id="trn-program"
              value={form.trainingRequirement}
              onChange={(e) => update('trainingRequirement', e.target.value)}
              className={INPUT_CLASS}
            >
              {C2C_PROGRAMS.map((p) => (
                <option key={p.slug} value={p.name}>{p.name}</option>
              ))}
              <option value="Custom Multi-Program Institutional Partnership">Custom Multi-Program Institutional Partnership</option>
              <option value="Faculty Development Program (FDP)">Faculty Development Program (FDP)</option>
              <option value="School Curriculum / Student Workshop">School Curriculum / Student Workshop</option>
              <option value="Skill Hub Technical / Management Track">Skill Hub Technical / Management Track</option>
            </select>
          </div>

          <div>
            <label htmlFor="trn-participants" className={LABEL_CLASS}>Number of Participants (Optional)</label>
            <input
              id="trn-participants"
              type="number"
              min="1"
              max="100000"
              value={form.participantsCount}
              onChange={(e) => update('participantsCount', e.target.value)}
              placeholder="e.g., 120"
              className={INPUT_CLASS}
            />
          </div>

          <div>
            <label htmlFor="trn-format" className={LABEL_CLASS}>Preferred Training Format *</label>
            <select
              id="trn-format"
              value={form.trainingFormat}
              onChange={(e) => update('trainingFormat', e.target.value)}
              className={INPUT_CLASS}
            >
              <option value="Offline">Offline (On-Campus / On-Site)</option>
              <option value="Online">Online (Live Virtual)</option>
              <option value="Hybrid">Hybrid (Blended)</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="trn-notes" className={LABEL_CLASS}>Additional Requirements</label>
          <textarea
            id="trn-notes"
            rows={3}
            value={form.additionalRequirements}
            onChange={(e) => update('additionalRequirements', e.target.value)}
            placeholder="Preferred dates, student year/department, duration, or focus areas..."
            className={INPUT_CLASS}
          />
        </div>

        <Button type="submit" variant="primary" size="lg" disabled={state.status === 'loading'} className="w-full sm:w-auto">
          {state.status === 'loading' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending Proposal Request...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Request a Training Proposal
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
