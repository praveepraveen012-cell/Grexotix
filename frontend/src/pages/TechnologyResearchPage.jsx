import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import CtaBanner from '../components/CtaBanner';
import { TECH_RESEARCH_TRACKS } from '../data/educationAndLab';
import { assetUrl } from '../utils/assetUrl';

export default function TechnologyResearchPage() {
  return (
    <div className="gx-blue-page text-white">
      <Seo
        title="Technology Research — AI, SaaS, Automation & Emerging Tech"
        description="Hands-on technology research domains inside Grexotix Innovation Lab covering AI, SaaS, RPA automation, IoT, robotics, data science, cybersecurity, cloud, and green technology."
        path="/technology-research"
      />
      <PageHero
        eyebrow="Innovation Lab · Technology R&D"
        title="Where Technology Meets Innovation:"
        highlight="AI, SaaS & Automation"
        description="Practical research domains empowering students, educators, and innovators to experiment, prototype, and solve real-world problems."
        breadcrumbs={[
          { label: 'Innovation Lab', to: '/innovation-lab' },
          { label: 'Technology Research' },
        ]}
      />

      {/* Balanced Technology Research Photograph & Overview */}
      <section className="py-12 sm:py-14">
        <div className="gx-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="gx-img-zoom-wrap rounded-2xl border border-white/15 bg-[#0E2244]">
              <img
                src={assetUrl('/images/photos/innovation-lab.jpg')}
                alt="Technology researchers and developers building software, electronics, and prototyping projects inside the Grexotix Innovation Lab"
                className="aspect-[16/9] w-full object-cover"
                width="1280"
                height="720"
                loading="eager"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="font-heading text-sm font-bold tracking-[0.14em] text-[#C8D4E6] uppercase">
              Innovation Lab · Technology R&amp;D
            </p>
            <h2 className="mt-2.5 text-[26px] leading-tight font-bold text-white sm:text-[32px]">
              Applied Software Engineering &amp; Emerging Tech Prototyping
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-[#C8D4E6] sm:text-[17.5px]">
              Inside the Grexotix Technology Research lab, engineers, mentors, and learners collaborate on practical
              proof-of-concepts across artificial intelligence, SaaS architectures, workflow automation, connected
              hardware, data engineering, and resilient digital infrastructure.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {['AI & Automation', 'SaaS & Cloud', 'IoT & Robotics', 'Data & Cybersecurity'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-white/15 bg-[#0E2244] px-3.5 py-1.5 font-heading text-[13px] font-semibold text-white"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="gx-section-alt py-12 sm:py-14">
        <div className="gx-container grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TECH_RESEARCH_TRACKS.map((track, idx) => (
            <article
              key={track.title}
              className="flex flex-col rounded-xl border border-white/15 bg-[#0E2244] p-6 shadow-[var(--shadow-card)] gx-card-hover transition-all hover:-translate-y-0.5 hover:border-white/40 hover:shadow-[var(--shadow-card-hover)]"
            >
              <span className="font-heading text-xs font-bold tracking-widest text-[#C8D4E6]">
                DOMAIN {String(idx + 1).padStart(2, '0')}
              </span>
              <h2 className="mt-2 text-lg font-bold text-white">{track.title}</h2>
              <p className="mt-1 text-xs font-semibold text-[#C8D4E6]">{track.tagline}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-body-muted">{track.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Build Applied Prototypes With Our Lab"
        description="Partner on research sprints, capstone mentoring, automation experiments, or custom SaaS R&D."
      />
    </div>
  );
}
