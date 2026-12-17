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
    <div className="gx-purple-page text-white">
      <Seo
        title={`${service.title} — Technology Services`}
        description={service.overview}
        path={`/services/${service.slug}`}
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

      <section className="py-12 sm:py-16">
        <div className="gx-container grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-8 text-[17px] leading-relaxed text-white/90 sm:text-[18.5px]">
              {service.overview}
            </p>
            <h2 className="text-[24px] font-extrabold text-white sm:text-[30px]">What We Deliver</h2>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {service.highlights.map((h) => (
                <div
                  key={h.title}
                  className="gx-purple-card gx-card-hover rounded-xl border-l-4 border-l-white/40 p-5 sm:p-6"
                >
                  <h3 className="text-[19px] font-bold text-white sm:text-[21px]">{h.title}</h3>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-[#D0CCD8] sm:text-[16.5px]">{h.desc}</p>
                </div>
              ))}
            </div>

            <div className="gx-purple-card mt-9 rounded-2xl p-6 sm:p-8">
              <h3 className="text-[20px] font-bold text-white sm:text-[22px]">Core Technologies &amp; Capabilities</h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/20 bg-white/10 px-3.5 py-1.5 font-heading text-[13.5px] font-semibold text-[#D0CCD8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <aside id="service-enquiry" className="scroll-mt-24 lg:col-span-5">
            <EnquiryForm
              defaultEnquiryType="Technology Services"
              defaultService={defaultServiceOption}
              sourcePage={`/services/${service.slug}`}
              title={`Enquire About ${service.title}`}
              subtitle="Tell us about your project goals, timeline, and scope to receive a tailored proposal."
            />
          </aside>
        </div>
      </section>

      {/* Complete IT Services Directory shown on /services/it-services */}
      {isItOverview && (
        <section className="gx-section-alt py-14 sm:py-16">
          <div className="gx-container">
            <div className="max-w-2xl">
              <p className="font-heading text-sm font-bold tracking-[0.14em] text-[#D0CCD8] uppercase">
                Technology &amp; Digital Capabilities
              </p>
              <h2 className="mt-2 text-[26px] font-extrabold text-white sm:text-[34px]">
                Our Technology &amp; Digital Services
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {subServices.map((svc) => (
                <Link
                  key={svc.slug}
                  to={`/services/${svc.slug}`}
                  className="gx-purple-card gx-card-hover group flex flex-col justify-between rounded-xl p-6"
                >
                  <div>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-[#D0CCD8] group-hover:bg-[#2C0657] group-hover:text-white">
                      <DynamicIcon name={svc.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-[19px] font-bold text-white group-hover:text-white sm:text-[20px]">
                      {svc.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#D0CCD8]">{svc.shortDesc}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 font-heading text-[13.5px] font-bold text-[#D0CCD8] uppercase">
                    Explore
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="other-services-heading" className="border-t border-white/15 py-14 sm:py-16">
        <div className="gx-container">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-heading text-sm font-bold tracking-[0.14em] text-[#D0CCD8] uppercase">
                Explore More
              </p>
              <h2 id="other-services-heading" className="mt-1.5 text-[24px] font-extrabold text-white sm:text-[30px]">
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
                  className="gx-purple-card gx-card-hover group flex h-full flex-col justify-between rounded-xl p-6"
                >
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-[#D0CCD8] transition-colors group-hover:bg-[#2C0657] group-hover:text-white">
                      <DynamicIcon name={r.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-[18px] font-bold text-white sm:text-[19px]">{r.title}</h3>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#D0CCD8]">{r.shortDesc}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 font-heading text-[13px] font-bold text-[#D0CCD8] uppercase transition-colors group-hover:text-white">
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
