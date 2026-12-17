import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import DynamicIcon from '../components/DynamicIcon';
import CtaBanner from '../components/CtaBanner';
import { CONSULTING_METHODOLOGY, CONSULTING_PRACTICES } from '../data/educationAndLab';

export default function ConsultingPage() {
  return (
    <>
      <Seo
        title="Consulting — Business, Educational, Corporate & Technology"
        description="Strategic consulting from Grexotix Edutech LLP for startups, SMEs, colleges, schools, NGOs, and enterprise teams."
        path="/consulting"
      />
      <PageHero
        eyebrow="Strategic Consulting"
        title="From Classrooms to Boardrooms —"
        highlight="Strategies That Deliver"
        description="Actionable business, educational, corporate, and technology consulting powered by measurable data, modern frameworks, and hands-on execution."
        breadcrumbs={[
          { label: 'Services', to: '/services' },
          { label: 'Consulting' },
        ]}
        actions={
          <Button to="/contact-us?type=Consulting" variant="primary" size="lg">
            Schedule a Consultation
          </Button>
        }
      />

      <section className="bg-transparent py-12 sm:py-14">
        <div className="gx-container grid grid-cols-1 gap-6 lg:grid-cols-2">
          {CONSULTING_PRACTICES.map((cp) => (
            <div key={cp.title} className="flex flex-col rounded-2xl border border-white/15 bg-white/[0.045] p-7 shadow-[var(--shadow-card)] gx-card-hover">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-primary text-white">
                  <DynamicIcon name={cp.icon} className="h-6 w-6" />
                </span>
                <div>
                  <h2 className="text-xl font-bold text-white">{cp.title}</h2>
                  <p className="text-xs font-semibold tracking-wider text-[#C8D4E6] uppercase">{cp.subtitle}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-body">{cp.description}</p>
              <ul className="mt-5 list-disc space-y-2 pl-5 text-sm text-white marker:text-[#F2C230]">
                {cp.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-5 border-t border-white/15 pt-4 text-sm font-medium text-white">{cp.closing}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/15 gx-section-alt py-16">
        <div className="gx-container">
          <h2 className="text-center text-[26px] leading-tight font-bold text-white sm:text-[34px]">Our 4-Step Consulting Methodology</h2>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CONSULTING_METHODOLOGY.map((m) => (
              <div key={m.step} className="rounded-xl border border-white/15 bg-[#0E2244] p-6 shadow-[var(--shadow-card)] gx-card-hover">
                <span className="font-heading text-2xl font-bold text-[#C8D4E6]">{m.step}</span>
                <h3 className="mt-2 text-lg font-bold text-white">{m.title}</h3>
                <p className="mt-2 text-sm text-body-muted">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Ready to Build a Clear Growth Roadmap?"
        description="We work with you — not just for you — across business, education, corporate, and technology initiatives."
      />
    </>
  );
}
