import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronRight,
  Database,
  Globe,
  Smartphone,
  Star,
  TrendingUp,
} from 'lucide-react';
import Seo from '../components/Seo';
import DigitalStudioHero from '../components/studio/DigitalStudioHero';
import ClientLogoCarousel from '../components/ClientLogoCarousel';
import DynamicIcon from '../components/DynamicIcon';
import Button from '../components/ui/Button';
import CtaBanner from '../components/CtaBanner';
import { CLIENTS, GOOGLE_REVIEWS_SUMMARY, SITE, TESTIMONIALS } from '../data/site';
import { SERVICES_LIST } from '../data/services';
import { C2C_CATEGORIES } from '../data/campusToCorporate';
import { assetUrl } from '../utils/assetUrl';

const CORE_SERVICES = [
  'web-development',
  'mobile-apps',
  'digital-marketing',
  'branding',
  'saas-development',
  'software-development',
  'ui-ux-designing',
  'e-commerce-development',
].map((slug) => SERVICES_LIST.find((s) => s.slug === slug)).filter(Boolean);

const PLATFORM_CAPABILITIES = [
  { icon: Globe, label: 'Web, WordPress & E-Commerce' },
  { icon: Smartphone, label: 'Android, iOS & Cross-Platform Apps' },
  { icon: Database, label: 'SaaS, REST APIs & MySQL Systems' },
  { icon: TrendingUp, label: 'SEO, Meta Ads & AI Automation' },
];

const WHY_CHOOSE = [
  {
    title: 'Proven Multi-Domain Experience',
    desc: 'Founded in 2024 on 16+ years of combined leadership expertise across web engineering, digital marketing, education, and consulting.',
  },
  {
    title: 'Conversion & Outcome Focus',
    desc: 'Websites, campaigns, and software engineered to generate genuine enquiries — not decorative brochures.',
  },
  {
    title: 'Industry-Aligned Training',
    desc: 'Practical workshops, mock drives, and live project mentoring across schools, colleges, and corporate teams.',
  },
  {
    title: 'End-to-End Partnership',
    desc: 'From ideation and architecture through launch, SEO, upskilling, and long-term maintenance under one roof.',
  },
];

const ORG_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Grexotix Edutech LLP',
  url: 'https://grexotix.com',
  logo: 'https://grexotix.com/images/brand/grexotix-logo-alt.png',
  email: 'info@grexotix.com',
  telephone: '+91-9345389135',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Vivekananda Nagar, Thamizhagam Road',
    addressLocality: 'Udhagamandalam',
    addressRegion: 'Tamil Nadu',
    postalCode: '643001',
    addressCountry: 'IN',
  },
};

