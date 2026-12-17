import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import Button from '../ui/Button';
import {
  AiAgentsMonitor,
  EducationTrainingMonitor,
  GraphicDesignMonitor,
  MetaAdsMonitor,
  ProductMonitor,
  SeoMonitor,
  WebDevMonitor,
} from './StudioScenes';

const SCENES = [
  {
    id: 'web-dev',
    shortLabel: 'Web Dev',
    caption: 'Custom websites, React engineering, and responsive mobile previews.',
    Component: WebDevMonitor,
  },
  {
    id: 'design',
    shortLabel: 'Design',
    caption: 'Brand identity systems, typography grids, product ads, and social creatives.',
    Component: GraphicDesignMonitor,
  },
  {
    id: 'meta-ads',
    shortLabel: 'Meta Ads',
    caption: 'Structured Facebook & Instagram campaigns, targeting workflows, and creative testing.',
    Component: MetaAdsMonitor,
  },
  {
    id: 'seo',
    shortLabel: 'SEO',
    caption: 'Technical site audits, keyword intent mapping, Core Web Vitals, and organic visibility.',
    Component: SeoMonitor,
  },
  {
    id: 'ai-agents',
    shortLabel: 'AI Agents',
    caption: 'Practical business workflows connecting triggers, AI assistants, databases, and responses.',
    Component: AiAgentsMonitor,
  },
  {
    id: 'product',
    shortLabel: 'Products',
    caption: 'Complete SaaS web applications, REST APIs, MySQL databases, and companion mobile apps.',
    Component: ProductMonitor,
  },
  {
    id: 'education',
    shortLabel: 'Education',
    caption: 'Structured school skill development, Campus to Corporate programs, and faculty empowerment.',
    Component: EducationTrainingMonitor,
  },
];

const HERO_STATS = [
  { value: '10', label: 'Serving in 10 Countries' },
  { value: '180+', label: 'Clients' },
  { value: '500+', label: 'Students' },
  { value: '16+ Years', label: 'Team Expertise' },
];

const SCENE_DURATION_MS = 5200;

export default function DigitalStudioHero() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  const count = SCENES.length;
  const current = SCENES[active];

  const goTo = useCallback((idx) => setActive((idx + count) % count), [count]);
  const next = useCallback(() => goTo(active + 1), [active, goTo]);
  const prev = useCallback(() => goTo(active - 1), [active, goTo]);

  useEffect(() => {
    if (hovered) return undefined;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const timer = window.setInterval(() => {
      setActive((c) => (c + 1) % count);
    }, SCENE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [hovered, count]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    touchEndX.current = null;
    setHovered(true);
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current !== null && touchEndX.current !== null) {
      const delta = touchStartX.current - touchEndX.current;
      if (Math.abs(delta) > 45) {
        if (delta > 0) next();
        else prev();
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
    setHovered(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Grexotix services showcase"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="gx-blue-gradient relative overflow-hidden text-white select-none focus:outline-none"
    >
      <div className="gx-container relative py-10 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: Clean Brand Headline + Primary CTA */}
          <div className="relative z-20 lg:col-span-6">
            <h1 className="font-heading text-[30px] leading-[1.14] font-bold tracking-tight text-white sm:text-[38px] lg:text-[46px] xl:text-[48px]">
              BUILDING DIGITAL EXPERIENCES.{' '}
              <span className="text-[#F2C230]">EMPOWERING BUSINESSES.</span>{' '}
              CREATING THE FUTURE.
            </h1>

            <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#C8D4E6] sm:text-[17.5px] lg:text-[18.5px]">
              From web development, creative design, and digital marketing to AI automation, product engineering, and
              education &amp; training, Grexotix transforms ideas into practical solutions.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <Button to="/services" variant="primary" size="md" className="px-6 py-3 text-[15px] sm:text-[16px]">
                Explore Our Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            <p className="mt-4 text-sm text-white/80">
              {current.caption}
            </p>
          </div>

          {/* RIGHT: 7-Slide Service Showcase */}
          <div className="relative z-10 lg:col-span-6">
            <div className="relative mx-auto h-[300px] w-full sm:h-[345px] lg:h-[385px]">
              {SCENES.map((scene, idx) => {
                const SceneComp = scene.Component;
                const isCurr = idx === active;
                return (
                  <div
                    key={scene.id}
                    aria-hidden={!isCurr}
                    className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                      isCurr ? 'opacity-100 pointer-events-auto z-10' : 'opacity-0 pointer-events-none z-0'
                    }`}
                  >
                    <SceneComp active={isCurr} />
                  </div>
                );
              })}
            </div>

            {/* Clean Scene Navigation Tabs & Arrows — flush with monitor frame */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="Service slides">
                {SCENES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    onClick={() => goTo(idx)}
                    aria-selected={idx === active}
                    className={`cursor-pointer rounded border px-1.5 py-1 font-heading text-[11px] font-semibold whitespace-nowrap transition-colors 2xl:px-2.5 2xl:text-[11.5px] ${
                      idx === active
                        ? 'border-[#F2C230] bg-[#142D57] text-white'
                        : 'border-[#1F3B68] bg-[#0B1A36] text-[#C8D4E6] hover:border-[#F2C230]/70 hover:text-white'
                    }`}
                  >
                    {s.shortLabel}
                  </button>
                ))}
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous studio scene"
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded border border-[#1F3B68] bg-[#0B1A36] text-white transition-colors hover:border-[#F2C230] hover:bg-[#142D57]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next studio scene"
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded border border-[#1F3B68] bg-[#0B1A36] text-white transition-colors hover:border-[#F2C230] hover:bg-[#142D57]"
                >
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Company Statistics Strip */}
      <div className="border-t border-[#1F3B68] bg-[#061124]">
        <div className="gx-container grid grid-cols-2 divide-x divide-y divide-[#1F3B68]/70 py-3.5 text-center sm:grid-cols-4 sm:divide-y-0">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="px-3 py-2">
              <p className="font-heading text-2xl font-bold text-[#F2C230] sm:text-[28px]">{stat.value}</p>
              <p className="mt-0.5 text-xs font-semibold text-[#C8D4E6] sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
