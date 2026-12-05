import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { profileData } from '../data/profile';
import { educationTimeline } from '../data/education';
import { leadershipExperience, phdGuidanceRecords } from '../data/experience';
import { publicationsCatalog } from '../data/publications';

interface CvModalContextValue {
  openCvModal: () => void;
  closeCvModal: () => void;
}

const CvModalContext = createContext<CvModalContextValue | null>(null);

export function useCvModal(): CvModalContextValue {
  const ctx = useContext(CvModalContext);
  if (!ctx) {
    throw new Error('useCvModal must be used inside CvModalProvider');
  }
  return ctx;
}

export function CvModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openCvModal = () => setIsOpen(true);
  const closeCvModal = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handlePrint = () => {
    document.body.classList.add('printing-cv');
    window.print();
    setTimeout(() => {
      document.body.classList.remove('printing-cv');
    }, 300);
  };

  return (
    <CvModalContext.Provider value={{ openCvModal, closeCvModal }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
        >
          <div
            className="fixed inset-0 bg-[#14243A]/65 backdrop-blur-[1px]"
            onClick={closeCvModal}
          />

          <div className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col border border-[#263F35]/20 bg-[#F7F5F0] shadow-2xl">
            {/* Modal Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#263F35]/15 bg-white px-5 py-4 sm:px-8">
              <div>
                <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#263F35]">
                  Quick-Print Dossier
                </p>
                <h2
                  id="cv-modal-title"
                  className="font-serif text-lg sm:text-xl font-semibold text-[#14243A]"
                >
                  Academic Curriculum Vitae
                </h2>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 bg-[#263F35] px-4 py-2 text-xs font-medium text-[#F7F5F0] hover:bg-[#14243A] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Print / Save PDF</span>
                </button>
                <a
                  href="/api/cv"
                  download
                  className="inline-flex items-center gap-2 border border-[#263F35]/30 bg-[#F7F5F0] px-4 py-2 text-xs font-medium text-[#14243A] hover:bg-[#EDE9E0] transition-colors whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5 text-[#263F35]" aria-hidden="true" />
                  <span>Download HTML</span>
                </a>
                <button
                  type="button"
                  onClick={closeCvModal}
                  aria-label="Close Curriculum Vitae preview"
                  className="flex h-9 w-9 items-center justify-center border border-[#263F35]/20 text-[#25282D] hover:bg-[#EDE9E0] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Printable CV Document Sheet */}
            <div className="overflow-y-auto p-5 sm:p-8">
              <article
                id="cv-print-sheet"
                className="mx-auto max-w-3xl border border-[#263F35]/15 bg-white p-7 sm:p-11 text-[#25282D]"
              >
                <header className="border-b-2 border-[#263F35] pb-5">
                  <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#68717C]">
                    Curriculum Vitae · Academic Leadership Profile
                  </p>
                  <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#14243A]">
                    {profileData.fullName}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#263F35]">
                    {profileData.primaryDesignation} — {profileData.primaryInstitution}
                  </p>
                  <p className="mt-1 text-xs text-[#68717C]">
                    {profileData.institutionLocation} · {profileData.contact.officialEmail.value} ·{' '}
                    {profileData.contact.officePhone.value}
                  </p>
                </header>

                <section className="mt-6">
                  <h4 className="border-b border-[#263F35]/15 pb-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#263F35]">
                    Academic Qualifications
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm">
                    {educationTimeline.map((edu) => (
                      <li key={edu.id} className="flex flex-wrap justify-between gap-2">
                        <span>
                          <strong className="text-[#14243A]">{edu.degree}</strong> ({edu.specialization}) —{' '}
                          <span className="text-[#68717C]">{edu.institution}</span>
                        </span>
                        <span className="font-mono text-xs text-[#263F35] tabular-nums">
                          {edu.period}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="mt-7">
                  <h4 className="border-b border-[#263F35]/15 pb-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#263F35]">
                    Institutional Leadership &amp; Experience
                  </h4>
                  <div className="mt-3 space-y-4 text-sm">
                    {leadershipExperience.map((role) => (
                      <div key={role.id}>
                        <div className="flex flex-wrap justify-between gap-2">
                          <strong className="text-[#14243A]">{role.position}</strong>
                          <span className="font-mono text-xs text-[#263F35] tabular-nums">
                            {role.duration}
                          </span>
                        </div>
                        <p className="text-xs text-[#68717C]">
                          {role.organization} · {role.location}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="mt-7">
                  <h4 className="border-b border-[#263F35]/15 pb-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#263F35]">
                    Selected Publications
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm">
                    {publicationsCatalog.slice(0, 5).map((pub) => (
                      <li key={pub.id}>
                        <em className="font-medium text-[#14243A]">{pub.title}</em> ({pub.year}) —{' '}
                        {pub.authors} · {pub.venue} ·{' '}
                        <span className="font-mono text-xs text-[#68717C] tabular-nums">
                          {pub.identifierLabel}: {pub.identifierValue}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="mt-7">
                  <h4 className="border-b border-[#263F35]/15 pb-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#263F35]">
                    Doctoral Research Supervision
                  </h4>
                  <ul className="mt-3 space-y-1.5 text-sm">
                    {phdGuidanceRecords.map((scholar) => (
                      <li key={scholar.id} className="flex flex-wrap justify-between gap-2">
                        <span>
                          <strong className="text-[#14243A]">{scholar.scholarName}</strong> —{' '}
                          <span className="text-[#68717C]">{scholar.topic}</span>
                        </span>
                        <span className="font-mono text-xs text-[#263F35] tabular-nums">
                          {scholar.status} · {scholar.yearOrStage}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              </article>
            </div>
          </div>
        </div>
      )}
    </CvModalContext.Provider>
  );
}
