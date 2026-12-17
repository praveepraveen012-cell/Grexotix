import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, Target, Users } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import TrainingEnquiryForm from '../components/TrainingEnquiryForm';
import CtaBanner from '../components/CtaBanner';
import NotFoundPage from './NotFoundPage';
import {
  C2C_PROGRAMS,
  getC2CCategoryById,
  getC2CProgramBySlug,
} from '../data/campusToCorporate';

export default function C2CProgramDetailPage() {
  const { slug } = useParams();
  const program = getC2CProgramBySlug(slug);

  if (!program) return <NotFoundPage />;

  const category = getC2CCategoryById(program.categoryId);
  const related = C2C_PROGRAMS.filter((p) => p.categoryId === program.categoryId && p.slug !== program.slug).slice(0, 3);

  return (
    <>
      <Seo
        title={`${program.name} — Campus to Corporate`}
        description={program.objective}
        path={`/campus-to-corporate/${program.slug}`}
        image="/images/photos/c2c-hero-mentor.jpg"
      />

      <PageHero
        eyebrow={category?.title || 'Campus to Corporate'}
        title={program.name}
        description={program.objective}
        breadcrumbs={[
          { label: 'Education & Training', to: '/education' },
          { label: 'Campus to Corporate', to: '/campus-to-corporate' },
          { label: program.name },
        ]}
        actions={
          <>
            <Button href="#enquire" variant="primary" size="lg">
              Enquire About This Program
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button to="/campus-to-corporate#programs" variant="outlineLight" size="lg">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All 15 Programs
            </Button>
          </>
        }
      />

      <section className="bg-transparent py-11 sm:py-14">
        <div className="gx-container grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Main Content */}
          <div className="space-y-10 lg:col-span-7">
            <div>
              <h2 className="text-xl font-bold text-white sm:text-2xl">Program Objective</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-body">{program.objective}</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white sm:text-2xl">Key Modules</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {program.keyModules.map((mod, idx) => (
                  <div key={mod.title} className="rounded-xl border border-white/15 bg-white/[0.045] p-5">
                    <span className="font-heading text-xs font-bold text-[#C8D4E6]">
                      MODULE {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-1.5 text-base font-bold text-white">{mod.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-body-muted">{mod.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white sm:text-2xl">What You Will Learn</h2>
              <ul className="mt-4 grid list-disc grid-cols-1 gap-x-6 gap-y-2.5 pl-5 marker:text-[#F2C230] sm:grid-cols-2">
                {program.whatYouLearn.map((item) => (
                  <li key={item} className="text-sm text-body">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/20 bg-white/10 p-6">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-white uppercase">
                <Target className="h-4 w-4 text-[#C8D4E6]" aria-hidden="true" />
                Expected Learning Outcomes
              </div>
              <p className="mt-2.5 text-[15px] font-medium leading-relaxed text-white">{program.outcome}</p>
            </div>
          </div>

          {/* Sidebar Info */}
          <aside className="space-y-5 lg:col-span-5">
            <div className="rounded-xl border border-white/15 bg-white/[0.045] p-6">
              <h3 className="text-sm font-bold tracking-wider text-white uppercase">Program Snapshot</h3>
              <dl className="mt-4 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#C8D4E6]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-white">Target Audience</dt>
                    <dd className="mt-0.5 text-body-muted">{program.targetAudience}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C8D4E6]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-white">Format &amp; Duration</dt>
                    <dd className="mt-0.5 text-body-muted">{program.format}</dd>
                  </div>
                </div>
              </dl>

              <div className="mt-5 border-t border-white/15 pt-4">
                <p className="text-xs font-bold tracking-wider text-white uppercase">Program Highlights</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {program.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-full border border-white/15 bg-[#0E2244] px-3 py-1 text-xs font-medium text-white"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {related.length > 0 && (
              <div className="rounded-xl border border-white/15 bg-[#0E2244] p-6">
                <h3 className="text-sm font-bold tracking-wider text-white uppercase">Related Programs</h3>
                <ul className="mt-4 space-y-3">
                  {related.map((rel) => (
                    <li key={rel.slug}>
                      <Link
                        to={`/campus-to-corporate/${rel.slug}`}
                        className="group block rounded-lg border border-white/15 p-3.5 transition-colors hover:border-white/40 hover:bg-white/[0.1]"
                      >
                        <p className="text-sm font-bold text-white group-hover:text-white">{rel.name}</p>
                        <p className="mt-1 text-xs text-body-muted">{rel.shortDesc}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>

      <section id="enquire" className="scroll-mt-20 border-t border-white/15 bg-white/[0.045] py-11 sm:py-14">
        <div className="gx-container max-w-3xl">
          <TrainingEnquiryForm
            defaultProgram={program.name}
            sourcePage={`/campus-to-corporate/${program.slug}`}
            heading={`Enquire About ${program.name}`}
            subheading="Request syllabus customization, dates, and institutional or corporate pricing."
          />
        </div>
      </section>

      <CtaBanner
        title="Looking to Bundle Multiple Training Programs?"
        description="Our team builds semester-long campus tracks and custom corporate academies tailored to your learners."
        primaryLabel="Explore All 15 Programs"
        primaryTo="/campus-to-corporate"
        secondaryLabel="Contact Our Team"
        secondaryTo="/contact-us"
      />
    </>
  );
}
