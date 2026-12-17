import { Link } from 'react-router-dom';
import { ArrowRight, BookOpenCheck, Cpu } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import CtaBanner from '../components/CtaBanner';
import { assetUrl } from '../utils/assetUrl';

const LAB_WINGS = [
  {
    title: 'Innovation Lab for Education Research',
    desc: 'Evidence-based tracks modernizing curriculum design, experiential pedagogy, competency assessment, faculty empowerment, and global educational benchmarks.',
    icon: BookOpenCheck,
    to: '/education-research',
  },
  {
    title: 'Innovation Lab for Technology Research',
    desc: 'Applied research domains spanning AI, SaaS, RPA automation, IoT, robotics, data science, cybersecurity, cloud systems, and sustainable green technology.',
    icon: Cpu,
    to: '/technology-research',
  },
];

export default function InnovationLabPage() {
  return (
    <div className="gx-blue-page text-white">
      <Seo
        title="Innovation Lab — Education & Technology Research"
        description="Grexotix Innovation Lab pioneers modern education research alongside hands-on technology R&D in AI, SaaS, automation, IoT, robotics, and EdTech."
        path="/innovation-lab"
        image="/images/photos/innovation-lab.jpg"
      />
      <PageHero
        title="Innovation Lab"
        breadcrumbs={[{ label: 'Innovation Lab' }]}
      />

      <section className="py-12 sm:py-16">
        <div className="gx-container">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {LAB_WINGS.map((wing) => {
              const Icon = wing.icon;
              return (
                <div
                  key={wing.title}
                  className="gx-blue-card gx-card-hover flex flex-col justify-between rounded-2xl p-8 sm:p-10"
                >
                  <div>
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-[#C8D4E6]">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <h2 className="mt-6 text-[24px] leading-snug font-bold text-white sm:text-[28px]">
                      {wing.title}
                    </h2>
                    <p className="mt-3 text-[16px] leading-relaxed text-[#C8D4E6] sm:text-[17.5px]">
                      {wing.desc}
                    </p>
                  </div>

                  <div className="mt-8">
                    <Link
                      to={wing.to}
                      className="gx-btn-hover inline-flex items-center gap-2 rounded-lg border border-white/25 bg-[#0E2244] px-5 py-3 font-heading text-[15px] font-bold text-white hover:border-white/45 hover:bg-[#142D57]"
                    >
                      Explore More
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="gx-img-zoom-wrap mt-10 rounded-2xl border border-white/14">
            <img
              src={assetUrl('/images/photos/innovation-lab.jpg')}
              alt="Students and researchers prototyping in the Grexotix Innovation Lab"
              className="aspect-[21/9] w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <CtaBanner
        title="Collaborate With the Grexotix Innovation Lab"
        description="Partner on institutional research pilots, student prototyping labs, or applied AI and automation projects."
      />
    </div>
  );
}