export default function HomePage() {
  const [showAllReviews, setShowAllReviews] = useState(false);
  const visibleTestimonials = showAllReviews ? TESTIMONIALS : TESTIMONIALS.slice(0, 3);

  return (
    <div className="gx-blue-page text-white">
      <Seo
        title="Grexotix Edutech LLP — Web Development, Digital Marketing, AI & Education"
        description="Grexotix Edutech LLP delivers Web Development, Mobile App Development, Digital Marketing, Graphic Design, SEO Services, AI Development, Consulting, and Education & Training."
        path="/"
        schema={ORG_SCHEMA}
      />

      {/* 1. SERVICE SHOWCASE HERO SLIDER (7 slides) */}
      <DigitalStudioHero />

      {/* 2. COMPANY INTRODUCTION */}
      <section className="border-t border-white/10 py-14 sm:py-16 lg:py-20">
        <div className="gx-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="gx-img-zoom-wrap rounded-2xl border border-white/14">
              <img
                src={assetUrl('/images/photos/about-team.jpg')}
                alt="Grexotix Edutech LLP technology and consulting team reviewing a live web application"
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div className="lg:col-span-6">
            <p className="font-heading text-sm font-bold tracking-[0.14em] text-[#F2C230] uppercase">
              Who We Are
            </p>
            <h2 className="mt-2.5 text-[24px] leading-tight font-bold text-white sm:text-[30px] lg:text-[34px]">
              Technology, Training &amp; Consulting Built for Real Impact
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-white/90 sm:text-[17.5px] lg:text-[18.5px]">
              Headquartered in Udhagamandalam (Ooty), The Nilgiris, <strong className="text-white">{SITE.legalName}</strong>{' '}
              partners with businesses, startups, schools, colleges, and entrepreneurs across India and international
              markets — delivering Web Development, Mobile App Development, Graphic Design, Digital Marketing, SEO
              Services, AI Automation, and structured Education &amp; Training.
            </p>
            <p className="mt-3.5 text-[16px] leading-relaxed text-[#C8D4E6] sm:text-[17.5px]">
              Built on 16+ years of combined team experience, we blend practical engineering with clear business
              strategy from ideation to execution.
            </p>
            <div className="mt-7">
              <Button to="/about-us" variant="primary" size="lg">
                About Grexotix
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR CORE SERVICES — 8 Dark Blocks (4 × 2 desktop grid) */}
      <section className="gx-section-alt py-14 sm:py-16 lg:py-20">
        <div className="gx-container">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-heading text-sm font-bold tracking-[0.14em] text-[#F2C230] uppercase">
                Our Core Services
              </p>
              <h2 className="mt-2 text-[24px] leading-tight font-bold text-white sm:text-[30px] lg:text-[34px]">
                End-to-End Digital Capabilities
              </h2>
              <p className="mt-2.5 text-[16px] leading-relaxed text-[#C8D4E6] sm:text-[17.5px]">
                Every engagement focuses on clarity, speed, security, and measurable business growth.
              </p>
            </div>
            <Button to="/services" variant="outlineLight">
              View All Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_SERVICES.map((svc) => (
              <Link
                key={svc.slug}
                to={`/services/${svc.slug}`}
                className="gx-blue-card gx-card-hover group flex min-h-[225px] flex-col justify-between rounded-xl p-6"
              >
                <div>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[#142D57] text-[#F2C230] transition-colors duration-200 group-hover:bg-[#D9383A] group-hover:text-white">
                    <DynamicIcon name={svc.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-[19px] font-bold text-white transition-colors group-hover:text-white sm:text-[21px]">
                    {svc.title}
                  </h3>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-[#C8D4E6] sm:text-[16.5px]">{svc.shortDesc}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 font-heading text-[13.5px] font-bold tracking-wide text-[#F2C230] uppercase">
                  Learn More
                  <ChevronRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TECHNOLOGY & DEVELOPMENT SOLUTIONS */}
      <section className="py-14 text-white sm:py-16 lg:py-20">
        <div className="gx-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="font-heading text-sm font-bold tracking-[0.14em] text-[#F2C230] uppercase">
              Technology &amp; Development
            </p>
            <h2 className="mt-2 text-[24px] leading-tight font-bold text-white sm:text-[30px] lg:text-[34px]">
              Engineered Platforms Ready to Scale
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-white/90 sm:text-[17.5px]">
              We architect responsive corporate websites, WooCommerce &amp; Shopify stores, custom APIs, multi-tenant SaaS
              applications, Flutter/React Native mobile apps, and practical AI workflow integrations.
            </p>
            <ul className="mt-6 grid grid-cols-1 gap-3.5 text-[16px] text-white sm:grid-cols-2 sm:text-[17px]">
              {PLATFORM_CAPABILITIES.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3 border-b border-[#1F3B68] pb-2.5">
                  <Icon className="h-5 w-5 shrink-0 text-[#F2C230]" aria-hidden="true" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <Button to="/services/it-services" variant="purple" size="lg">
                Explore IT Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/contact-us?type=Technology+Services" variant="outlineLight" size="lg">
                Discuss a Project
              </Button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="gx-img-zoom-wrap rounded-2xl border border-white/14">
              <img
                src={assetUrl('/images/photos/hero-corporate.jpg')}
                alt="Grexotix engineering and consulting team reviewing software architecture"
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. EDUCATION & TRAINING — School to Corporate Teams */}
      <section className="gx-section-alt py-14 sm:py-16 lg:py-20">
        <div className="gx-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <p className="font-heading text-sm font-bold tracking-[0.14em] text-[#F2C230] uppercase">
              Education &amp; Training
            </p>
            <h2 className="mt-2 text-[24px] leading-tight font-bold text-white sm:text-[30px] lg:text-[34px]">
              Holistic Skill Development From School to Corporate Teams
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-white/90 sm:text-[17.5px]">
              Grexotix equips schools, students, colleges, educators, and corporate teams with structured programs
              blending academics, coding, AI literacy, emotional intelligence, communication, and leadership.
            </p>
            <div className="mt-5 space-y-3 border-l-2 border-white/20 pl-4 text-[16px] text-white/90 sm:text-[17px]">
              <p><strong className="text-white">Schools &amp; Students:</strong> Grade-wise STEM, coding, life skills &amp; leadership development.</p>
              <p><strong className="text-white">Faculty Empowerment (FDP):</strong> Digital classroom tools, NEP alignment &amp; modern pedagogy.</p>
              <p><strong className="text-white">Colleges &amp; Corporate Teams:</strong> Placement readiness, upskilling workshops &amp; leadership tracks.</p>
            </div>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <Button to="/schools" variant="primary" size="lg">
                Schools Curriculum
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/education" variant="outlineLight" size="lg">
                Education Overview
              </Button>
            </div>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="gx-img-zoom-wrap rounded-2xl border border-white/14">
              <img
                src={assetUrl('/images/photos/schools-holistic.jpg')}
                alt="Educator guiding school students in a modern classroom"
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. CAMPUS TO CORPORATE */}
      <section className="py-14 sm:py-16 lg:py-20">
        <div className="gx-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="gx-img-zoom-wrap rounded-2xl border border-white/14">
              <img
                src={assetUrl('/images/photos/c2c-hero-mentor.jpg')}
                alt="Trainer mentoring college students during a Campus to Corporate workshop"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="font-heading text-sm font-bold tracking-[0.14em] text-[#F2C230] uppercase">
              Flagship Program
            </p>
            <h2 className="mt-2 text-[24px] leading-tight font-bold text-white sm:text-[30px] lg:text-[34px]">
              Campus to Corporate (C2C)
            </h2>
            <p className="mt-3.5 text-[16px] leading-relaxed text-white/90 sm:text-[17.5px]">
              15 practical, industry-oriented training programs organized across five focused tracks — available
              on-campus, online, or hybrid for colleges, corporates, schools, and communities.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {C2C_CATEGORIES.map((cat) => (
                <span
                  key={cat.id}
                  className="rounded-md border border-white/18 bg-white/6 px-3.5 py-1.5 font-heading text-[13.5px] font-semibold text-white sm:text-[14.5px]"
                >
                  {cat.title}
                </span>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <Button to="/campus-to-corporate" variant="primary" size="lg">
                Explore All 15 Programs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/campus-to-corporate#proposal-form" variant="outlineLight" size="lg">
                Request Proposal
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. INNOVATION LAB */}
      <section className="gx-section-alt py-14 sm:py-16 lg:py-20">
        <div className="gx-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="font-heading text-sm font-bold tracking-[0.14em] text-[#F2C230] uppercase">
              Research &amp; Development
            </p>
            <h2 className="mt-2 text-[24px] leading-tight font-bold text-white sm:text-[30px] lg:text-[34px]">
              Grexotix Innovation Lab
            </h2>
            <p className="mt-3.5 text-[16px] leading-relaxed text-[#C8D4E6] sm:text-[17.5px]">
              Where evidence-based pedagogy meets applied emerging technology research.
            </p>
            <div className="mt-6 divide-y divide-white/12 border-y border-white/12">
              <Link to="/education-research" className="group flex items-center justify-between py-5 transition-colors hover:bg-white/[0.03] px-2 rounded-lg">
                <div>
                  <h3 className="text-[19px] font-bold text-white transition-colors group-hover:text-white sm:text-[21px]">
                    Education Research
                  </h3>
                  <p className="mt-1 text-[15.5px] text-[#C8D4E6] sm:text-[16.5px]">
                    Curriculum design, experiential pedagogy, assessment &amp; global benchmarks.
                  </p>
                </div>
                <ChevronRight className="h-5 w-5 shrink-0 text-[#C8D4E6]/80 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white" aria-hidden="true" />
              </Link>
              <Link to="/technology-research" className="group flex items-center justify-between py-5 transition-colors hover:bg-white/[0.03] px-2 rounded-lg">
                <div>
                  <h3 className="text-[19px] font-bold text-white transition-colors group-hover:text-white sm:text-[21px]">
                    Technology Research
                  </h3>
                  <p className="mt-1 text-[15.5px] text-[#C8D4E6] sm:text-[16.5px]">
                    AI, SaaS, RPA automation, IoT, robotics, data science &amp; cybersecurity.
                  </p>
                </div>
                <ChevronRight className="h-5 w-5 shrink-0 text-[#C8D4E6]/80 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="gx-img-zoom-wrap rounded-2xl border border-white/14">
              <img
                src={assetUrl('/images/photos/innovation-lab.jpg')}
                alt="Students and researchers prototyping in Grexotix Innovation Lab"
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. OUR PRODUCTS (Coming Soon Banner) */}
      <section className="py-12 text-white sm:py-14">
        <div className="gx-container">
          <div className="gx-blue-card flex flex-col items-start justify-between gap-6 rounded-2xl p-8 lg:flex-row lg:items-center lg:p-10">
            <div className="max-w-3xl">
              <p className="font-heading text-sm font-bold tracking-[0.14em] text-[#F2C230] uppercase">
                Our Products · Coming Soon
              </p>
              <h2 className="mt-2 text-[24px] font-bold text-white sm:text-[30px]">
                Innovative Digital Products Under Development
              </h2>
              <p className="mt-2.5 text-[16px] text-white/90 sm:text-[17.5px]">
                We are building digital solutions to simplify business operations, improve productivity and create better
                digital experiences.
              </p>
            </div>
            <Button to="/our-products" variant="purple" size="lg">
              View Our Products
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      {/* 9. SKILL HUB */}
      <section className="gx-section-alt py-12 sm:py-14">
        <div className="gx-container flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-heading text-sm font-bold tracking-[0.14em] text-[#F2C230] uppercase">
              Grexotix Skill Hub
            </p>
            <h2 className="mt-2 text-[24px] leading-tight font-bold text-white sm:text-[30px] lg:text-[34px]">
              Industry-Ready Career Courses
            </h2>
            <p className="mt-2.5 text-[16px] text-[#C8D4E6] sm:text-[17.5px]">
              Practical mentoring in Python, Web Apps, Digital Marketing, AI, Communicative English, Design Thinking,
              Agile, and Leadership.
            </p>
          </div>
          <Button to="/skill-hub" variant="primary" size="lg">
            Browse Courses
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </section>

      {/* 10. WHY CHOOSE GREXOTIX */}
      <section className="py-14 sm:py-16 lg:py-20">
        <div className="gx-container">
          <div className="max-w-2xl">
            <p className="font-heading text-sm font-bold tracking-[0.14em] text-[#F2C230] uppercase">
              Why Choose Grexotix
            </p>
            <h2 className="mt-2 text-[24px] leading-tight font-bold text-white sm:text-[30px] lg:text-[34px]">
              Practical Execution Over Promises
            </h2>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-x-10 gap-y-6 border-t border-white/12 pt-8 md:grid-cols-2">
            {WHY_CHOOSE.map((w) => (
              <div key={w.title} className="border-b border-white/10 pb-6">
                <h3 className="text-[20px] font-bold text-white sm:text-[22px]">{w.title}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-[#C8D4E6] sm:text-[17.5px]">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. PRESTIGIOUS CLIENTS — 5-Logo Desktop Carousel (Homepage Exclusive) */}
      <section className="gx-section-alt py-14 sm:py-16 lg:py-20">
        <div className="gx-container">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-heading text-sm font-bold tracking-[0.14em] text-[#F2C230] uppercase">
                Our Network
              </p>
              <h2 className="mt-2 text-[24px] leading-tight font-bold text-white sm:text-[30px] lg:text-[34px]">
                Brands That Trust Grexotix
              </h2>
            </div>
            <Button to="/our-network" variant="outlineLight" size="md">
              View Full Network
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-8">
            <ClientLogoCarousel clients={CLIENTS} label="Brands that trust Grexotix" />
          </div>
        </div>
      </section>

      {/* 12. VERIFIED CLIENT TESTIMONIALS */}
      <section className="py-14 sm:py-16 lg:py-20">
        <div className="gx-container">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-heading text-sm font-bold tracking-[0.14em] text-[#F2C230] uppercase">
                Verified Reviews
              </p>
              <h2 className="mt-2 text-[24px] leading-tight font-bold text-white sm:text-[30px] lg:text-[34px]">
                Trusted by People
              </h2>
            </div>
            <div className="gx-blue-card inline-flex items-center gap-3 rounded-xl px-4 py-3">
              <div className="flex items-center gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400" aria-hidden="true" />
                ))}
              </div>
              <div className="text-sm">
                <p className="font-heading font-bold text-white">
                  {GOOGLE_REVIEWS_SUMMARY.score} / {GOOGLE_REVIEWS_SUMMARY.outOf} on Google
                </p>
                <p className="text-xs text-[#C8D4E6]">{GOOGLE_REVIEWS_SUMMARY.totalReviews} verified reviews</p>
              </div>
            </div>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
            {visibleTestimonials.map((item) => (
              <figure
                key={item.name}
                className="gx-blue-card gx-card-hover flex h-full flex-col rounded-xl p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-amber-400" aria-label="5 stars">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="text-[13px] font-medium text-[#C8D4E6]">{item.source}</span>
                </div>
                <blockquote className="mt-4 flex-1 text-[16px] leading-relaxed text-white/90 sm:text-[17px]">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-5 border-t border-white/12 pt-4">
                  <p className="font-heading text-[17px] font-bold text-white">{item.name}</p>
                  <p className="text-[13.5px] text-[#C8D4E6]">{item.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button variant="outlineLight" size="md" onClick={() => setShowAllReviews((prev) => !prev)}>
              {showAllReviews ? 'Show Fewer Reviews' : 'Read More Reviews'}
            </Button>
            <Button to="/client-testimonials" variant="primary" size="md">
              Client Testimonials Page
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      {/* 13. FINAL ENQUIRY CTA */}
      <CtaBanner
        eyebrow="Start a Conversation"
        title="Ready to Build, Market, or Upskill With Grexotix?"
        description="Connect with our team for Web & App Development, Digital Marketing, AI Automation, Consulting, or Campus to Corporate training."
        primaryLabel="Contact Grexotix"
        primaryTo="/contact-us"
        secondaryLabel="Explore Our Services"
        secondaryTo="/services"
      />
    </div>
  );
}
