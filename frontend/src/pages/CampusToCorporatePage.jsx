import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  Briefcase,
  ChevronDown,
  ChevronRight,
  FileText,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Workflow,
} from 'lucide-react';
import Seo from '../components/Seo';
import Button from '../components/ui/Button';
import Reveal from '../components/ui/Reveal';
import DynamicIcon from '../components/DynamicIcon';
import ProgramQuickModal from '../components/ProgramQuickModal';
import TrainingEnquiryForm from '../components/TrainingEnquiryForm';
import CtaBanner from '../components/CtaBanner';
import { assetUrl } from '../utils/assetUrl';
import {
  C2C_AUDIENCES,
  C2C_BENEFITS,
  C2C_CATEGORIES,
  C2C_FORMATS,
  C2C_PROCESS_STEPS,
  C2C_PROGRAMS,
  getC2CCategoryById,
} from '../data/campusToCorporate';

const AUDIENCE_STYLES = {
  purple: 'bg-[#142D57] text-[#F2C230] border-[#2D5087]',
  plum: 'bg-[#142D57] text-white border-[#2D5087]',
  emerald: 'bg-[#142D57] text-[#F2C230] border-[#2D5087]',
  orange: 'bg-[#142D57] text-[#FCA5A5] border-[#2D5087]',
};

const PLACEMENT_CHECKLIST = [
  { title: 'Aptitude & Logical Reasoning', desc: 'Quantitative, analytical, and verbal mastery with timed practice sets.' },
  { title: 'Group Discussions', desc: 'Structured participation, leadership cues, and evaluated mock GD panels.' },
  { title: 'Interview Preparation', desc: 'Behavioral HR answers, technical fundamentals, and real mock panels.' },
  { title: 'Resume Building', desc: 'ATS-friendly CV structuring tailored for campus and off-campus drives.' },
  { title: 'Soft Skills & Presence', desc: 'Communication clarity, grooming, body language, and workplace etiquette.' },
];

const CAREER_READINESS_PILLARS = [
  {
    icon: MessageSquare,
    title: 'Communication & Soft Skills',
    desc: 'Confident spoken English, active listening, teamwork, and clear presentation delivery.',
  },
  {
    icon: UserCheck,
    title: 'Aptitude & Interview Prep',
    desc: 'Timed aptitude drills, GD simulations, and mock HR & technical interviews with feedback.',
  },
  {
    icon: FileText,
    title: 'Resume & Professional Profile',
    desc: 'Impactful ATS-ready resumes, LinkedIn positioning, and personal brand clarity.',
  },
  {
    icon: Briefcase,
    title: 'Workplace Readiness',
    desc: 'Corporate etiquette, accountability, collaboration tools, and day-one adaptability.',
  },
];

const AI_PILLARS = [
  {
    icon: Sparkles,
    title: 'Generative AI',
    desc: 'Plain-language understanding of modern AI assistants, prompting habits, and creative workflows.',
  },
  {
    icon: Workflow,
    title: 'Digital Productivity',
    desc: 'Applying smart tools to write clearer reports, plan tasks, analyze data, and collaborate faster.',
  },
  {
    icon: Bot,
    title: 'Automation Awareness',
    desc: 'Recognizing repetitive tasks suited for automation across business, finance, HR, and classrooms.',
  },
  {
    icon: ShieldCheck,
    title: 'Responsible AI',
    desc: 'Navigating data privacy, bias, misinformation, deepfakes, and transparent ethical usage.',
  },
];

