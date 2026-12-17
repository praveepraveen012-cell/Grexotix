import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import { api, createIdempotencyKey } from '../services/api';

const INPUT_CLASS = 'gx-input';
const LABEL_CLASS = 'gx-label';

const EVENT_CATEGORIES = [
  'Technical',
  'Non-Technical',
  'Soft Skills',
  'Life Skills',
  'Employability Skills',
  'Faculty Training Programme (FTP)',
  'Management Training',
];

export default function RegisterEventsPage() {
  const startedAtRef = useRef(Date.now());
  const idempotencyRef = useRef(createIdempotencyKey());
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    whatsapp: '',
    institutionName: '',
    designation: '',
    yearOfStudy: '',
    trainingCategories: ['Employability Skills'],
    preferredMode: 'Offline',
    preferredDate: '',
    participantsCount: '60',
    preferredDuration: '2-Days Workshop',
    venueAvailable: 'Yes',
    referralSource: 'Social Media',
    agreeTerms: false,
    agreeUpdates: true,
    additionalNotes: '',
    website: '',
  });
  const [state, setState] = useState({ status: 'idle', message: '', ref: '' });

  const toggleCategory = (cat) => {
    setForm((prev) => ({
      ...prev,
      trainingCategories: prev.trainingCategories.includes(cat)
        ? prev.trainingCategories.filter((c) => c !== cat)
        : [...prev.trainingCategories, cat],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (state.status === 'loading') return;
    if (form.fullName.trim().length < 2) {
      setState({ status: 'error', message: 'Please enter your full name.', ref: '' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setState({ status: 'error', message: 'Please enter a valid email address.', ref: '' });
      return;
    }
    if (!/^[+]?[\d\s\-().]{7,25}$/.test(form.phone.trim())) {
      setState({ status: 'error', message: 'Please enter a valid mobile number.', ref: '' });
      return;
    }
    if (!/^[+]?[\d\s\-().]{7,25}$/.test(form.whatsapp.trim())) {
      setState({ status: 'error', message: 'Please enter a valid WhatsApp number.', ref: '' });
      return;
    }
    if (form.institutionName.trim().length < 2 || form.designation.trim().length < 2) {
      setState({ status: 'error', message: 'Please enter your institution/company name and designation.', ref: '' });
      return;
    }
    if (form.trainingCategories.length === 0) {
      setState({ status: 'error', message: 'Please select at least one training/workshop category.', ref: '' });
      return;
    }
    if (!form.agreeTerms) {
      setState({ status: 'error', message: 'Please agree to the Terms & Conditions to register.', ref: '' });
      return;
    }

    setState({ status: 'loading', message: '', ref: '' });
    try {
      const res = await api.submitEventRegistration(
        {
          ...form,
          participantsCount: Number.parseInt(form.participantsCount, 10) || 1,
          sourcePage: '/register-for-events',
          formStartedAt: startedAtRef.current,
        },
        idempotencyRef.current,
      );
      setState({ status: 'success', message: res.message, ref: res.data?.referenceCode || '' });
      setForm((prev) => ({
        ...prev,
        fullName: '',
        email: '',
        phone: '',
        whatsapp: '',
        institutionName: '',
        designation: '',
        additionalNotes: '',
        agreeTerms: false,
      }));
      startedAtRef.current = Date.now();
      idempotencyRef.current = createIdempotencyKey();
    } catch (err) {
      setState({ status: 'error', message: err.message, ref: '' });
    }
  };

  return (
    <>
      <Seo
        title="Register for Events, Workshops & Training Programs"
        description="Register students, colleges, schools, or corporate teams for Grexotix workshops, employability training, seminars, and Faculty Development Programs."
        path="/register-for-events"
      />
      <PageHero
        eyebrow="Event & Workshop Registration"
        title="Register for"
        highlight="Events & Workshops"
        description="Sign up your institution, department, or team for upcoming Grexotix technical, soft skills, employability, and faculty training sessions."
        breadcrumbs={[{ label: 'Register for Events' }]}
      />

      <section className="gx-section-alt py-12 sm:py-14">
        <div className="gx-container max-w-4xl">
          <div className="rounded-2xl border border-white/15 bg-[#200142] p-6 shadow-[var(--shadow-card)] gx-card-hover sm:p-9">
            <h2 className="text-2xl font-extrabold text-white">Event / Training / Workshop Registration Form</h2>
            <p className="mt-1.5 text-sm text-body-muted">Fields marked with * are required.</p>

            {state.status === 'success' && (
              <div role="status" className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-400/35 bg-emerald-500/15 p-4 text-emerald-100">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                <div>
                  <p className="font-bold">Registration Received</p>
                  <p className="mt-1 text-sm">{state.message}</p>
                  {state.ref && <p className="mt-2 font-mono text-xs font-semibold">Ref: {state.ref}</p>}
                </div>
              </div>
            )}
            {state.status === 'error' && (
              <div role="alert" className="mt-5 flex items-start gap-2.5 rounded-lg border border-red-400/35 bg-red-500/15 p-3.5 text-sm text-red-100">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" aria-hidden="true" />
                <span>{state.message}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              <input type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => setForm((p) => ({ ...p, website: e.target.value }))} className="hidden" aria-hidden="true" />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="ev-name" className={LABEL_CLASS}>Full Name *</label>
                  <input id="ev-name" required value={form.fullName} onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))} className={INPUT_CLASS} />
                </div>
                <div>
                  <label htmlFor="ev-email" className={LABEL_CLASS}>Email Address *</label>
                  <input id="ev-email" type="email" required value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} className={INPUT_CLASS} />
                </div>
                <div>
                  <label htmlFor="ev-phone" className={LABEL_CLASS}>Mobile Number *</label>
                  <input id="ev-phone" type="tel" required value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} className={INPUT_CLASS} />
                </div>
                <div>
                  <label htmlFor="ev-wa" className={LABEL_CLASS}>WhatsApp Number *</label>
                  <input id="ev-wa" type="tel" required value={form.whatsapp} onChange={(e) => setForm((p) => ({ ...p, whatsapp: e.target.value }))} className={INPUT_CLASS} />
                </div>
                <div>
                  <label htmlFor="ev-inst" className={LABEL_CLASS}>Institution / Company Name *</label>
                  <input id="ev-inst" required value={form.institutionName} onChange={(e) => setForm((p) => ({ ...p, institutionName: e.target.value }))} className={INPUT_CLASS} />
                </div>
                <div>
                  <label htmlFor="ev-desig" className={LABEL_CLASS}>Department / Role / Designation *</label>
                  <input id="ev-desig" required value={form.designation} onChange={(e) => setForm((p) => ({ ...p, designation: e.target.value }))} className={INPUT_CLASS} />
                </div>
                <div>
                  <label htmlFor="ev-year" className={LABEL_CLASS}>Year of Study (For Students)</label>
                  <select id="ev-year" value={form.yearOfStudy} onChange={(e) => setForm((p) => ({ ...p, yearOfStudy: e.target.value }))} className={INPUT_CLASS}>
                    <option value="">Not Applicable</option>
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                    <option value="Final Year">Final Year</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="ev-count" className={LABEL_CLASS}>Expected Participants *</label>
                  <input id="ev-count" type="number" min="1" max="100000" required value={form.participantsCount} onChange={(e) => setForm((p) => ({ ...p, participantsCount: e.target.value }))} className={INPUT_CLASS} />
                </div>
                <div>
                  <label htmlFor="ev-mode" className={LABEL_CLASS}>Preferred Mode *</label>
                  <select id="ev-mode" value={form.preferredMode} onChange={(e) => setForm((p) => ({ ...p, preferredMode: e.target.value }))} className={INPUT_CLASS}>
                    <option value="Offline">Offline (On-Campus / On-Site)</option>
                    <option value="Online">Online (Live Virtual)</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="ev-dur" className={LABEL_CLASS}>Preferred Duration *</label>
                  <select id="ev-dur" value={form.preferredDuration} onChange={(e) => setForm((p) => ({ ...p, preferredDuration: e.target.value }))} className={INPUT_CLASS}>
                    <option value="1-Day Workshop">1-Day Workshop</option>
                    <option value="2-Days Workshop">2-Days Workshop</option>
                    <option value="1-Week Training">1-Week Training</option>
                    <option value="Custom Duration">Custom Duration</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="ev-date" className={LABEL_CLASS}>Preferred Date / Batch</label>
                  <input id="ev-date" type="date" value={form.preferredDate} onChange={(e) => setForm((p) => ({ ...p, preferredDate: e.target.value }))} className={INPUT_CLASS} />
                </div>
                <div>
                  <label htmlFor="ev-venue" className={LABEL_CLASS}>Venue Availability *</label>
                  <select id="ev-venue" value={form.venueAvailable} onChange={(e) => setForm((p) => ({ ...p, venueAvailable: e.target.value }))} className={INPUT_CLASS}>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                    <option value="Not Sure">Not Sure</option>
                  </select>
                </div>
              </div>

              <fieldset>
                <legend className={LABEL_CLASS}>Training / Workshop Category *</legend>
                <div className="flex flex-wrap gap-2">
                  {EVENT_CATEGORIES.map((cat) => {
                    const active = form.trainingCategories.includes(cat);
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => toggleCategory(cat)}
                        className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          active ? 'border-white/60 bg-[#2C0657] text-white' : 'border-white/15 bg-[#200142] text-white hover:border-white/40'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div>
                <label htmlFor="ev-ref" className={LABEL_CLASS}>How Did You Hear About Grexotix? *</label>
                <select id="ev-ref" value={form.referralSource} onChange={(e) => setForm((p) => ({ ...p, referralSource: e.target.value }))} className={INPUT_CLASS}>
                  <option value="Social Media">Social Media</option>
                  <option value="Referral">Referral</option>
                  <option value="Campus Drive">Campus Drive</option>
                  <option value="Others">Others</option>
                </select>
              </div>

              <div>
                <label htmlFor="ev-notes" className={LABEL_CLASS}>Additional Notes / Requirements</label>
                <textarea id="ev-notes" rows={3} value={form.additionalNotes} onChange={(e) => setForm((p) => ({ ...p, additionalNotes: e.target.value }))} className={INPUT_CLASS} />
              </div>

              <div className="space-y-2.5 text-sm text-body">
                <label className="flex items-start gap-2.5">
                  <input
                    type="checkbox"
                    checked={form.agreeTerms}
                    onChange={(e) => setForm((p) => ({ ...p, agreeTerms: e.target.checked }))}
                    className="mt-1 h-4 w-4 rounded border-white/15 accent-navy"
                  />
                  <span>
                    I agree to the{' '}
                    <Link to="/terms-conditions" className="font-semibold text-[#D0CCD8] underline">
                      Terms &amp; Conditions
                    </Link>
                    . *
                  </span>
                </label>
                <label className="flex items-start gap-2.5">
                  <input
                    type="checkbox"
                    checked={form.agreeUpdates}
                    onChange={(e) => setForm((p) => ({ ...p, agreeUpdates: e.target.checked }))}
                    className="mt-1 h-4 w-4 rounded border-white/15 accent-navy"
                  />
                  <span>I agree to receive event updates and training materials.</span>
                </label>
              </div>

              <Button type="submit" variant="primary" size="lg" disabled={state.status === 'loading'}>
                {state.status === 'loading' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
                Submit Registration
              </Button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
