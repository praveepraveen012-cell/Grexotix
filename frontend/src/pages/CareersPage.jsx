import { useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Loader2,
  MapPin,
  RefreshCw,
  Send,
  Trash2,
  Upload,
} from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import { JOB_OPENINGS } from '../data/educationAndLab';
import { SITE } from '../data/site';
import { api, createIdempotencyKey } from '../services/api';

const INPUT_CLASS = 'gx-input';
const LABEL_CLASS = 'gx-label';

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx'];
const ACCEPT_ATTR =
  '.pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document';

const VALUES = ['Innovation', 'Collaboration', 'Integrity', 'Customer-Centric Excellence'];
const WHY_WORK = [
  { num: '01', title: 'Inspiring Work Environment', desc: 'A team that values creativity, diversity, and fresh ideas.' },
  { num: '02', title: 'Growth Opportunities', desc: 'Continuous learning, mentoring, and real ownership.' },
  { num: '03', title: 'Impactful Work', desc: 'Projects that shape businesses, campuses, and learner futures.' },
  { num: '04', title: 'Work-Life Balance', desc: 'Supportive collaboration balancing professional and personal priorities.' },
];

function formatBytes(bytes) {
  if (!bytes) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function CareersPage() {
  const startedAtRef = useRef(Date.now());
  const idempotencyRef = useRef(createIdempotencyKey());
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    position: JOB_OPENINGS[0].title,
    experienceLevel: 'Experienced',
    yearsOfExperience: '1–2 Years',
    message: '',
    website: '',
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [fileError, setFileError] = useState('');
  const [state, setState] = useState({ status: 'idle', message: '' });

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    setFileError('');
    if (!file) return;

    const dotIdx = file.name.lastIndexOf('.');
    const ext = dotIdx >= 0 ? file.name.slice(dotIdx).toLowerCase() : '';
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      setFileError('Please select a PDF, DOC, or DOCX file.');
      setResumeFile(null);
      e.target.value = '';
      return;
    }
    if (file.size === 0) {
      setFileError('The selected file appears to be empty.');
      setResumeFile(null);
      e.target.value = '';
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setFileError('File size must be 5 MB or smaller.');
      setResumeFile(null);
      e.target.value = '';
      return;
    }
    setResumeFile(file);
  };

  const removeFile = () => {
    setResumeFile(null);
    setFileError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const triggerReplace = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (state.status === 'loading') return;
    if (fileError) return;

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
    if (form.position.trim().length < 2) {
      setState({ status: 'error', message: 'Please enter the position you are applying for.' });
      return;
    }
    if (form.message.trim().length < 10) {
      setState({ status: 'error', message: 'Please include at least 10 characters in your cover note & skills.' });
      return;
    }

    setState({ status: 'loading', message: '' });
    try {
      const payload = new FormData();
      payload.append('fullName', form.fullName);
      payload.append('email', form.email);
      payload.append('phone', form.phone);
      payload.append('position', form.position);
      payload.append('experienceLevel', form.experienceLevel);
      payload.append('yearsOfExperience', form.yearsOfExperience);
      payload.append('message', form.message);
      payload.append('sourcePage', '/careers');
      payload.append('website', form.website);
      payload.append('formStartedAt', String(startedAtRef.current));
      if (resumeFile) {
        payload.append('resume', resumeFile);
      }

      const res = await api.submitCareer(payload, idempotencyRef.current);
      setState({ status: 'success', message: res.message });
      setForm({
        fullName: '',
        email: '',
        phone: '',
        position: JOB_OPENINGS[0].title,
        experienceLevel: 'Experienced',
        yearsOfExperience: '1–2 Years',
        message: '',
        website: '',
      });
      removeFile();
      startedAtRef.current = Date.now();
      idempotencyRef.current = createIdempotencyKey();
    } catch (err) {
      setState({ status: 'error', message: err.message });
    }
  };

  return (
    <>
      <Seo
        title="Careers — Join the Grexotix Team"
        description="Explore full-time career opportunities at Grexotix Edutech LLP including Full Stack Developer and Graphic Designer roles."
        path="/careers"
      />
      <PageHero
        eyebrow="Careers"
        title="Let Us Grow as a"
        highlight="Team"
        description={`Browse open positions or upload your resume and portfolio directly for review by ${SITE.emailHr}.`}
        breadcrumbs={[
          { label: 'Careers & Internships', to: '/opportunities' },
          { label: 'Careers' },
        ]}
      />

      <section className="bg-transparent py-11 sm:py-14">
        <div className="gx-container">
          <div className="flex flex-wrap gap-2">
            {VALUES.map((v) => (
              <span key={v} className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold text-white">
                {v}
              </span>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_WORK.map((w) => (
              <div key={w.num} className="gx-glass-light rounded-xl p-5">
                <span className="font-heading text-xl font-extrabold text-[#D0CCD8]">{w.num}</span>
                <h2 className="mt-2 text-base font-bold text-white">{w.title}</h2>
                <p className="mt-1.5 text-sm text-body-muted">{w.desc}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-14 text-2xl font-extrabold text-white">Current Openings</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {JOB_OPENINGS.map((job) => (
              <div key={job.title} className="gx-glass-light rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-brand-primary px-3 py-1 font-heading text-xs font-bold text-white">{job.type}</span>
                  <span className="inline-flex items-center gap-1 text-xs text-body-muted">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {job.location}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-extrabold text-white">{job.title}</h3>
                <p className="mt-1 text-xs font-semibold text-[#D0CCD8]">Experience Needed: {job.experience}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-body">
                  {job.skills.map((sk) => (
                    <li key={sk} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D0CCD8]" aria-hidden="true" />
                      <span>{sk}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5">
                  <Button
                    href="#apply-form"
                    variant="outline"
                    size="sm"
                    onClick={() => setForm((prev) => ({ ...prev, position: job.title }))}
                  >
                    Apply for {job.title}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="apply-form" className="scroll-mt-20 border-t border-white/15 bg-white/[0.045] py-14 sm:py-16">
        <div className="gx-container max-w-3xl">
          <div className="gx-glass-light rounded-2xl bg-[#200142] p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold text-white">Submit Your Application</h2>
            <p className="mt-1 text-sm text-body-muted">
              Upload your resume or portfolio in PDF, DOC, or DOCX format (maximum 5 MB). Files are stored privately
              and accessed only by authorized Grexotix administrators.
            </p>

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
                  <label htmlFor="car-name" className={LABEL_CLASS}>Full Name *</label>
                  <input id="car-name" required value={form.fullName} onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))} className={INPUT_CLASS} />
                </div>
                <div>
                  <label htmlFor="car-email" className={LABEL_CLASS}>Email Address *</label>
                  <input id="car-email" type="email" required value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} className={INPUT_CLASS} />
                </div>
                <div>
                  <label htmlFor="car-phone" className={LABEL_CLASS}>Phone Number *</label>
                  <input id="car-phone" type="tel" required value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} className={INPUT_CLASS} />
                </div>
                <div>
                  <label htmlFor="car-position" className={LABEL_CLASS}>Position Applying For *</label>
                  <input id="car-position" required value={form.position} onChange={(e) => setForm((p) => ({ ...p, position: e.target.value }))} className={INPUT_CLASS} />
                </div>
                <div>
                  <label htmlFor="car-exp" className={LABEL_CLASS}>Experience Level *</label>
                  <select id="car-exp" value={form.experienceLevel} onChange={(e) => setForm((p) => ({ ...p, experienceLevel: e.target.value }))} className={INPUT_CLASS}>
                    <option value="Fresher">Fresher</option>
                    <option value="Experienced">Experienced</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="car-yrs" className={LABEL_CLASS}>Years of Experience</label>
                  <input id="car-yrs" value={form.yearsOfExperience} onChange={(e) => setForm((p) => ({ ...p, yearsOfExperience: e.target.value }))} placeholder="e.g., 2 Years" className={INPUT_CLASS} />
                </div>
              </div>

              {/* Secure Resume / Portfolio File Upload */}
              <div>
                <label htmlFor="car-resume" className={LABEL_CLASS}>
                  Upload Resume / Portfolio
                </label>
                <input
                  ref={fileInputRef}
                  id="car-resume"
                  name="resume"
                  type="file"
                  accept={ACCEPT_ATTR}
                  onChange={handleFileChange}
                  className="sr-only"
                />

                {!resumeFile ? (
                  <button
                    type="button"
                    onClick={triggerReplace}
                    className="flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-white/15 bg-white/[0.045] px-4 py-6 text-center transition-colors hover:border-white/40 hover:bg-[#2C0657]"
                  >
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-primary text-white">
                      <Upload className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-bold text-white">Choose PDF, DOC, or DOCX file</span>
                    <span className="text-xs text-body-muted">Maximum file size: 5 MB · Stored securely</span>
                  </button>
                ) : (
                  <div className="flex flex-col gap-3 rounded-xl border border-emerald-400/35 bg-emerald-500/15 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
                        <FileText className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-white">{resumeFile.name}</p>
                        <p className="text-xs font-medium text-emerald-300">
                          Ready to upload · {formatBytes(resumeFile.size)}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={triggerReplace}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-[#200142] px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/[0.1]"
                      >
                        <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                        Replace
                      </button>
                      <button
                        type="button"
                        onClick={removeFile}
                        aria-label="Remove selected resume"
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-red-400/35 bg-[#200142] px-3 py-1.5 text-xs font-semibold text-red-300 hover:bg-red-500/15"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Remove
                      </button>
                    </div>
                  </div>
                )}

                {fileError && (
                  <p role="alert" className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-red-300">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {fileError}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="car-msg" className={LABEL_CLASS}>Cover Note &amp; Skills *</label>
                <textarea id="car-msg" required rows={4} value={form.message} onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))} placeholder="Briefly share your core skills, projects, and availability..." className={INPUT_CLASS} />
              </div>
              <Button type="submit" variant="primary" size="lg" disabled={state.status === 'loading'}>
                {state.status === 'loading' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Uploading &amp; Submitting...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Submit Application
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
