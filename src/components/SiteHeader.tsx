import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, FileText, Menu, X, ChevronRight } from 'lucide-react';
import { profileData } from '../data/profile';
import { useCvModal } from './CvPreviewModal';
import { ScrollProgressBar } from './MotionPrimitives';

const primaryNavLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/academic-journey', label: 'Journey' },
  { to: '/research', label: 'Research' },
  { to: '/publications', label: 'Publications' },
];

const allDirectoryPages = [
  {
    to: '/',
    label: 'Home',
    summary: 'Executive overview, highlights, and academic snapshot',
  },
  {
    to: '/about',
    label: 'About',
    summary: 'Full biography, teaching and leadership philosophy',
  },
  {
    to: '/academic-journey',
    label: 'Academic Journey',
    summary: 'Verified degrees, institutions, and faculty development',
  },
  {
    to: '/leadership',
    label: 'Leadership',
    summary: 'Institutional directorship, quality council, and doctoral committees',
  },
  {
    to: '/research',
    label: 'Research',
    summary: 'Core domains, research projects, and Ph.D. supervision',
  },
  {
    to: '/publications',
    label: 'Publications',
    summary: 'Searchable archive of ISBN textbooks and journal themes',
  },
  {
    to: '/achievements',
    label: 'Achievements',
    summary: 'University recognitions, memberships, and honors',
  },
  {
    to: '/gallery',
    label: 'Gallery',
    summary: 'Editorial plates of conferences, seminars, and academic events',
  },
  {
    to: '/contact',
    label: 'Contact',
    summary: 'Institutional address, profile links, and inquiry form',
  },
];

export function SiteHeader() {
  const location = useLocation();
  const { openCvModal } = useCvModal();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  const isDrawerRouteActive = ['/leadership', '/achievements', '/gallery'].includes(
    location.pathname
  );

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b transition-all duration-200 ${
          scrolled
            ? 'border-[#0B1120]/12 bg-[#F4F6FA]/90 shadow-[0_8px_24px_-18px_rgba(11,17,32,0.28)] backdrop-blur-md'
            : 'border-[#0B1120]/8 bg-[#F4F6FA]/95 backdrop-blur-xs'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            className="group flex min-w-0 items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-md"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1D4ED8] font-serif text-xs font-semibold tracking-wider text-[#F8FAFC] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:bg-[#0B1120]">
              {profileData.monogram}
            </span>
            <span className="max-w-[205px] sm:max-w-none truncate font-serif text-base sm:text-lg font-semibold tracking-tight text-[#0B1120]">
              {profileData.shortName}
            </span>
          </Link>

          {/* Zone 2: Primary Navigation (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium"
          >
            {primaryNavLinks.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                    active ? 'text-[#0B1120] font-semibold' : 'text-[#526071] hover:text-[#0B1120]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="header-active-indicator"
                      aria-hidden="true"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#1D4ED8]"
                    />
                  )}
                </Link>
              );
            })}

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="academic-directory-drawer"
              className={`relative inline-flex items-center gap-1.5 py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                isDrawerRouteActive
                  ? 'text-[#0B1120] font-semibold'
                  : 'text-[#526071] hover:text-[#0B1120]'
              }`}
            >
              <span>More</span>
              <Menu className="h-3.5 w-3.5" aria-hidden="true" />
              {isDrawerRouteActive && (
                <motion.span
                  layoutId="header-active-indicator"
                  aria-hidden="true"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#1D4ED8]"
                />
              )}
            </button>
          </nav>

          {/* Zone 3: Primary Action & Mobile Drawer Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="group hidden lg:inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-medium tracking-wide text-[#F8FAFC] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#0B1120] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9]"
            >
              <span>Contact</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation directory"
              aria-expanded={drawerOpen}
              aria-controls="academic-directory-drawer"
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-lg border border-[#0B1120]/15 bg-white text-[#0B1120] hover:bg-[#E6EBF3] transition-colors cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        <ScrollProgressBar />
      </header>

      {/* Slide-out Directory Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label="Portfolio Page Directory"
            id="academic-directory-drawer"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-[#0B1120]/55 backdrop-blur-xs"
              onClick={() => setDrawerOpen(false)}
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex h-full w-full max-w-md flex-col justify-between border-l border-[#0B1120]/12 bg-[#F4F6FA] p-6 sm:p-8 overflow-y-auto shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#0B1120]/10 pb-5">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#526071]">
                      Portfolio Index
                    </p>
                    <p className="mt-1 font-serif text-xl font-semibold text-[#0B1120]">
                      {profileData.fullName}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close navigation directory"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#0B1120]/15 bg-white text-[#1E293B] hover:bg-[#E6EBF3] transition-colors cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav aria-label="Complete Portfolio Directory" className="mt-5 divide-y divide-[#0B1120]/8">
                  {allDirectoryPages.map((page, idx) => {
                    const active = location.pathname === page.to;
                    return (
                      <motion.div
                        key={page.to}
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.22, delay: 0.04 + idx * 0.025 }}
                      >
                        <Link
                          to={page.to}
                          onClick={() => setDrawerOpen(false)}
                          className={`group flex items-center justify-between py-3.5 transition-colors ${
                            active ? 'text-[#1D4ED8]' : 'text-[#1E293B] hover:text-[#1D4ED8]'
                          }`}
                        >
                          <div className="flex items-start gap-3.5 pr-4">
                            <span className="mt-0.5 font-mono text-[11px] text-[#0369A1] tabular-nums">
                              0{idx + 1}
                            </span>
                            <div>
                              <span className="block font-serif text-base font-medium">
                                {page.label}
                              </span>
                              <span className="block text-xs text-[#526071] mt-0.5">
                                {page.summary}
                              </span>
                            </div>
                          </div>
                          <ChevronRight
                            className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1 ${
                              active ? 'text-[#1D4ED8]' : 'text-[#526071]'
                            }`}
                          />
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>
              </div>

              <div className="mt-8 border-t border-[#0B1120]/10 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    openCvModal();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-3 text-sm font-medium text-[#F8FAFC] hover:bg-[#0B1120] transition-colors cursor-pointer"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Preview &amp; Download CV</span>
                </button>
                <p className="mt-3 text-center text-xs text-[#526071]">
                  {profileData.primaryInstitution} · Pune
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
