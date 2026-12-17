import { ArrowRight, Award, ExternalLink, Eye, Target } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import Reveal from '../components/ui/Reveal';
import CtaBanner from '../components/CtaBanner';
import { SITE } from '../data/site';
import { assetUrl } from '../utils/assetUrl';

const AWARD_URL = 'https://www.corporatevision-news.com/winners/grexotix-edutech-llp-2/';

const WHAT_WE_DO = [
  { title: 'Website Designing & Development', desc: 'Professional, responsive, and scalable websites tailored for businesses of all sizes.' },
  { title: 'Corporate & Campus Training', desc: 'Placement-oriented, employability-focused programs for students and working professionals.' },
  { title: 'Professional Training & Workshops', desc: 'Hands-on learning in web design, digital marketing, AI literacy, and industry-relevant skills.' },
  { title: 'Digital Marketing & Social Media', desc: 'ROI-driven campaigns that build brands, generate qualified leads, and engage audiences.' },
  { title: 'K-12 Skill Development', desc: 'Introducing technical, creative, life, and leadership skills to learners from school through Grade 12.' },
  { title: 'Innovation & Research', desc: 'Exploring AI, SaaS, automation, and modern pedagogy to design future-ready solutions.' },
];

const WHY_CHOOSE = [
  { title: 'Proven Experience', desc: 'A strong foundation built over 16+ years of combined team expertise in training, education, and IT services.' },
  { title: 'Industry-Ready Training', desc: 'Practical, project-driven courses that prepare students and professionals for real-world challenges.' },
  { title: 'Creative & Custom Solutions', desc: 'Every business and institution is unique — so are our digital strategies and training roadmaps.' },
  { title: 'Trusted Partner', desc: 'From schools to corporates and startups to global enterprises, partners choose us for measurable results.' },
];

