import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import DynamicIcon from '../components/DynamicIcon';
import EnquiryForm from '../components/EnquiryForm';
import CtaBanner from '../components/CtaBanner';
import NotFoundPage from './NotFoundPage';
import { getServiceBySlug, SERVICES_LIST } from '../data/services';
import { assetUrl } from '../utils/assetUrl';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  if (!service) return <NotFoundPage />;

  const isItOverview = service.slug === 'it-services';
  const subServices = SERVICES_LIST.filter((s) => s.slug !== 'it-services');
  const related = SERVICES_LIST.filter((s) => s.slug !== service.slug).slice(0, 6);

  const serviceOptionMap = {
    'UX Design': 'UI / UX Design',
    'IT Services': 'IT Services & CCTV / Security',
  };
  const defaultServiceOption = serviceOptionMap[service.title] || service.title;

  return (
    <div className="gx-blue-page text-white">
      <Seo
        title={`${service.title} — Technology Services`}
        description={service.overview}
        path={`/services/${service.slug}`}
        image={service.image}
      />
      <PageHero
        title={service.title}
        breadcrumbs={[{ label: service.title }]}
        actions={
          <>
            <Button href="#service-enquiry" variant="primary" size="md">
              Enquire Now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button to="/services" variant="outlineLight" size="md">
              All Services
            </Button>
          </>
        }
      />

      {/* What We Deliver & Core Capabilities */}
      <section className="py-12 sm:py-14">
        <div className="gx-container">
          <div className="max-w-4xl">
            <p className="font-heading text-sm font-bold tracking-[0.14em] text-[#F2C230] uppercase">
              {service.category}
            </p>
            <p className="mt-3 text-[17px] leading-relaxed text-white/95 sm:text-[18.5px]">
              {service.overview}
            </p>
          </div>

          <h2 className="mt-9 text-[24px] font-bold text-white sm:text-[30px]">What We Deliver</h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.highlights.map((h) => (
              <div
                key={h.title}
                className="gx-blue-card gx-card-hover rounded-xl border-l-4 border-l-[#F2C230] p-5 sm:p-6"
              >
                <h3 className="text-[18.5px] font-bold text-white sm:text-[20px]">{h.title}</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-[#C8D4E6] sm:text-[16px]">{h.desc}</p>
              </div>
            ))}
          </div>

          <div className="gx-blue-card mt-8 rounded-2xl p-6 sm:p-7">
            <h3 className="text-[19px] font-bold text-white sm:text-[21px]">Core Technologies &amp; Capabilities</h3>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {service.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#2D5087] bg-[#0B1A36] px-3.5 py-1.5 font-heading text-[13.5px] font-semibold text-[#C8D4E6]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Balanced 50 / 50 Service Enquiry Form (Left) & Dedicated Service Photograph (Right) */}
      <section
        id="service-enquiry"
        aria-label={`${service.title} enquiry`}
        className="gx-section-alt scroll-mt-24 py-12 sm:py-16"
      >
        <div className="gx-container grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12 lg:gap-8">
          <div className="order-1 flex flex-col justify-center lg:col-span-6">
            <EnquiryForm
              compact
              defaultEnquiryType="Technology Services"
              defaultService={defaultServiceOption}
              sourcePage={`/services/${service.slug}`}
              title={`Enquire About ${service.title}`}
              subtitle="Share your goals and timeline to receive a tailored proposal from our team."
            />
          </div>

          <figure className="order-2 flex flex-col overflow-hidden rounded-2xl border border-[#1F3B68] bg-[#061124] shadow-[var(--shadow-card)] lg:col-span-6">
            <div className="gx-img-zoom-wrap flex-1">
              <img
                src={assetUrl(service.image)}
                alt={service.imageAlt}
                className="aspect-[16/10] h-full w-full object-cover object-center lg:min-h-[420px]"
                width="1280"
                height="720"
                loading="lazy"
              />
            </div>
            <figcaption className="border-t border-[#1F3B68] bg-[#0E2244] px-5 py-4">
              <p className="font-heading text-xs font-bold tracking-[0.12em] text-[#F2C230] uppercase">
                {service.category} · {service.title}
              </p>
              <p className="mt-1 text-[14.5px] leading-snug text-[#C8D4E6]">
                {service.shortDesc}
              </p>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Complete IT Services Directory shown on /services/it-services */}
      {isItOverview && (
        <section className="py-14 sm:py-16">
          <div className="gx-container">
            <div className="max-w-2xl">
              <p className="font-heading text-sm font-bold tracking-[0.14em] text-[#F2C230] uppercase">
                Technology &amp; Digital Capabilities
              </p>
              <h2 className="mt-2 text-[26px] font-bold text-white sm:text-[34px]">
                Our Technology &amp; Digital Services
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {subServices.map((svc) => (
                <Link
                  key={svc.slug}
                  to={`/services/${svc.slug}`}
                  className="gx-blue-card gx-card-hover group flex flex-col justify-between rounded-xl p-6"
                >
                  <div>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#142D57] text-[#F2C230] transition-colors group-hover:bg-[#D9383A] group-hover:text-white">
                      <DynamicIcon name={svc.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-[19px] font-bold text-white sm:text-[20px]">
                      {svc.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#C8D4E6]">{svc.shortDesc}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 font-heading text-[13.5px] font-bold text-[#F2C230] uppercase">
                    Explore
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="other-services-heading" className="border-t border-[#1F3B68] py-14 sm:py-16">
        <div className="gx-container">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-heading text-sm font-bold tracking-[0.14em] text-[#F2C230] uppercase">
                Explore More
              </p>
              <h2 id="other-services-heading" className="mt-1.5 text-[24px] font-bold text-white sm:text-[30px]">
                Other Services
              </h2>
            </div>
            <Button to="/services" variant="outlineLight" size="sm">
              All Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <ul className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  to={`/services/${r.slug}`}
                  className="gx-blue-card gx-card-hover group flex h-full flex-col justify-between rounded-xl p-6"
                >
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#2D5087] bg-[#142D57] text-[#F2C230] transition-colors group-hover:border-[#D9383A] group-hover:bg-[#D9383A] group-hover:text-white">
                      <DynamicIcon name={r.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-[18px] font-bold text-white sm:text-[19px]">{r.title}</h3>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#C8D4E6]">{r.shortDesc}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 font-heading text-[13px] font-bold text-[#F2C230] uppercase transition-colors group-hover:text-white">
                    View Service
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner
        title="Let's Talk About What We Can Build Together"
        description="End-to-end engineering, transparent timelines, and ongoing support across India and global time zones."
      />
    </div>
  );
}
