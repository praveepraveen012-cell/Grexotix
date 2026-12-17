import { useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import { INTERNSHIP_AREAS } from '../data/educationAndLab';
import { api, createIdempotencyKey } from '../services/api';

const INPUT_CLASS = 'gx-input';
const LABEL_CLASS = 'gx-label';

const SKILLS = ['HTML, CSS & JavaScript', 'React JS', 'Node JS', 'Angular', 'Python', 'Laravel', 'Flutter', 'WordPress / Shopify', 'Figma'];

export default function InternshipPage() {
  const startedAtRef = useRef(Date.now());
  const idempotencyRef = useRef(createIdempotencyKey());
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    internshipType: 'With Training',
    institutionName: '',
    degree: '',
    department: '',
    yearOfStudy: '',
    coreTrack: 'Website Designing',
    proficientSkills: [],
    duration: '30 days',
    joiningTimeline: 'Within 10 days',
    referredThrough: 'Individual Approach',
    portfolioUrl: '',
    message: '',
    website: '',
  });
  const [state, setState] = useState({ status: 'idle', message: '' });

  const toggleSkill = (sk) => {
    setForm((prev) => ({
      ...prev,
      proficientSkills: prev.proficientSkills.includes(sk)
        ? prev.proficientSkills.filter((x) => x !== sk)
        : [...prev.proficientSkills, sk],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (state.status === 'loading') return;

    if (form.fullName.trim().length < 2) {
      setState({ status: 'error', message: 'Please enter your full name.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setState({ status: 'error', message: 'Please enter a valid email address.' });
      return;
    }
    if (!/^[+]?[\d\s\-().]{7,25}$/.test(form.phone.trim())) {
      setState({ status: 'error', message: 'Please enter a valid phone number.' });
      return;
    }
    if (form.institutionName.trim().length < 2 || form.degree.trim().length < 2 || form.department.trim().length < 2 || !form.yearOfStudy.trim()) {
      setState({ status: 'error', message: 'Please complete your college, degree, department, and year of study.' });
      return;
    }
    if (form.portfolioUrl.trim() && !/^https?:\/\//i.test(form.portfolioUrl.trim())) {
      setState({ status: 'error', message: 'Resume / portfolio link must start with http:// or https://.' });
      return;
    }

    setState({ status: 'loading', message: '' });
    try {
      const res = await api.submitInternship(
        { ...form, sourcePage: '/internship', formStartedAt: startedAtRef.current },
        idempotencyRef.current,
      );
      setState({ status: 'success', message: res.message });
      setForm({
        fullName: '',
        email: '',
        phone: '',
        internshipType: 'With Training',
        institutionName: '',
        degree: '',
        department: '',
        yearOfStudy: '',
        coreTrack: 'Website Designing',
        proficientSkills: [],
        duration: '30 days',
        joiningTimeline: 'Within 10 days',
        referredThrough: 'Individual Approach',
        portfolioUrl: '',
        message: '',
        website: '',
      });
      startedAtRef.current = Date.now();
      idempotencyRef.current = createIdempotencyKey();
    } catch (err) {
      setState({ status: 'error', message: err.message });
    }
  };

  return (
    <>
      <Seo
        title="Internship Program — Hands-On Industry Experience"
        description="Structured 15-day to 6-month internships at Grexotix in Web Development, Software, Mobile Apps, Graphic Design, and Digital Marketing."
        path="/internship"
      />
      <PageHero
        eyebrow="Internships"
        title="Kickstart Your Career With Our"
        highlight="Internship Program"
        description="Live project exposure, expert mentorship, and completion certificates across 15-day to 6-month tracks for students and recent graduates."
        breadcrumbs={[
          { label: 'Careers & Internships', to: '/opportunities' },
          { label: 'Internships' },
        ]}
      />

      <section className="bg-transparent py-11 sm:py-14">
        <div className="gx-container">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {INTERNSHIP_AREAS.map((area) => (
              <div key={area.number} className="rounded-xl border border-white/15 bg-white/[0.045] p-5">
                <span className="font-heading text-xl font-extrabold text-[#D0CCD8]">{area.number}</span>
                <h2 className="mt-2 text-base font-bold text-white">{area.title}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-body-muted">{area.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-xl border border-white/20 bg-white/10 p-6">
            <h3 className="text-base font-bold text-white">Terms of Internship</h3>
            <ul className="mt-3 grid grid-cols-1 gap-2.5 text-sm text-white md:grid-cols-3">
              {[
                'Flexible durations from 15 days to 6 months',
                '30-day minimum track subject to program terms/stipend',
                '10-day mandatory orientation if opting without training',
              ].map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D0CCD8]" aria-hidden="true" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-white/15 gx-section-alt py-16">
        <div className="gx-container max-w-3xl">
          <div className="rounded-2xl border border-white/15 bg-[#200142] p-6 shadow-[var(--shadow-card)] gx-card-hover sm:p-8">
            <h2 className="text-2xl font-extrabold text-white">Apply for Internship</h2>
            <p className="mt-1 text-sm text-body-muted">Fill in your academic background and preferred track.</p>

            {state.status === 'success' && (
              <div role="status" className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-400/35 bg-emerald-500/15 p-4 text-sm text-emerald-100">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                <span>{state.message}</span>
              </div>
            )}
            {state.status === 'error' && (
              <div role="alert" className="mt-5 flex items-start gap-2.5 rounded-lg border border-red-400/35 bg-red-500/15 p-3.5 text-sm text-red-100">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" aria-hidden="true" />
                <span>{state.message}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <input type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => setForm((p) => ({ ...p, website: e.target.value }))} className="hidden" aria-hidden="true" />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="int-name" className={LABEL_CLASS}>Full Name *</label>
                  <input id="int-name" required value={form.fullName} onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))} className={INPUT_CLASS} />
                </div>
                <div>
                  <label htmlFor="int-email" className={LABEL_CLASS}>Email Address *</label>
                  <input id="int-email" type="email" required value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} className={INPUT_CLASS} />
                </div>
                <div>
                  <label htmlFor="int-phone" className={LABEL_CLASS}>Phone Number *</label>
                  <input id="int-phone" type="tel" required value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} className={INPUT_CLASS} />
                </div>
                <div>
                  <label htmlFor="int-type" className={LABEL_CLASS}>Internship Type *</label>
                  <select id="int-type" value={form.internshipType} onChange={(e) => setForm((p) => ({ ...p, internshipType: e.target.value }))} className={INPUT_CLASS}>
                    <option value="With Training">With Training</option>
                    <option value="Without Training">Without Training</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="int-inst" className={LABEL_CLASS}>College / Institution Name *</label>
                  <input id="int-inst" required value={form.institutionName} onChange={(e) => setForm((p) => ({ ...p, institutionName: e.target.value }))} className={INPUT_CLASS} />
                </div>
                <div>
                  <label htmlFor="int-deg" className={LABEL_CLASS}>Degree *</label>
                  <input id="int-deg" required placeholder="e.g., BE, B.Sc, BCA, MCA, MBA" value={form.degree} onChange={(e) => setForm((p) => ({ ...p, degree: e.target.value }))} className={INPUT_CLASS} />
                </div>
                <div>
                  <label htmlFor="int-dept" className={LABEL_CLASS}>Department *</label>
                  <input id="int-dept" required placeholder="e.g., Computer Science" value={form.department} onChange={(e) => setForm((p) => ({ ...p, department: e.target.value }))} className={INPUT_CLASS} />
                </div>
                <div>
                  <label htmlFor="int-year" className={LABEL_CLASS}>Year of Study *</label>
                  <input id="int-year" required placeholder="e.g., 3rd Year / Final Year" value={form.yearOfStudy} onChange={(e) => setForm((p) => ({ ...p, yearOfStudy: e.target.value }))} className={INPUT_CLASS} />
                </div>
                <div>
                  <label htmlFor="int-core" className={LABEL_CLASS}>Core Track *</label>
                  <select id="int-core" value={form.coreTrack} onChange={(e) => setForm((p) => ({ ...p, coreTrack: e.target.value }))} className={INPUT_CLASS}>
                    <option value="Website Designing">Website Designing</option>
                    <option value="Full Stack Development">Full Stack Development</option>
                    <option value="Mobile Application Development">Mobile Application Development</option>
                    <option value="Graphic Design">Graphic Design</option>
                    <option value="Digital Marketing">Digital Marketing</option>
                    <option value="Other Core">Other Core</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="int-dur" className={LABEL_CLASS}>Duration Needed *</label>
                  <select id="int-dur" value={form.duration} onChange={(e) => setForm((p) => ({ ...p, duration: e.target.value }))} className={INPUT_CLASS}>
                    {['15 days', '30 days', '45 days', '60 days', '90 days', '6 months'].map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="int-join" className={LABEL_CLASS}>Expected Joining *</label>
                  <select id="int-join" value={form.joiningTimeline} onChange={(e) => setForm((p) => ({ ...p, joiningTimeline: e.target.value }))} className={INPUT_CLASS}>
                    <option value="Within 10 days">Within 10 days</option>
                    <option value="More than 10 days">More than 10 days</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="int-ref" className={LABEL_CLASS}>Referred Through *</label>
                  <select id="int-ref" value={form.referredThrough} onChange={(e) => setForm((p) => ({ ...p, referredThrough: e.target.value }))} className={INPUT_CLASS}>
                    <option value="Individual Approach">Individual Approach</option>
                    <option value="Colleges / Educational Institutions">Colleges / Educational Institutions</option>
                  </select>
                </div>
              </div>

              <fieldset>
                <legend className={LABEL_CLASS}>Proficient Skills (Select any)</legend>
                <div className="flex flex-wrap gap-2">
                  {SKILLS.map((sk) => {
                    const checked = form.proficientSkills.includes(sk);
                    return (
                      <button
                        key={sk}
                        type="button"
                        onClick={() => toggleSkill(sk)}
                        className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                          checked ? 'border-white/60 bg-[#2C0657] text-white' : 'border-white/15 bg-[#200142] text-white hover:border-white/40'
                        }`}
                      >
                        {sk}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div>
                <label htmlFor="int-url" className={LABEL_CLASS}>Resume / Portfolio Link (Optional)</label>
                <input id="int-url" type="url" value={form.portfolioUrl} onChange={(e) => setForm((p) => ({ ...p, portfolioUrl: e.target.value }))} placeholder="https://drive.google.com/..." className={INPUT_CLASS} />
              </div>

              <div>
                <label htmlFor="int-msg" className={LABEL_CLASS}>Specific Requirements or Questions</label>
                <textarea id="int-msg" rows={3} value={form.message} onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))} className={INPUT_CLASS} />
              </div>

              <Button type="submit" variant="primary" size="lg" disabled={state.status === 'loading'}>
                {state.status === 'loading' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
                Submit Internship Application
              </Button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
