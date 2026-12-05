import { Link } from 'react-router-dom';
import { ExternalLink, FileText } from 'lucide-react';
import { profileData } from '../data/profile';
import { useCvModal } from './CvPreviewModal';

const primaryFooterLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/academic-journey', label: 'Academic Journey' },
  { to: '/leadership', label: 'Leadership' },
  { to: '/research', label: 'Research' },
];

const secondaryFooterLinks = [
  { to: '/publications', label: 'Publications' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export function SiteFooter() {
  const currentYear = new Date().getFullYear();
  const { openCvModal } = useCvModal();

  return (
    <footer className="border-t border-[#38BDF8]/20 bg-[#0B1120] text-[#F8FAFC]">
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Identity Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#38BDF8]/45 bg-[#1D4ED8]/30 font-serif text-sm font-semibold text-[#F8FAFC]">
                {profileData.monogram}
              </span>
              <div>
                <p className="font-serif text-xl font-semibold text-[#F8FAFC]">
                  {profileData.fullName}
                </p>
                <p className="text-xs text-[#60A5FA]">{profileData.primaryDesignation}</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#F8FAFC]/75">
              {profileData.footerStatement}
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={openCvModal}
                className="inline-flex items-center gap-2.5 rounded-lg border border-[#60A5FA]/40 bg-[#1D4ED8] px-5 py-2.5 text-xs font-medium text-[#F8FAFC] hover:bg-[#1E3A8A] transition-colors cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5 text-[#BAE6FD]" aria-hidden="true" />
                <span>Preview &amp; Download CV</span>
              </button>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#60A5FA]">
              Portfolio Sections
            </p>
            <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              <div className="space-y-3">
                {primaryFooterLinks.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="block text-[#F8FAFC]/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div className="space-y-3">
                {secondaryFooterLinks.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="block text-[#F8FAFC]/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Institutional Coordinates */}
          <div className="lg:col-span-3">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#60A5FA]">
              Institutional Affiliation
            </p>
            <p className="mt-5 text-sm leading-relaxed text-[#F8FAFC]/80">
              {profileData.contact.institutionalAddress}
            </p>
            <div className="mt-4 space-y-1.5 text-xs text-[#F8FAFC]/70">
              <p>Email · {profileData.contact.officialEmail.value}</p>
              <p>Tel · {profileData.contact.officePhone.value}</p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#F8FAFC]/12 pt-6 text-xs text-[#F8FAFC]/70 sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">
            &copy; {currentYear} {profileData.fullName}. Academic Leadership Portfolio.{' '}
            <span className="text-[#F8FAFC]/60">
              (Sample Portfolio Template). All illustrative content.
            </span>
          </p>
          <p className="flex items-center gap-1.5">
            <span>Designed By</span>
            <a
              href="https://dypcoeiincubationcentre.com/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#60A5FA] underline decoration-[#60A5FA]/50 underline-offset-4 transition-colors hover:text-[#F8FAFC]"
            >
              <span>Incubation center</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
