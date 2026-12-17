import { Link } from 'react-router-dom';

/**
 * Compact inner-page header matching the dark theme:
 *   PAGE TITLE
 *   Home / Current Page
 */
export default function PageHero({
  title,
  highlight,
  breadcrumbs = [],
  actions = null,
}) {
  const currentLabel = breadcrumbs.length > 0 ? breadcrumbs[breadcrumbs.length - 1].label : title;

  return (
    <section className="gx-section-enter border-b border-[#1F3B68] bg-[#061124] text-white">
      <div className="gx-container flex flex-col gap-3 py-7 sm:flex-row sm:items-end sm:justify-between sm:py-9">
        <div>
          <h1 className="text-[28px] leading-[1.2] font-bold tracking-tight text-white sm:text-[36px] lg:text-[40px]">
            {title}
            {highlight && <span className="text-[#F2C230]"> {highlight}</span>}
          </h1>

          {currentLabel && (
            <nav
              aria-label="Breadcrumb"
              className="mt-2 flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#C8D4E6] sm:text-[14px]"
            >
              <Link to="/" className="text-[#C8D4E6] transition-colors hover:text-[#F2C230]">
                Home
              </Link>
              <span aria-hidden="true" className="text-[#6B87AE]">
                /
              </span>
              <span className="font-semibold text-white" aria-current="page">
                {currentLabel}
              </span>
            </nav>
          )}
        </div>

        {actions && <div className="flex shrink-0 flex-wrap items-center gap-3">{actions}</div>}
      </div>
    </section>
  );
}
