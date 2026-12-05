import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';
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
    <footer className="border-t border-[#B69A65]/25 bg-[#14243A] text-[#F7F5F0]">
      <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Identity Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center border border-[#B69A65]/60 font-serif text-sm font-semibold text-[#F7F5F0]">
                {profileData.monogram}
              </span>
              <div>
                <p className="font-serif text-lg font-semibold text-[#F7F5F0]">
                  {profileData.fullName}
                </p>
                <p className="text-xs text-[#B69A65]">{profileData.primaryDesignation}</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#F7F5F0]/75">
              {profileData.footerStatement}
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={openCvModal}
                className="inline-flex items-center gap-2 border border-[#B69A65]/50 px-4 py-2 text-xs font-medium text-[#F7F5F0] hover:bg-[#263F35] transition-colors cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5 text-[#B69A65]" aria-hidden="true" />
                <span>Preview &amp; Print CV</span>
              </button>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#B69A65]">
              Portfolio Sections
            </p>
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              <div className="space-y-2.5">
                {primaryFooterLinks.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="block text-[#F7F5F0]/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div className="space-y-2.5">
                {secondaryFooterLinks.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="block text-[#F7F5F0]/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Institutional Coordinates */}
          <div className="lg:col-span-3">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#B69A65]">
              Institutional Affiliation
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#F7F5F0]/80">
              {profileData.contact.institutionalAddress}
            </p>
            <div className="mt-4 space-y-1.5 text-xs text-[#F7F5F0]/70">
              <p>Email · {profileData.contact.officialEmail.value}</p>
              <p>Tel · {profileData.contact.officePhone.value}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#F7F5F0]/12 pt-6 text-xs text-[#F7F5F0]/60 sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">
            &copy; {currentYear} {profileData.fullName}. Academic Leadership Portfolio.
          </p>
          <p>
            Executive Academic Editorial Showcase · Modular Multi-Client Template
          </p>
        </div>
      </div>
    </footer>
  );
}
