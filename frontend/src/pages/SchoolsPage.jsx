import { useState } from 'react';
import { ArrowRight, Target } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import CtaBanner from '../components/CtaBanner';
import { SCHOOL_GRADES } from '../data/educationAndLab';
import { assetUrl } from '../utils/assetUrl';

export default function SchoolsPage() {
  const [activeId, setActiveId] = useState(SCHOOL_GRADES[0].id);
  const current = SCHOOL_GRADES.find((g) => g.id === activeId) || SCHOOL_GRADES[0];

  return (
    <>
      <Seo
        title="Schools Program — Pre-KG to Grade 12 Holistic Curriculum"
        description="Empowering every child to think, create, innovate, and lead through Grexotix's Pre-KG to Grade 12 curriculum integrating academics, coding, AI, life skills, and wellness."
        path="/schools"
        image="/images/photos/schools-holistic.jpg"
      />
      <PageHero
        eyebrow="Grexotix School Education"
        title="Grexotix School"
        highlight="Revolution Curriculum"
        description="Empowering every child from Pre-KG to Grade 12 to think, create, innovate, and lead — blending academics, digital skills, life skills, health, emotional intelligence, and leadership."
        breadcrumbs={[
          { label: 'Education & Training', to: '/education' },
          { label: 'Schools' },
        ]}
        actions={
          <Button to="/campus-to-corporate?program=School+Curriculum+%2F+Student+Workshop#proposal-form" variant="primary" size="lg">
            Partner With Us
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        }
      />

      <section className="bg-transparent py-11 sm:py-14">
        <div className="gx-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <img
              src={assetUrl('/images/photos/schools-holistic.jpg')}
              alt="Teacher guiding Indian school students on a hands-on STEM and digital learning project"
              className="aspect-[16/10] w-full rounded-2xl border border-white/15 object-cover shadow-[var(--shadow-card)] gx-card-hover"
            />
          </div>
          <div className="lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.14em] text-[#C8D4E6] uppercase">Whole-Child Development</p>
            <h2 className="mt-2 text-[26px] leading-tight font-bold text-white sm:text-[34px]">
              Skills Beyond Textbooks, Starting at the Right Age
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-body-muted">
              Our grade-wise learning pathway balances strong foundational academics with age-appropriate coding, AI
              literacy, design thinking, public speaking, emotional awareness, yoga/fitness, and civic integrity.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 text-sm font-semibold text-white">
              {[
                'STEM & Coding Labs',
                'AI & Robotics Basics',
                'Communication & EI',
                'Leadership & Ethics',
              ].map((tag) => (
                <div key={tag} className="rounded-lg border border-[#1F3B68] bg-[#0B1A36] px-4 py-2.5 text-center">
                  <span>{tag}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/15 gx-section-alt py-12 sm:py-14">
        <div className="gx-container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-[26px] leading-tight font-bold text-white sm:text-[34px]">Grade-Wise Learning Journey</h2>
            <p className="mt-2 text-sm text-body-muted">Select a grade band to explore focus areas, key modules, and student outcomes.</p>
          </div>

          <div
            role="tablist"
            aria-label="School grade bands"
            className="mt-8 flex flex-wrap justify-center gap-2.5"
          >
            {SCHOOL_GRADES.map((g) => {
              const selected = g.id === current.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(g.id)}
                  className={`cursor-pointer rounded-lg border px-4 py-2.5 text-sm font-bold transition-all ${
                    selected
                      ? 'border-white/20 bg-[#0E2244] border border-white/25 text-white shadow-sm'
                      : 'border-white/15 bg-[#0E2244] text-white hover:border-white/40'
                  }`}
                >
                  {g.label}
                </button>
              );
            })}
          </div>

          <div role="tabpanel" className="mx-auto mt-8 max-w-4xl rounded-2xl border border-white/15 bg-[#0E2244] p-7 shadow-[var(--shadow-card)] gx-card-hover sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white border border-white/15">{current.label}</span>
              <span className="text-xs font-semibold tracking-wider text-[#C8D4E6] uppercase">{current.stage}</span>
            </div>
            <h3 className="mt-3 text-2xl font-bold text-white">{current.stage}</h3>
            <p className="mt-2 text-[15px] text-body-muted">
              <strong className="text-white">Focus:</strong> {current.focus}
            </p>

            <h4 className="mt-6 text-xs font-bold tracking-wider text-[#C8D4E6] uppercase">What Students Learn</h4>
            <ul className="mt-3 grid list-disc grid-cols-1 gap-2.5 pl-5 marker:text-[#F2C230] sm:grid-cols-2">
              {current.learnings.map((l) => (
                <li key={l} className="rounded-lg border border-[#1F3B68] bg-[#0B1A36] px-3.5 py-2.5 text-sm text-white">
                  {l}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-white/20 bg-white/10 p-4 text-sm text-white">
              <Target className="mt-0.5 h-5 w-5 shrink-0 text-[#C8D4E6]" aria-hidden="true" />
              <div>
                <span className="font-bold">Outcome: </span>
                {current.outcome}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Transform Learning Outcomes at Your School"
        description="Speak with our academic innovation team to pilot Grexotix workshops, coding labs, or faculty development programs."
        primaryLabel="Request a School Proposal"
        primaryTo="/campus-to-corporate?program=School+Curriculum+%2F+Student+Workshop#proposal-form"
      />
    </>
  );
}
