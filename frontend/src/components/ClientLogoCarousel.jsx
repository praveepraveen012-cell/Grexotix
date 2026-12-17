import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Homepage-exclusive horizontal client logo carousel:
 * 5 logos per desktop frame, 3 tablet, 1 mobile.
 * White plates keep dark-ink client logos 100% legible over the dark-purple theme.
 */
export default function ClientLogoCarousel({ clients = [], label = 'Prestigious client logos' }) {
  const [perView, setPerView] = useState(5);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setPerView(1);
      else if (window.innerWidth < 1024) setPerView(3);
      else setPerView(5);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const totalPages = Math.max(1, Math.ceil(clients.length / perView));

  useEffect(() => {
    if (index >= totalPages) setIndex(0);
  }, [index, totalPages]);

  const goPrev = () => setIndex((p) => (p - 1 + totalPages) % totalPages);
  const goNext = () => setIndex((p) => (p + 1) % totalPages);

  const pages = [];
  for (let i = 0; i < totalPages; i += 1) {
    pages.push(clients.slice(i * perView, i * perView + perView));
  }

  return (
    <div className="relative" aria-roledescription="carousel" aria-label={label}>
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {pages.map((pageClients, pageIdx) => (
            <div
              key={pageIdx}
              className={`grid w-full shrink-0 gap-4 sm:gap-5 ${
                perView === 1 ? 'grid-cols-1' : perView === 3 ? 'grid-cols-3' : 'grid-cols-5'
              }`}
              aria-hidden={pageIdx !== index}
            >
              {pageClients.map((client) => (
                <div
                  key={client.name}
                  className="gx-logo-tile flex h-40 flex-col items-center justify-center rounded-xl border border-white/20 bg-white px-4 py-4 sm:h-44"
                >
                  <div className="flex h-20 w-full items-center justify-center overflow-hidden sm:h-22">
                    <img
                      src={client.logo}
                      alt={client.name}
                      className="h-auto w-auto max-h-16 max-w-full object-contain sm:max-h-20"
                      loading="eager"
                    />
                  </div>
                  <p className="mt-2.5 line-clamp-2 w-full text-center font-heading text-[12.5px] leading-snug font-semibold text-[#200142] sm:text-[13px]">
                    {client.name}
                  </p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {totalPages > 1 && (
        <div className="mt-6 flex items-center justify-between gap-4">
          <p className="font-heading text-[14px] font-semibold text-[#D0CCD8]">
            Showing {index * perView + 1}–{Math.min((index + 1) * perView, clients.length)} of {clients.length}
          </p>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous client logos"
              className="gx-btn-hover inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/25 bg-[#200142] text-white hover:border-white/45 hover:bg-[#2C0657]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next client logos"
              className="gx-btn-hover inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/25 bg-[#200142] text-white hover:border-white/45 hover:bg-[#2C0657]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
