import { ArrowLeft, Cpu, Layers, Mail, ShieldCheck } from 'lucide-react';
import Seo from '../components/Seo';
import Button from '../components/ui/Button';
import { SITE } from '../data/site';

export default function OurProductsPage() {
  return (
    <>
      <Seo
        title="Our Products — Coming Soon"
        description="Innovative digital products and solutions currently under development by Grexotix Edutech LLP."
        path="/our-products"
      />

      <section className="gx-blue-gradient relative overflow-hidden py-16 text-white sm:py-20 lg:py-24">
        <div className="gx-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <p className="font-heading text-xs font-bold tracking-[0.14em] text-[#C8D4E6] uppercase sm:text-sm">
                Grexotix Edutech LLP
              </p>

              <h1 className="mt-3 text-[36px] leading-[1.08] font-bold tracking-tight text-white sm:text-[46px] lg:text-[56px]">
                OUR <span className="text-[#C8D4E6]">PRODUCTS</span>
              </h1>

              <p className="mt-3.5 font-heading text-lg font-semibold text-[#C8D4E6] sm:text-2xl">
                Innovative Digital Products &amp; Solutions by Grexotix.
              </p>

              <div className="gx-blue-card mt-7 rounded-2xl p-6 sm:p-8">
                <span className="inline-flex items-center rounded-md bg-[#D9383A] px-3.5 py-1.5 font-heading text-xs font-bold tracking-[0.12em] text-white uppercase sm:text-sm">
                  Coming Soon
                </span>

                <p className="mt-5 text-[16px] leading-relaxed text-white sm:text-[18px]">
                  We are working on innovative digital products designed to simplify business operations, improve
                  productivity and create better digital experiences.
                </p>
                <p className="mt-4 text-[16px] font-medium leading-relaxed text-[#C8D4E6] sm:text-[18px]">
                  Stay connected with Grexotix. Exciting solutions are coming soon!
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Button to="/" variant="outlineLight" size="lg">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back to Home
                </Button>
                <Button to="/contact-us?type=General+Enquiry" variant="primary" size="lg">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Enquire / Contact Us
                </Button>
              </div>

              <p className="mt-6 text-sm text-[#C8D4E6]">
                Interested in early updates or custom product partnerships? Email{' '}
                <a
                  href={`mailto:${SITE.emailPrimary}`}
                  className="font-semibold text-white hover:underline"
                >
                  {SITE.emailPrimary}
                </a>
                .
              </p>
            </div>

            {/* Right Clean Editorial Product Development Card */}
            <div className="lg:col-span-5">
              <div className="gx-blue-card rounded-2xl p-7 text-white sm:p-9">
                <div className="flex items-center gap-4 border-b border-white/15 pb-5">
                  <img
                    src={SITE.logoMark}
                    alt="Grexotix mark"
                    className="h-14 w-14 rounded-lg border border-white/15 bg-white object-contain p-1"
                    width="56"
                    height="56"
                  />
                  <div>
                    <p className="font-heading text-xs font-bold tracking-[0.12em] text-[#C8D4E6] uppercase">
                      Status
                    </p>
                    <h2 className="text-xl font-bold text-white">In Development</h2>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white">
                      <Layers className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-heading text-[15px] font-bold text-white">Business Operations</h3>
                      <p className="mt-0.5 text-sm text-[#C8D4E6]">
                        Tools engineered to streamline workflows and daily coordination.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white">
                      <Cpu className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-heading text-[15px] font-bold text-white">Productivity &amp; Automation</h3>
                      <p className="mt-0.5 text-sm text-[#C8D4E6]">
                        Practical software built to reduce repetitive manual effort.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white">
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-heading text-[15px] font-bold text-white">Reliable Digital Experiences</h3>
                      <p className="mt-0.5 text-sm text-[#C8D4E6]">
                        Clean, responsive, security-focused architecture from day one.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
