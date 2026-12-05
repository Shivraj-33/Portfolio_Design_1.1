import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, FileText, Menu, X, ChevronRight } from 'lucide-react';
import { profileData } from '../data/profile';
import { useCvModal } from './CvPreviewModal';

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
        className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
          scrolled
            ? 'border-[#263F35]/15 bg-[#F7F5F0]/95 backdrop-blur-sm'
            : 'border-[#263F35]/10 bg-[#F7F5F0]'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            className="group flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263F35]"
          >
            <span className="flex h-8 w-8 items-center justify-center border border-[#263F35]/30 bg-[#263F35] font-serif text-xs font-semibold tracking-wider text-[#F7F5F0] transition-colors group-hover:bg-[#14243A]">
              {profileData.monogram}
            </span>
            <span className="font-serif text-base sm:text-lg font-semibold tracking-tight text-[#14243A]">
              {profileData.shortName}
            </span>
          </Link>

          {/* Zone 2: Primary Navigation (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#25282D]"
          >
            {primaryNavLinks.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263F35] ${
                    active ? 'text-[#263F35] font-semibold' : 'text-[#68717C] hover:text-[#14243A]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-[#B69A65] transition-all duration-200 ${
                      active ? 'w-full' : 'w-0'
                    }`}
                  />
                </Link>
              );
            })}

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="academic-directory-drawer"
              className={`relative inline-flex items-center gap-1.5 py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263F35] ${
                isDrawerRouteActive
                  ? 'text-[#263F35] font-semibold'
                  : 'text-[#68717C] hover:text-[#14243A]'
              }`}
            >
              <span>More</span>
              <Menu className="h-3.5 w-3.5" aria-hidden="true" />
              <span
                aria-hidden="true"
                className={`absolute bottom-0 left-0 h-[1.5px] bg-[#B69A65] transition-all duration-200 ${
                  isDrawerRouteActive ? 'w-full' : 'w-0'
                }`}
              />
            </button>
          </nav>

          {/* Zone 3: Primary Action & Mobile Drawer Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="hidden lg:inline-flex items-center gap-2 bg-[#263F35] px-4 py-2 text-xs font-medium tracking-wide text-[#F7F5F0] transition-colors duration-150 hover:bg-[#14243A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A65]"
            >
              <span>Contact</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation directory"
              aria-expanded={drawerOpen}
              aria-controls="academic-directory-drawer"
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center border border-[#263F35]/20 text-[#14243A] hover:bg-[#EDE9E0] transition-colors cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Directory Drawer (Desktop "More" + Mobile Full Menu) */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio Page Directory"
          id="academic-directory-drawer"
        >
          <div
            className="fixed inset-0 bg-[#14243A]/45 backdrop-blur-[1px] transition-opacity"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-full max-w-md flex-col justify-between border-l border-[#263F35]/15 bg-[#F7F5F0] p-6 sm:p-8 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between border-b border-[#263F35]/12 pb-5">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#68717C]">
                    Academic Index
                  </p>
                  <p className="mt-1 font-serif text-xl font-semibold text-[#14243A]">
                    {profileData.fullName}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation directory"
                  className="flex h-10 w-10 items-center justify-center border border-[#263F35]/20 text-[#25282D] hover:bg-[#EDE9E0] transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav aria-label="Complete Portfolio Directory" className="mt-6 divide-y divide-[#263F35]/10">
                {allDirectoryPages.map((page) => {
                  const active = location.pathname === page.to;
                  return (
                    <Link
                      key={page.to}
                      to={page.to}
                      onClick={() => setDrawerOpen(false)}
                      className={`group flex items-center justify-between py-3.5 transition-colors ${
                        active ? 'text-[#263F35]' : 'text-[#25282D] hover:text-[#263F35]'
                      }`}
                    >
                      <div className="pr-4">
                        <span className="block font-serif text-base font-medium">
                          {page.label}
                        </span>
                        <span className="block text-xs text-[#68717C] mt-0.5">
                          {page.summary}
                        </span>
                      </div>
                      <ChevronRight
                        className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                          active ? 'text-[#B69A65]' : 'text-[#68717C]'
                        }`}
                      />
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="mt-8 border-t border-[#263F35]/12 pt-6">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  openCvModal();
                }}
                className="flex w-full items-center justify-center gap-2 bg-[#263F35] px-5 py-3 text-sm font-medium text-[#F7F5F0] hover:bg-[#14243A] transition-colors cursor-pointer"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Preview &amp; Print CV</span>
              </button>
              <p className="mt-3 text-center text-xs text-[#68717C]">
                {profileData.primaryInstitution} · Pune
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
