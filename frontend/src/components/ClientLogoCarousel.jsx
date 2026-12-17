import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Homepage-exclusive horizontal client logo carousel:
 * Desktop: 5 visible logos | Tablet: 3 visible logos | Mobile: 2 visible logos.
 * Displays every approved logo with original colours and aspect ratios preserved.
 */
export default function ClientLogoCarousel({ clients = [], label = 'Prestigious client logos' }) {
  const [perView, setPerView] = useState(() => {
    if (typeof window === 'undefined') return 5;
    if (window.innerWidth < 640) return 2;
    if (window.innerWidth < 1024) return 3;
    return 5;
  });
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setPerView(2);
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

  const gridClass =
    perView === 2 ? 'grid-cols-2' : perView === 3 ? 'grid-cols-3' : 'grid-cols-5';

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
              className={`grid w-full shrink-0 gap-4 sm:gap-5 ${gridClass}`}
              aria-hidden={pageIdx !== index}
            >
              {pageClients.map((client) => (
                <div
                  key={client.name}
                  className="gx-logo-tile flex h-34 flex-col items-center justify-center rounded-lg border border-[#D5DFEE] bg-white px-4 py-4 sm:h-38"
                >
                  <div className="flex h-16 w-full items-center justify-center sm:h-20">
                    <img
                      src={client.logo}
                      alt={`${client.name} logo`}
                      className="max-h-14 max-w-full object-contain sm:max-h-18"
                      loading={pageIdx === 0 ? 'eager' : 'lazy'}
                    />
                  </div>
                  <p className="mt-2 truncate w-full text-center font-heading text-[12.5px] font-semibold text-[#08162E] sm:text-[13px]">
                    {client.name}
                  </p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {totalPages > 1 && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="font-heading text-[14px] font-medium text-[#C8D4E6]">
            Showing {index * perView + 1}–{Math.min((index + 1) * perView, clients.length)} of {clients.length}
          </p>

          <div className="flex items-center gap-2" aria-label="Slide controls">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous client logos"
              className="gx-btn-hover inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#2A4B7C] bg-[#0E2244] text-white hover:border-[#F2C230] hover:bg-[#142D57] hover:text-[#F2C230]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next client logos"
              className="gx-btn-hover inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#2A4B7C] bg-[#0E2244] text-white hover:border-[#F2C230] hover:bg-[#142D57] hover:text-[#F2C230]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
