import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react';
import { NAVIGATION, SITE } from '../data/site';

export default function Header() {
  const { pathname } = useLocation();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [openSubMenu, setOpenSubMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [mobileSubExpanded, setMobileSubExpanded] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const hoverOpenedRef = useRef({ label: null, at: 0 });

  useEffect(() => {
    setOpenDropdown(null);
    setOpenSubMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
        setOpenSubMenu(null);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setOpenSubMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const isGroupActive = (item) => {
    if (pathname === item.to) return true;
    if (item.dropdown) {
      return item.dropdown.some((sub) => {
        if (pathname === sub.to || (sub.to !== '/' && pathname.startsWith(`${sub.to}/`))) return true;
        if (sub.children) {
          return sub.children.some((c) => pathname === c.to || pathname.startsWith(`${c.to}/`));
        }
        return false;
      });
    }
    if (item.to !== '/' && pathname.startsWith(`${item.to}/`)) return true;
    return false;
  };

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 border-b bg-white transition-shadow duration-200 ${
        scrolled ? 'border-[#08162E]/18 shadow-[var(--shadow-header)]' : 'border-[#08162E]/12'
      }`}
    >
      <div className="gx-container flex h-[78px] items-center justify-between gap-2 lg:gap-4">
        {/* Header logo size deliberately unchanged */}
        <Link to="/" className="flex shrink-0 items-center pr-1" aria-label="Grexotix Edutech LLP Home">
          <img
            src={SITE.logo}
            alt="Grexotix — Enhancing Innovation"
            className="h-11 w-auto object-contain sm:h-[48px]"
            width="192"
            height="70"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-0 xl:flex 2xl:gap-0.5">
          {NAVIGATION.map((item) => {
            const active = isGroupActive(item);
            if (item.dropdown) {
              const isOpen = openDropdown === item.label;
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => {
                    if (openDropdown !== item.label) {
                      hoverOpenedRef.current = { label: item.label, at: Date.now() };
                      setOpenDropdown(item.label);
                      setOpenSubMenu(null);
                    }
                  }}
                  onMouseLeave={() => {
                    hoverOpenedRef.current = { label: null, at: 0 };
                    setOpenDropdown(null);
                    setOpenSubMenu(null);
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    onClick={() => {
                      const justOpenedByHover =
                        isOpen &&
                        hoverOpenedRef.current.label === item.label &&
                        Date.now() - hoverOpenedRef.current.at < 350;
                      if (justOpenedByHover) {
                        hoverOpenedRef.current = { label: null, at: 0 };
                        return;
                      }
                      hoverOpenedRef.current = { label: null, at: 0 };
                      setOpenDropdown(isOpen ? null : item.label);
                      setOpenSubMenu(null);
                    }}
                    className={`gx-nav-link inline-flex cursor-pointer items-center gap-0.5 rounded-md px-2 py-2 font-heading text-[13px] font-semibold whitespace-nowrap 2xl:gap-1 2xl:px-2.5 2xl:text-[14.5px] ${
                      active ? 'is-active font-bold text-[#D9383A]' : 'text-[#08162E] hover:text-[#D9383A]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#D9383A]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div role="menu" className="gx-dropdown-panel absolute top-full left-0 z-50 w-[245px] pt-2">
                      <div className="gx-glass-dropdown rounded-lg py-1.5">
                        {item.dropdown.map((sub) => {
                          if (sub.children && sub.children.length > 0) {
                            const subOpen = openSubMenu === sub.label;
                            return (
                              <div
                                key={sub.label}
                                className="relative"
                                onMouseEnter={() => setOpenSubMenu(sub.label)}
                                onMouseLeave={() => setOpenSubMenu(null)}
                              >
                                <div className="flex items-center">
                                  <NavLink
                                    to={sub.to}
                                    role="menuitem"
                                      className={({ isActive }) =>
                                        `flex flex-1 items-center justify-between px-4 py-2.5 text-[14px] font-semibold transition-colors ${
                                          isActive
                                            ? 'bg-[#EEF3FA] text-[#D9383A]'
                                            : 'text-[#08162E] hover:bg-[#EEF3FA] hover:text-[#D9383A]'
                                        }`
                                      }
                                    >
                                      <span>{sub.label}</span>
                                      <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#08162E]/50" aria-hidden="true" />
                                  </NavLink>
                                </div>

                                {subOpen && (
                                  <div
                                    role="menu"
                                    aria-label={`${sub.label} submenu`}
                                    className="gx-dropdown-panel absolute top-0 left-full z-50 w-[250px] pl-1"
                                  >
                                    <div className="gx-glass-dropdown rounded-lg py-1.5">
                                      {sub.children.map((child) => (
                                        <NavLink
                                          key={child.to}
                                          to={child.to}
                                          role="menuitem"
                                            className={({ isActive }) =>
                                              `block px-4 py-2 text-[13.5px] font-medium transition-colors ${
                                                isActive
                                                  ? 'bg-[#EEF3FA] font-semibold text-[#D9383A]'
                                                  : 'text-[#08162E] hover:bg-[#EEF3FA] hover:text-[#D9383A]'
                                              }`
                                            }
                                        >
                                          {child.label}
                                        </NavLink>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          }

                          return (
                            <NavLink
                              key={sub.to + sub.label}
                              to={sub.to}
                              role="menuitem"
                              className={({ isActive }) =>
                                `block px-4 py-2.5 text-[14px] font-semibold transition-colors ${
                                  isActive
                                    ? 'bg-[#EEF3FA] text-[#D9383A]'
                                    : 'text-[#08162E] hover:bg-[#EEF3FA] hover:text-[#D9383A]'
                                }`
                              }
                            >
                              {sub.label}
                            </NavLink>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `gx-nav-link rounded-md px-2 py-2 font-heading text-[13px] font-semibold whitespace-nowrap 2xl:px-2.5 2xl:text-[14.5px] ${
                    isActive ? 'is-active font-bold text-[#D9383A]' : 'text-[#08162E] hover:text-[#D9383A]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Mobile / Tablet Trigger */}
        <div className="flex items-center xl:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#08162E]/18 bg-white text-[#08162E] transition-colors hover:bg-[#EEF3FA]"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="gx-dropdown-panel max-h-[calc(100vh-78px)] overflow-y-auto border-t border-[#08162E]/12 bg-white px-4 pb-6 pt-2 shadow-xl xl:hidden"
        >
          <div className="mx-auto max-w-2xl divide-y divide-[#08162E]/10">
            {NAVIGATION.map((item) => {
              if (item.dropdown) {
                const expanded = mobileExpanded === item.label;
                return (
                  <div key={item.label} className="py-1">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => {
                        setMobileExpanded(expanded ? null : item.label);
                        setMobileSubExpanded(null);
                      }}
                      className="flex w-full cursor-pointer items-center justify-between py-3 text-left font-heading text-[16px] font-semibold text-[#08162E]"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#08162E]/60 transition-transform duration-200 ${
                          expanded ? 'rotate-180 text-[#D9383A]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {expanded && (
                      <div className="mb-2 space-y-1 pl-3">
                        {item.dropdown.map((sub) => {
                          if (sub.children && sub.children.length > 0) {
                            const subExp = mobileSubExpanded === sub.label;
                            return (
                              <div key={sub.label} className="rounded-md bg-[#EEF3FA]/70">
                                <div className="flex items-center justify-between">
                                  <NavLink
                                    to={sub.to}
                                    className="flex-1 px-3 py-2.5 text-[15px] font-semibold text-[#08162E] hover:text-[#D9383A]"
                                  >
                                    {sub.label}
                                  </NavLink>
                                  <button
                                    type="button"
                                    aria-label={`Toggle ${sub.label} items`}
                                    aria-expanded={subExp}
                                    onClick={() => setMobileSubExpanded(subExp ? null : sub.label)}
                                    className="cursor-pointer p-2.5 text-[#08162E]/60 hover:text-[#D9383A]"
                                  >
                                    <ChevronDown
                                      className={`h-4 w-4 transition-transform ${subExp ? 'rotate-180' : ''}`}
                                      aria-hidden="true"
                                    />
                                  </button>
                                </div>
                                {subExp && (
                                  <div className="grid grid-cols-1 gap-0.5 border-t border-[#08162E]/12 px-3 py-1.5 sm:grid-cols-2">
                                    {sub.children.map((child) => (
                                      <NavLink
                                        key={child.to}
                                        to={child.to}
                                        className={({ isActive }) =>
                                          `rounded px-2.5 py-2 text-[14.5px] ${
                                            isActive
                                              ? 'bg-[#EEF3FA] font-semibold text-[#D9383A]'
                                              : 'text-[#08162E] hover:bg-white'
                                          }`
                                        }
                                      >
                                        {child.label}
                                      </NavLink>
                                    ))}
                                  </div>
                                )}
                              </div>
                            );
                          }
                          return (
                            <NavLink
                              key={sub.to + sub.label}
                              to={sub.to}
                              className={({ isActive }) =>
                                `block rounded-md px-3 py-2.5 text-[15px] font-medium ${
                                  isActive
                                    ? 'bg-[#EEF3FA] font-semibold text-[#D9383A]'
                                    : 'text-[#08162E] hover:bg-[#EEF3FA]'
                                }`
                              }
                            >
                              {sub.label}
                            </NavLink>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `block py-3 font-heading text-[16px] font-semibold ${
                      isActive ? 'font-bold text-[#D9383A]' : 'text-[#08162E]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
