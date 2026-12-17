import { Info, Star } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import CtaBanner from '../components/CtaBanner';
import { GOOGLE_REVIEWS_SUMMARY, TESTIMONIALS } from '../data/site';

export default function ClientTestimonialsPage() {
  return (
    <div className="gx-blue-page text-white">
      <Seo
        title="Client Testimonials — Verified Reviews & Feedback"
        description="Read verified Google reviews from Grexotix learners, interns, and clients. Additional corporate client quotes are queued for management approval."
        path="/client-testimonials"
      />

      <PageHero
        title="Client Testimonials"
        breadcrumbs={[{ label: 'Client Testimonials' }]}
      />

      {/* Verified Google Reviews */}
      <section className="py-12 sm:py-16">
        <div className="gx-container">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-white/12 pb-6 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-[26px] leading-tight font-bold text-white sm:text-[34px]">
                Verified Reviews &amp; Feedback
              </h2>
              <p className="mt-2 text-[16px] text-[#C8D4E6] sm:text-[17.5px]">
                Genuine feedback published on the official Grexotix Google Business Profile.
              </p>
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

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.name}
                className="gx-blue-card gx-card-hover flex h-full flex-col rounded-xl p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-amber-400" aria-label={`${item.rating} stars`}>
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

          {/* Pending Corporate Client Quotes Note */}
          <div className="gx-blue-card mt-12 rounded-2xl p-6 sm:p-8">
            <div className="flex items-start gap-3.5">
              <Info className="mt-1 h-5 w-5 shrink-0 text-[#C8D4E6]" aria-hidden="true" />
              <div>
                <h3 className="text-[20px] font-bold text-white sm:text-[22px]">
                  Corporate Client Testimonials — Awaiting Management Approval
                </h3>
                <p className="mt-2 text-[16px] leading-relaxed text-[#C8D4E6] sm:text-[17px]">
                  Additional written quotes and authorized brand logos from corporate clients (including ERP,
                  hospitality, and institutional engagements) will be published here once approved by Grexotix
                  management.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Work With Grexotix"
        title="Ready to Start Your Project or Training Cohort?"
        description="Get in touch with our team for Web & App Development, Digital Marketing, or Campus to Corporate programs."
      />
    </div>
  );
}