export default function AboutPage() {
  return (
    <div className="gx-blue-page text-white">
      <Seo
        title="About Us — About Grexotix, Our Achievement & Media Innovator Awards 2026"
        description="Founded in 2024 on 16+ years of combined expertise, Grexotix Edutech LLP blends technology, education, consulting, and research — featuring our milestones and Media Innovator Awards 2026 listing."
        path="/about-us"
      />
      <PageHero
        eyebrow="About Grexotix"
        title="Empowering Growth Through"
        highlight="Technology & Education"
        description="At Grexotix, we don't just follow trends — we build practical solutions that help businesses grow, students succeed, and organizations lead."
        breadcrumbs={[{ label: 'About Us' }]}
        surface="transparent"
      />

      {/* Who We Are */}
      <section className="border-t border-white/12 py-12 sm:py-14">
        <div className="gx-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-6">
            <img
              src={assetUrl('/images/photos/about-team.jpg')}
              alt="Grexotix Edutech LLP technology and consulting team reviewing a live web application"
              className="aspect-[16/10] w-full rounded-xl border border-white/18 object-cover"
            />
          </Reveal>
          <Reveal delay={60} className="lg:col-span-6">
            <h2 className="text-[26px] leading-tight font-bold text-white sm:text-[34px]">Who We Are</h2>
            <p className="mt-4 text-[16px] leading-relaxed text-white/90">
              Founded in {SITE.foundedYear} in Udhagamandalam (Ooty), The Nilgiris, <strong className="text-white">{SITE.legalName}</strong>{' '}
              was built on one powerful idea: to empower people and organizations through technology and training. Our
              team brings over <strong className="text-white">{SITE.combinedExperienceYears} years</strong> of combined expertise in website
              design, software development, digital marketing, training, and consulting.
            </p>
            <p className="mt-3 text-[16px] leading-relaxed text-[#C8D4E6]">
              From humble beginnings to becoming a recognized Edutech LLP, Grexotix serves businesses, colleges,
              schools, and professionals across India and 10 countries worldwide.
            </p>
            <p className="mt-5 text-sm font-semibold text-white">
              At Grexotix, growth is not an option. It’s a Promise.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-t border-white/12 py-12 sm:py-14">
        <div className="gx-container grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="gx-blue-card rounded-xl p-7 sm:p-8">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-[#C8D4E6]">
              <Target className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-2xl font-bold text-white">Our Mission</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-white/90">
              To empower education, businesses, and individuals through the seamless fusion of technology, training, and
              strategic consulting — transforming learning into an innovative, practical, and future-focused experience
              that prepares learners and organizations to lead in a digital-first world.
            </p>
          </div>
          <div className="gx-blue-card rounded-xl p-7 sm:p-8">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-[#C8D4E6]">
              <Eye className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-2xl font-bold text-white">Our Vision</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-white/90">
              To build a globally recognized ecosystem of innovation where education, technology, and consultation
              converge to shape a smarter, more sustainable future.
            </p>
            <ul className="mt-4 space-y-2 border-t border-white/12 pt-4 text-sm text-white/90">
              <li>Next-generation education beyond textbooks</li>
              <li>Technology-driven business transformation</li>
              <li>Growth consulting for institutions, corporates &amp; startups</li>
              <li>Futuristic research creating meaningful real-world impact</li>
            </ul>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="border-t border-white/12 py-12 sm:py-14">
        <div className="gx-container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-[26px] leading-tight font-bold text-white sm:text-[34px]">What We Do</h2>
            <p className="mt-2.5 text-[15.5px] text-[#C8D4E6]">
              More than a service provider — your long-term partners in progress.
            </p>
          </div>
          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHAT_WE_DO.map((item) => (
              <div key={item.title} className="gx-blue-card rounded-xl p-6">
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C8D4E6]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONSOLIDATED: Our Achievement & Media Innovator Awards 2026 */}
      <section id="our-achievement" className="scroll-mt-24 border-t border-white/12 py-12 sm:py-16">
        <div className="gx-container">
          <div className="max-w-3xl">
            <p className="font-heading text-sm font-bold tracking-[0.14em] text-[#C8D4E6] uppercase">
              Recognition &amp; Milestones
            </p>
            <h2 className="mt-2 text-[28px] leading-tight font-bold text-white sm:text-[36px] lg:text-[42px]">
              Our Achievement
            </h2>
            <p className="mt-2.5 text-[16px] leading-relaxed text-white/90">
              Celebrating the impact of Grexotix Edutech LLP across digital engineering, education, training, and
              innovation since 2024.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SITE.stats.map((stat) => (
              <div key={stat.label} className="gx-blue-card rounded-xl p-6">
                <p className="font-heading text-3xl font-bold text-[#C8D4E6] sm:text-4xl">{stat.value}</p>
                <p className="mt-1.5 font-heading text-[16px] font-bold text-white">{stat.label}</p>
                <p className="mt-1 text-sm text-[#C8D4E6]">{stat.detail}</p>
              </div>
            ))}
          </div>

          {/* Media Innovator Awards 2026 */}
            <div
              id="media-innovator-awards-2026"
              className="gx-blue-card mt-10 rounded-2xl border-white/20 p-7 sm:p-10"
            >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="flex flex-col items-center justify-center rounded-xl border border-white/15 bg-black/25 p-8 text-center">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-xl bg-white/10 text-[#C8D4E6]">
                    <Award className="h-9 w-9" aria-hidden="true" />
                  </span>
                  <p className="mt-4 font-heading text-xs font-bold tracking-[0.14em] text-[#C8D4E6] uppercase">
                    Corporate Vision News
                  </p>
                  <p className="mt-1.5 font-heading text-xl font-bold text-white">
                    Media Innovator Awards 2026
                  </p>
                  <p className="mt-1 text-xs text-[#C8D4E6]">Grexotix Edutech LLP</p>
                </div>
              </div>

              <div className="lg:col-span-8">
                <p className="font-heading text-xs font-bold tracking-[0.14em] text-[#C8D4E6] uppercase sm:text-sm">
                  Award Recognition
                </p>
                <h3 className="mt-2 text-[26px] leading-tight font-bold text-white sm:text-[34px]">
                  <a
                    href={AWARD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-wrap items-center gap-2.5 underline-offset-4 transition-colors hover:text-white hover:underline"
                  >
                    <span>Media Innovator Awards 2026</span>
                    <ExternalLink className="h-6 w-6 shrink-0 text-[#C8D4E6]" aria-hidden="true" />
                  </a>
                </h3>
                <p className="mt-4 text-[15.5px] leading-relaxed text-white/90 sm:text-[17px]">
                  <strong>Grexotix Edutech LLP</strong> is listed under the{' '}
                  <strong>Media Innovator Awards 2026</strong> winners directory published by{' '}
                  <strong>Corporate Vision News</strong>. View the official winner listing for complete published
                  details.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={AWARD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gx-btn-hover inline-flex items-center gap-2 rounded-lg border border-white/25 bg-[#0E2244] px-5 py-3 font-heading text-sm font-bold text-white hover:border-white/45 hover:bg-[#142D57]"
                  >
                    View Official Listing
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <Button to="/contact-us?type=General+Enquiry" variant="outlineLight">
                    Media &amp; Press Enquiry
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Grexotix */}
      <section className="border-t border-white/12 py-12 sm:py-14">
        <div className="gx-container">
          <div className="text-center">
            <h2 className="text-[26px] leading-tight font-bold text-white sm:text-[34px]">Why Choose Grexotix?</h2>
          </div>
          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE.map((w) => (
              <div key={w.title} className="gx-blue-card rounded-xl p-6">
                <h3 className="text-base font-bold text-[#C8D4E6]">{w.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#C8D4E6]">{w.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-9 text-center">
            <Button to="/contact-us" variant="purple">
              Speak With Our Team
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      <CtaBanner
        surface="transparent"
        title="Partner With Grexotix for Your Next Initiative"
        description="Whether it is a digital product, a campus training drive, or strategic consulting, we bring clarity and execution."
      />
    </div>
  );
}
