import { ArrowRight, Info, Layers } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import CtaBanner from '../components/CtaBanner';
import { SITE } from '../data/site';

export default function VsrPage() {
  return (
    <div className="gx-blue-page text-white">
      <Seo
        title="VSR — Grexotix Edutech LLP"
        description="Dedicated VSR section for Grexotix Edutech LLP. Official details and program documentation will be published here once approved by management."
        path="/vsr"
      />

      <PageHero
        title="VSR"
        breadcrumbs={[{ label: 'VSR' }]}
      />

      <section className="py-14 sm:py-20">
        <div className="gx-container max-w-4xl">
          <div className="gx-blue-card rounded-2xl p-8 sm:p-10">
            <div className="flex items-center gap-4">
              <span className="inline-flex h-13 w-13 items-center justify-center rounded-xl bg-white/10 text-[#C8D4E6]">
                <Layers className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <p className="font-heading text-xs font-bold tracking-[0.14em] text-[#C8D4E6] uppercase">Dedicated Section</p>
                <h2 className="text-[26px] font-bold text-white sm:text-[32px]">VSR</h2>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3.5 rounded-xl border border-white/15 bg-black/25 p-5 text-[16px] leading-relaxed text-white/90 sm:text-[17.5px]">
              <Info className="mt-1 h-5 w-5 shrink-0 text-[#C8D4E6]" aria-hidden="true" />
              <p>
                Official VSR content, scope, and verified documentation are awaiting approval and submission by
                Grexotix management. No unverified descriptions or assumptions are published on this page.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3.5">
              <Button to="/contact-us?type=General+Enquiry" variant="primary" size="lg">
                Enquire About VSR
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/" variant="outlineLight" size="lg">
                Back to Home
              </Button>
            </div>

            <p className="mt-5 text-[15px] text-[#C8D4E6]">
              For direct assistance, contact{' '}
              <a href={`mailto:${SITE.emailPrimary}`} className="font-semibold text-[#C8D4E6] hover:underline">
                {SITE.emailPrimary}
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Grexotix Edutech LLP"
        title="Explore Our Technology, Training & Consulting Services"
        description="Connect with our team for digital delivery, institutional programs, or collaborative initiatives."
      />
    </div>
  );
}
