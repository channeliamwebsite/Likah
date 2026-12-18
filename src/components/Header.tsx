import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { LikahLogo } from './LikahLogo';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Studio', to: '/studio' },
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/services' },
  { label: 'Journal', to: '/journal' },
  { label: 'Contact', to: '/contact' },
];

export const Header: React.FC = () => {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Full-bleed dark-overlay hero pages start with transparent header & light ink
  const hasDarkHero =
    location.pathname === '/' ||
    location.pathname.startsWith('/projects/') ||
    location.pathname.startsWith('/services/');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isLightModeHeader = scrolled || !hasDarkHero || mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          isLightModeHeader
            ? 'bg-[#F7F5F0]/95 backdrop-blur-md text-[#252522] border-b border-[#E8E3DA]'
            : 'bg-transparent text-white border-b border-white/10'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            aria-label="LIKAH Design Studio Home"
            className="inline-flex items-center whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
          >
            <LikahLogo height={20} />
          </Link>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8 xl:gap-10"
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  data-active={active ? 'true' : 'false'}
                  className="nav-link-underline text-[13px] tracking-[0.06em] font-normal whitespace-nowrap shrink-0 transition-opacity hover:opacity-85"
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-4 shrink-0">
            <Link
              to="/contact"
              className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-[12px] tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 ${
                isLightModeHeader
                  ? 'border border-[#252522] text-[#252522] hover:bg-[#252522] hover:text-[#F7F5F0]'
                  : 'border border-white/75 text-white hover:bg-white hover:text-[#252522]'
              }`}
            >
              <span>Start a Project</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#F7F5F0] text-[#252522] pt-24 pb-10 px-6 flex flex-col justify-between lg:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#E8E3DA]">
              {NAV_LINKS.map((item, idx) => {
                const active =
                  item.to === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`py-5 flex items-baseline justify-between font-serif text-3xl transition-colors ${
                      active ? 'text-[#A58B6B]' : 'text-[#252522]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-sans text-xs text-[#A99B89] tabular-nums">
                      0{idx + 1}
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div className="pt-8 border-t border-[#E8E3DA] space-y-6">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-between px-6 py-4 bg-[#252522] text-[#F7F5F0] text-xs tracking-[0.16em] uppercase"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <div className="text-xs text-[#252522]/65 space-y-1">
                <p>Mulanthuruthy, Ernakulam, Kerala</p>
                <p>+91 88487 31477</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
