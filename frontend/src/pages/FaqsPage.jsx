import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import CtaBanner from '../components/CtaBanner';
import { FAQ_CATEGORIES } from '../data/faqs';

export default function FaqsPage() {
  const [openKey, setOpenKey] = useState('0-0');

  return (
    <>
      <Seo
        title="Frequently Asked Questions"
        description="Answers to common questions about Grexotix web development, digital marketing, mobile apps, Campus to Corporate training, Skill Hub courses, and global services."
        path="/faqs"
      />
      <PageHero
        eyebrow="Support & FAQs"
        title="Frequently Asked"
        highlight="Questions"
        description="Clear answers on our technology services, training delivery formats, global availability, and getting started."
        breadcrumbs={[{ label: 'FAQs' }]}
      />

      <section className="gx-section-alt py-12 sm:py-14">
        <div className="gx-container max-w-4xl space-y-10">
          {FAQ_CATEGORIES.map((cat, ci) => (
            <div key={cat.title}>
              <h2 className="text-xl font-bold text-white sm:text-2xl">{cat.title}</h2>
              <div className="mt-4 divide-y divide-border-subtle overflow-hidden rounded-2xl border border-white/15 bg-[#0E2244] shadow-[var(--shadow-card)] gx-card-hover">
                {cat.items.map((item, ii) => {
                  const key = `${ci}-${ii}`;
                  const open = openKey === key;
                  return (
                    <div key={item.q}>
                      <button
                        type="button"
                        aria-expanded={open}
                        onClick={() => setOpenKey(open ? '' : key)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/[0.1] sm:px-6"
                      >
                        <span className="text-[15px] font-bold text-white">{item.q}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#C8D4E6] transition-transform ${open ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                      {open && (
                        <div className="border-t border-white/10 bg-white/[0.045] px-5 py-4 text-sm leading-relaxed text-body sm:px-6">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Still Have Questions?"
        description="Our team is happy to walk you through services, pricing models, or custom institutional training."
        primaryLabel="Contact Us"
        primaryTo="/contact-us"
      />
    </>
  );
}