export default function CampusToCorporatePage() {
  const [searchParams] = useSearchParams();
  const initialProgram = searchParams.get('program') || 'Employability Skills Development Program';
  const [activeProgram, setActiveProgram] = useState(null);
  const [expandedSlug, setExpandedSlug] = useState('');

  const programsByCategory = useMemo(() => {
    const map = {};
    for (const cat of C2C_CATEGORIES) {
      map[cat.id] = C2C_PROGRAMS.filter((p) => p.categoryId === cat.id);
    }
    return map;
  }, []);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOccupationalProgram',
    name: 'Grexotix Campus to Corporate (C2C) Training Programs',
    provider: { '@type': 'Organization', name: 'Grexotix Edutech LLP', url: 'https://grexotix.com' },
    description:
      '15 practical, industry-oriented training programs bridging education, employability skills, AI fluency, and corporate readiness.',
    educationalProgramMode: ['In-Person', 'Online', 'Blended'],
  };

  return (
    <>
      <Seo
        title="Campus to Corporate (C2C) — Bridging Education, Skills & Industry"
        description="Explore all 15 Grexotix Campus to Corporate training programs across Career & Employability, Corporate Upskilling, AI & Digital Skills, Entrepreneurship, and Community Empowerment."
        path="/campus-to-corporate"
        image="/images/photos/c2c-hero-mentor.jpg"
        schema={schema}
      />

      {/* SECTION A – HERO */}
      <section className="gx-hero-surface relative overflow-hidden text-white">
        <div className="gx-container relative grid grid-cols-1 items-center gap-8 py-12 sm:py-14 lg:grid-cols-12 lg:gap-10 lg:py-16">
          <div className="lg:col-span-6">
            <p className="mb-3 font-heading text-[13px] font-bold tracking-[0.14em] text-[#F2C230] uppercase">
              Grexotix | Training &amp; Development
            </p>
            <h1 className="text-[36px] leading-[1.08] font-bold tracking-tight text-white sm:text-[46px] lg:text-[54px]">
              CAMPUS TO <span className="text-[#F2C230]">CORPORATE</span>
            </h1>
            <p className="mt-3 font-heading text-lg font-bold text-white sm:text-2xl">
              Bridging Education, Skills &amp; Industry
            </p>
            <p className="mt-3.5 max-w-xl text-[15.5px] leading-relaxed text-[#C8D4E6] sm:text-[17.5px]">
              Building confident graduates, capable professionals and future-ready organisations through practical,
              industry-oriented learning.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <Button href="#programs" variant="purple" size="lg">
                Explore Programs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="#proposal-form" variant="primary" size="lg">
                Partner With Us
              </Button>
            </div>
            <div className="mt-6 grid max-w-md grid-cols-3 gap-4 border-t border-white/20 pt-5 text-left">
              <div>
                <p className="font-heading text-2xl font-bold text-white">15</p>
                <p className="text-[13px] text-[#C8D4E6]">Structured Programs</p>
              </div>
              <div>
                <p className="font-heading text-2xl font-bold text-white">5</p>
                <p className="text-[13px] text-[#C8D4E6]">Program Categories</p>
              </div>
              <div>
                <p className="font-heading text-2xl font-bold text-white">3</p>
                <p className="text-[13px] text-[#C8D4E6]">Delivery Formats</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#061124] shadow-2xl">
              <img
                src={assetUrl('/images/photos/c2c-hero-mentor.jpg')}
                alt="Experienced corporate mentor interacting with college students in a modern learning room"
                className="aspect-[4/3] w-full object-cover object-center"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B – SKILLS FOR EVERY STAGE OF GROWTH */}
      <section className="bg-transparent py-12 sm:py-14">
        <div className="gx-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold tracking-[0.14em] text-[#C8D4E6] uppercase">Who We Serve</p>
            <h2 className="mt-1.5 text-[26px] leading-tight font-bold text-white sm:text-[32px] lg:text-[38px]">
              Skills for Every Stage of Growth
            </h2>
            <p className="mt-2.5 text-[15.5px] text-body-muted sm:text-[17px]">
              Tailored learning journeys engineered for academic institutions, growing teams, educators, and communities.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {C2C_AUDIENCES.map((aud, idx) => (
              <Reveal key={aud.title} delay={idx * 45}>
                <div className="flex h-full flex-col rounded-xl border border-white/15 bg-[#0E2244] p-5 shadow-[var(--shadow-card)] gx-card-hover transition-all duration-200 hover:-translate-y-0.5 hover:border-white/40">
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${AUDIENCE_STYLES[aud.accent]}`}
                  >
                    <DynamicIcon name={aud.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-[19px] font-bold text-white sm:text-[20px]">{aud.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-body-muted">{aud.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION C – ALL 15 PROGRAMS GROUPED INTO 5 COLOR-CODED CATEGORIES WITH EXPANDABLE ACCORDIONS */}
      <section id="programs" className="scroll-mt-20 border-y border-white/15 bg-white/[0.045] py-12 sm:py-14 lg:py-16">
        <div className="gx-container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold tracking-[0.14em] text-[#C8D4E6] uppercase">Complete Program Catalog</p>
            <h2 className="mt-1.5 text-[26px] leading-tight font-bold text-white sm:text-[32px] lg:text-[38px]">
              Training Programs That Make a Difference
            </h2>
            <p className="mt-2.5 text-[15.5px] text-body-muted sm:text-[17px]">
              Expand any of the 15 programs below to inspect its objective, key modules, and expected learning outcome,
              or open its dedicated program page.
            </p>
          </div>

          <div className="mt-9 space-y-5">
            {C2C_CATEGORIES.map((cat) => {
              const items = programsByCategory[cat.id] || [];
              return (
                <div
                  key={cat.id}
                  className="overflow-hidden rounded-2xl border border-white/15 bg-[#0E2244] shadow-[var(--shadow-card)] gx-card-hover"
                >
                  <div className={`h-1.5 w-full ${cat.topBarClass}`} />
                  <div className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                      <div className="flex items-start gap-3.5">
                        <span
                          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white"
                          style={{ backgroundColor: cat.accentHex }}
                        >
                          <DynamicIcon name={cat.icon} className="h-5 w-5" />
                        </span>
                        <div>
                          <h3 className="text-[20px] font-bold text-white sm:text-[23px]">{cat.title}</h3>
                          <p className="mt-0.5 text-[15px] text-body-muted">{cat.shortDesc}</p>
                        </div>
                      </div>
                      <span className={`rounded-full border px-3 py-1 text-xs font-bold ${cat.badgeClass}`}>
                        {items.length} {items.length === 1 ? 'Program' : 'Programs'}
                      </span>
                    </div>

                    <div className="mt-4 divide-y divide-border-subtle">
                      {items.map((prog) => {
                        const isOpen = expandedSlug === prog.slug;
                        return (
                          <div key={prog.slug} className="py-3">
                            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                              <button
                                type="button"
                                aria-expanded={isOpen}
                                onClick={() => setExpandedSlug(isOpen ? '' : prog.slug)}
                                className="group flex flex-1 cursor-pointer items-center justify-between gap-3 text-left"
                              >
                                <div>
                                  <h4 className="text-[18px] font-bold text-white group-hover:text-white sm:text-[19px]">
                                    {prog.name}
                                  </h4>
                                  <p className="mt-0.5 text-[14.5px] text-body-muted">{prog.shortDesc}</p>
                                </div>
                                <ChevronDown
                                  className={`h-5 w-5 shrink-0 text-[#C8D4E6] transition-transform ${isOpen ? 'rotate-180' : ''}`}
                                  aria-hidden="true"
                                />
                              </button>

                              <div className="flex shrink-0 items-center gap-3 pl-0 sm:pl-4">
                                <button
                                  type="button"
                                  onClick={() => setActiveProgram(prog)}
                                  className="cursor-pointer text-sm font-semibold text-white underline-offset-4 hover:text-white hover:underline"
                                >
                                  Quick View
                                </button>
                                <Link
                                  to={`/campus-to-corporate/${prog.slug}`}
                                  className="inline-flex items-center gap-0.5 text-sm font-bold text-[#C8D4E6] hover:text-white"
                                >
                                  Full Page
                                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                              </div>
                            </div>

                            {isOpen && (
                              <div className="mt-4 rounded-xl border border-white/15 bg-white/[0.045] p-4 sm:p-5">
                                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                                  <div className="space-y-3 lg:col-span-5">
                                    <div>
                                      <p className="text-xs font-bold tracking-wider text-[#C8D4E6] uppercase">Objective</p>
                                      <p className="mt-1 text-[15px] leading-relaxed text-body">{prog.objective}</p>
                                    </div>
                                    <div className="rounded-lg border border-white/20 bg-white/10 p-3.5">
                                      <p className="text-xs font-bold tracking-wider text-white uppercase">Expected Outcome</p>
                                      <p className="mt-1 text-[15px] text-white">{prog.outcome}</p>
                                    </div>
                                    <p className="text-sm text-body-muted">
                                      <strong className="text-white">Target Audience:</strong> {prog.targetAudience}
                                    </p>
                                  </div>

                                  <div className="lg:col-span-7">
                                    <p className="text-xs font-bold tracking-wider text-[#C8D4E6] uppercase">Key Modules</p>
                                    <ul className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                                      {prog.keyModules.map((mod) => (
                                        <li key={mod.title} className="rounded-lg border border-white/15 bg-[#0E2244] p-3">
                                          <p className="text-[14.5px] font-bold text-white">{mod.title}</p>
                                          <p className="mt-0.5 text-[13.5px] leading-snug text-body-muted">{mod.detail}</p>
                                        </li>
                                      ))}
                                    </ul>
                                    <div className="mt-4 flex flex-wrap gap-3">
                                      <Button to={`/campus-to-corporate/${prog.slug}`} variant="navy" size="sm">
                                        Open Program Details
                                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                      </Button>
                                      <Button
                                        to={`/campus-to-corporate?program=${encodeURIComponent(prog.name)}#proposal-form`}
                                        variant="primary"
                                        size="sm"
                                      >
                                        Request Proposal
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION D – CAMPUS PLACEMENT PREPARATION */}
      <section className="bg-transparent py-12 sm:py-14 lg:py-16">
        <div className="gx-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/15 shadow-[var(--shadow-card)] gx-card-hover">
              <img
                src={assetUrl('/images/photos/c2c-placement.jpg')}
                alt="University students practicing mock interviews and group discussions in a placement training workshop"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
          <Reveal delay={60} className="lg:col-span-6">
            <p className="text-sm font-bold tracking-[0.14em] text-[#F2C230] uppercase">Placement Readiness</p>
            <h2 className="mt-1.5 text-[26px] leading-tight font-bold text-white sm:text-[32px] lg:text-[38px]">
              Campus Placement Preparation That Converts Into Offers
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-body-muted sm:text-[17px]">
              A focused, practical training track built to strengthen student confidence across every stage of campus and
              off-campus recruitment drives.
            </p>
            <ul className="mt-5 space-y-2.5">
              {PLACEMENT_CHECKLIST.map((item, idx) => (
                <li
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-lg border border-[#1F3B68] bg-[#0B1A36] p-3.5"
                >
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[#142D57] font-heading text-xs font-bold text-[#F2C230]">
                    {idx + 1}
                  </span>
                  <div>
                    <p className="text-[15.5px] font-bold text-white">{item.title}</p>
                    <p className="text-sm text-body-muted">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* SECTION E – FROM CAMPUS LEARNING TO CAREER READINESS */}
      <section className="gx-blue-gradient py-12 text-white sm:py-14 lg:py-16">
        <div className="gx-container">
          <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-heading text-sm font-bold tracking-[0.12em] text-[#C8D4E6] uppercase">
                Career Readiness Pillars
              </p>
              <h2 className="mt-1.5 text-[26px] leading-tight font-bold text-white sm:text-[32px] lg:text-[38px]">
                From Campus Learning to Career Readiness
              </h2>
              <p className="mt-2.5 text-[15.5px] text-[#C8D4E6] sm:text-[17px]">
                Moving learners beyond textbook theory into practical workplace habits, recruiter-ready profiles, and
                polished communication.
              </p>
            </div>
            <Button href="#proposal-form" variant="primary" size="md">
              Request Institutional Training
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CAREER_READINESS_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="gx-blue-card rounded-xl p-5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/12 text-[#C8D4E6]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3.5 text-[19px] font-bold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[#C8D4E6]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION F – AI & FUTURE TECHNOLOGY */}
      <section className="bg-transparent py-12 sm:py-14 lg:py-16">
        <div className="gx-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="order-2 lg:order-1 lg:col-span-6">
            <p className="text-sm font-bold tracking-[0.14em] text-[#C8D4E6] uppercase">AI &amp; Future Technology</p>
            <h2 className="mt-1.5 text-[26px] leading-tight font-bold text-white sm:text-[32px] lg:text-[38px]">
              Preparing Learners for an AI-Driven Workplace
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-body-muted sm:text-[17px]">
              Every modern profession is evolving alongside artificial intelligence and digital automation. Our practical
              sessions demystify emerging tools without jargon or heavy coding.
            </p>
            <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {AI_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-xl border border-white/15 bg-white/[0.045] p-4">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-primary text-white">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="text-[16px] font-bold text-white">{item.title}</h3>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-body-muted">{item.desc}</p>
                  </div>
                );
              })}
            </div>
            <div className="mt-5">
              <Button to="/campus-to-corporate/ai-awareness-future-technology-program" variant="navy" size="md">
                Explore AI Awareness Program
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>

          <Reveal delay={60} className="order-1 lg:order-2 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/15 shadow-[var(--shadow-card)] gx-card-hover">
              <img
                src={assetUrl('/images/photos/c2c-ai-future.jpg')}
                alt="Young professionals analyzing data dashboards and modern digital productivity workflows"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION G – 5-STEP LEARNING DELIVERY PROCESS */}
      <section className="border-y border-white/15 gx-section-alt py-12 sm:py-14 lg:py-16">
        <div className="gx-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold tracking-[0.14em] text-[#C8D4E6] uppercase">Training Methodology</p>
            <h2 className="mt-1.5 text-[26px] leading-tight font-bold text-white sm:text-[32px] lg:text-[38px]">
              Learning That Goes Beyond the Classroom
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-5">
            {C2C_PROCESS_STEPS.map((step, idx) => (
              <div key={step.number} className="relative">
                <div className="flex h-full flex-col rounded-xl border border-white/15 bg-[#0E2244] p-5 shadow-[var(--shadow-card)] gx-card-hover">
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-xs font-bold tracking-widest text-[#C8D4E6]">
                      STEP {step.number}
                    </span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-primary text-white">
                      <DynamicIcon name={step.icon} className="h-4 w-4" />
                    </span>
                  </div>
                  <h3 className="mt-3.5 text-[19px] font-bold text-white">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-body-muted">{step.description}</p>
                </div>
                {idx < C2C_PROCESS_STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 -right-3 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#0E2244] text-[#C8D4E6] shadow-sm md:flex"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION H – FLEXIBLE TRAINING FORMATS */}
      <section className="bg-transparent py-12 sm:py-14 lg:py-16">
        <div className="gx-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold tracking-[0.14em] text-[#C8D4E6] uppercase">Delivery Modes</p>
            <h2 className="mt-1.5 text-[26px] leading-tight font-bold text-white sm:text-[32px] lg:text-[38px]">
              Flexible Training Formats
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {C2C_FORMATS.map((fmt) => (
              <article
                key={fmt.title}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0E2244] shadow-[var(--shadow-card)] gx-card-hover"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={fmt.image}
                    alt={fmt.alt}
                    className="aspect-[16/10] w-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 rounded-md bg-brand-charcoal/90 px-3 py-1 font-heading text-xs font-semibold text-white">
                    {fmt.tag}
                  </span>
                </div>
                <div className="flex-1 p-5">
                  <h3 className="text-[20px] font-bold text-white">{fmt.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-body-muted">{fmt.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION I – MORE THAN TRAINING */}
      <section className="border-t border-white/15 gx-section-alt py-12 sm:py-14">
        <div className="gx-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold tracking-[0.14em] text-[#C8D4E6] uppercase">Why Choose Grexotix</p>
            <h2 className="mt-1.5 text-[26px] leading-tight font-bold text-white sm:text-[32px] lg:text-[38px]">
              More Than Training
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {C2C_BENEFITS.map((ben) => (
              <div key={ben.title} className="rounded-xl border border-white/15 bg-[#0E2244] p-5 shadow-[var(--shadow-card)] gx-card-hover">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white">
                  <DynamicIcon name={ben.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-3.5 text-[19px] font-bold text-white">{ben.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-body-muted">{ben.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INLINE TRAINING PROPOSAL ENQUIRY FORM */}
      <section id="proposal-form" className="scroll-mt-20 border-t border-white/15 bg-[#0E2244] py-12 sm:py-14 lg:py-16">
        <div className="gx-container grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-bold tracking-[0.14em] text-[#F2C230] uppercase">Partner With Grexotix</p>
            <h2 className="mt-1.5 text-[26px] leading-tight font-bold text-white sm:text-[32px]">
              Plan Your Next Campus or Team Program
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-body-muted sm:text-[17px]">
              Share your audience, preferred modules, and tentative schedule. Our training team will prepare a
              customized syllabus and transparent proposal.
            </p>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-[15px] text-[#C8D4E6] marker:text-[#F2C230]">
              {[
                'Custom durations from 1-day seminars to 40-hour bootcamps',
                'Optional pre- and post-training assessments & scorecards',
                'Completion certificates & placement mock feedback',
                'Delivered across India & virtual global cohorts',
              ].map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <TrainingEnquiryForm
              defaultProgram={initialProgram}
              sourcePage="/campus-to-corporate"
            />
          </div>
        </div>
      </section>

      {/* SECTION J – FINAL CTA */}
      <CtaBanner
        eyebrow="Grexotix Campus to Corporate"
        title="Let's Build a More Skilled, Future-Ready Generation."
        description="Partner with Grexotix to create meaningful learning and development opportunities for your institution or organisation."
        primaryLabel="Request a Training Proposal"
        primaryTo="#proposal-form"
        secondaryLabel="Contact Our Team"
        secondaryTo="/contact-us"
      />

      <ProgramQuickModal
        program={activeProgram}
        category={activeProgram ? getC2CCategoryById(activeProgram.categoryId) : null}
        onClose={() => setActiveProgram(null)}
      />
    </>
  );
}
