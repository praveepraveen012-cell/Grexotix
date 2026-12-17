import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { SITE } from '../data/site';
import { api } from '../services/api';
import { FacebookIcon, InstagramIcon, LinkedInIcon } from './BrandIcons';

const QUICK_LINKS = [
  ['Home', '/'],
  ['About Us', '/about-us'],
  ['Services', '/services'],
  ['Education & Training', '/education'],
  ['Innovation Lab', '/innovation-lab'],
  ['Opportunities', '/opportunities'],
  ['Our Network', '/our-network'],
];

const SUPPORT_LINKS = [
  ['Terms & Conditions', '/terms-conditions'],
  ['Privacy Policy', '/privacy-policy'],
  ['FAQ', '/faqs'],
  ['Blog', '/blog'],
  ['Contact Us', '/contact-us'],
];

const EDUCATION_AND_SUPPORT_LINKS = [
  ['K-12 Skill Development', '/schools'],
  ['Skill Hub', '/skill-hub'],
];

const SOCIAL_LINKS = [
  {
    label: 'Facebook',
    href: SITE.social.facebook,
    Icon: FacebookIcon,
    colorClass: 'text-white',
    hoverClass: 'hover:border-[#1877F2] hover:bg-[#1877F2] hover:text-white',
  },
  {
    label: 'LinkedIn',
    href: SITE.social.linkedin,
    Icon: LinkedInIcon,
    colorClass: 'text-white',
    hoverClass: 'hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white',
  },
  {
    label: 'Instagram',
    href: SITE.social.instagram,
    Icon: InstagramIcon,
    colorClass: 'text-white',
    hoverClass: 'hover:border-[#E1306C] hover:bg-[#E1306C] hover:text-white',
  },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (status.state === 'loading') return;
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus({ state: 'error', message: 'Please enter a valid email address.' });
      return;
    }
    setStatus({ state: 'loading', message: '' });
    try {
      const res = await api.submitNewsletter({ email: trimmed, source: 'footer', website: honeypot });
      setStatus({ state: 'success', message: res.message || 'Subscribed successfully!' });
      setEmail('');
    } catch (err) {
      setStatus({ state: 'error', message: err.message });
    }
  };

  return (
    <footer className="border-t border-[#1F3B68] bg-[#061124] text-[#C8D4E6]">
      <div className="border-b border-[#1F3B68]">
        <div className="gx-container grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand Logo + Intro + Tagline + Social Icons */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-flex items-center rounded-lg bg-white px-4 py-2 transition-transform duration-200 hover:scale-[1.02]"
              aria-label="Grexotix Home"
            >
              <img
                src={SITE.logo}
                alt="Grexotix — Enhancing Innovation"
                className="h-12 w-auto object-contain sm:h-14"
                width="220"
                height="80"
              />
            </Link>

            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-[#C8D4E6]">
              {SITE.legalName} blends technology, education, consulting, and R&amp;D innovation to help businesses grow,
              institutions excel, and learners become future-ready across India and 10 countries.
            </p>
            <p className="mt-4 font-heading text-[12.5px] font-bold tracking-[0.06em] text-[#F2C230] uppercase">
              {SITE.tagline}
            </p>

            {/* Social Media Icons (WhatsApp shown separately under contact info) */}
            <div className="mt-5 flex items-center gap-2.5" aria-label="Social media links">
              {SOCIAL_LINKS.map(({ label, href, Icon, colorClass, hoverClass }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1F3B68] bg-[#0E2244] transition-colors duration-200 ${colorClass} ${hoverClass}`}
                >
                  <Icon className="h-4.5 w-4.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links (exact 7 approved links) */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-[14.5px] font-bold tracking-wider text-white uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {QUICK_LINKS.map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="gx-footer-link inline-block text-[#C8D4E6] hover:text-[#F2C230]">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Support (restored from previous footer) */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-[14.5px] font-bold tracking-wider text-white uppercase">
              Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {SUPPORT_LINKS.map(([label, to]) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="gx-footer-link inline-flex items-center gap-2 text-[#C8D4E6] hover:text-[#F2C230]"
                  >
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#F2C230]" aria-hidden="true" />
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Education & Contact + Inline Subscribe + Compact Refrens Badge */}
          <div className="lg:col-span-4">
            <h3 className="font-heading text-[14.5px] font-bold tracking-wider text-white uppercase">
              Education &amp; Contact
            </h3>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
              {EDUCATION_AND_SUPPORT_LINKS.map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="gx-footer-link inline-block text-[#C8D4E6] hover:text-[#F2C230]">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-5 space-y-3 text-[14.5px] text-[#C8D4E6]">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F2C230]" aria-hidden="true" />
                <span>
                  {SITE.address.line1} {SITE.address.line2} {SITE.address.line3}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a href={SITE.phoneHref} className="inline-flex items-center gap-2 transition-colors hover:text-[#F2C230]">
                  <Phone className="h-4 w-4 text-[#F2C230]" aria-hidden="true" />
                  <span>{SITE.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${SITE.emailPrimary}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#F2C230]"
                >
                  <Mail className="h-4 w-4 text-[#F2C230]" aria-hidden="true" />
                  <span>{SITE.emailPrimary}</span>
                </a>
              </div>
            </div>

            {/* Inline Newsletter Subscribe */}
            <form onSubmit={handleSubscribe} className="mt-6" noValidate>
              <label
                htmlFor="footer-newsletter"
                className="block font-heading text-xs font-bold tracking-wider text-white uppercase"
              >
                Subscribe for Updates
              </label>
              <div className="mt-2.5 flex flex-col gap-2.5 sm:flex-row">
                <input
                  id="footer-newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="min-w-0 flex-1 rounded-lg border border-[#1F3B68] bg-[#0E2244] px-4 py-2.5 text-[15px] text-white placeholder:text-[#C8D4E6]/65 transition-colors focus:border-[#F2C230] focus:outline-none"
                />
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />
                <button
                  type="submit"
                  disabled={status.state === 'loading'}
                  className="gx-btn-hover inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#D9383A] px-5 py-2.5 font-heading text-[15px] font-bold text-white hover:bg-[#BD2D2F] disabled:opacity-60"
                >
                  {status.state === 'loading' ? '...' : 'Subscribe'}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              {status.state === 'success' && (
                <p role="status" className="mt-2 flex items-center gap-1.5 text-sm text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {status.message}
                </p>
              )}
              {status.state === 'error' && (
                <p role="alert" className="mt-2 text-sm text-amber-300">
                  {status.message}
                </p>
              )}
            </form>

            {/* Compact secondary Refrens badge */}
            <a
              href={SITE.refrensUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block overflow-hidden rounded-md opacity-80 transition-opacity duration-200 hover:opacity-100"
              aria-label="Accounting Powered by Refrens.com"
            >
              <img
                src={SITE.refrensBadge}
                alt="Accounting Powered by Refrens.com"
                className="h-auto w-[128px] object-contain"
                width="128"
                height="42"
                loading="lazy"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="gx-container py-5">
        <div className="flex flex-col items-center justify-between gap-3 text-center text-[13.5px] text-[#C8D4E6] sm:flex-row sm:px-14 sm:text-left">
          <p>© {new Date().getFullYear()} {SITE.legalName}. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link to="/privacy-policy" className="transition-colors hover:text-[#F2C230]">
              Privacy Policy
            </Link>
            <Link to="/terms-conditions" className="transition-colors hover:text-[#F2C230]">
              Terms of Use
            </Link>
            <Link to="/contact-us" className="transition-colors hover:text-[#F2C230]">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
