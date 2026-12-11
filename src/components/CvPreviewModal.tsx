import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, Download, X } from 'lucide-react';
import { profileData } from '../data/profile';
import { educationTimeline } from '../data/education';
import { leadershipExperience, phdGuidanceRecords } from '../data/experience';
import { publicationsCatalog } from '../data/publications';
import { generateAcademicCvPdf } from '../utils/generateCvPdf';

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
  const [downloadState, setDownloadState] = useState<'idle' | 'generating' | 'done' | 'error'>(
    'idle'
  );
  const prefersReducedMotion = useReducedMotion();

  const openCvModal = () => {
    setDownloadState('idle');
    setIsOpen(true);
  };
  const closeCvModal = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleDownloadPdf = () => {
    setDownloadState('generating');
    try {
      generateAcademicCvPdf();
      setDownloadState('done');
      setTimeout(() => setDownloadState('idle'), 2400);
    } catch {
      setDownloadState('error');
    }
  };

  return (
    <CvModalContext.Provider value={{ openCvModal, closeCvModal }}>
      {children}

      <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cv-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-[#0B1120]/65 backdrop-blur-xs"
              onClick={closeCvModal}
            />

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#0B1120]/15 bg-[#F4F6FA] shadow-2xl"
            >
              {/* Modal Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0B1120]/10 bg-white px-5 py-4 sm:px-8">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#1D4ED8]">
                    Executive Curriculum Vitae
                  </p>
                  <h2
                    id="cv-modal-title"
                    className="font-serif text-lg sm:text-xl font-semibold text-[#0B1120]"
                  >
                    Preview &amp; Download Academic CV
                  </h2>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    disabled={downloadState === 'generating'}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-medium text-[#F8FAFC] hover:bg-[#0B1120] disabled:opacity-70 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {downloadState === 'done' ? (
                      <Check className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                    ) : (
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {downloadState === 'generating'
                        ? 'Preparing PDF...'
                        : downloadState === 'done'
                          ? 'PDF Downloaded'
                          : 'Download PDF'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={closeCvModal}
                    aria-label="Close Curriculum Vitae preview"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#0B1120]/15 bg-[#F4F6FA] text-[#1E293B] hover:bg-[#E6EBF3] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {downloadState === 'error' && (
                <div
                  role="alert"
                  className="border-b border-[#B91C1C]/20 bg-[#B91C1C]/5 px-5 py-2.5 text-xs text-[#B91C1C] sm:px-8"
                >
                  Unable to generate PDF automatically. Please try downloading again.
                </div>
              )}

              {/* CV Document Sheet */}
              <div className="overflow-y-auto p-4 sm:p-8">
                <article
                  id="cv-print-sheet"
                  className="mx-auto max-w-3xl rounded-xl border border-[#0B1120]/10 bg-white p-5 sm:p-11 text-[#1E293B]"
                >
                  <header className="border-b-2 border-[#1D4ED8] pb-5">
                    <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#526071]">
                      Curriculum Vitae · Academic Leadership Profile
                    </p>
                    <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#0B1120]">
                      {profileData.fullName}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#1D4ED8]">
                      {profileData.primaryDesignation} — {profileData.primaryInstitution}
                    </p>
                    <p className="mt-1 text-xs text-[#526071] break-words">
                      {profileData.institutionLocation} · {profileData.contact.officialEmail.value} ·{' '}
                      {profileData.contact.officePhone.value}
                    </p>
                  </header>

                  <section className="mt-6">
                    <h4 className="border-b border-[#0B1120]/12 pb-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#1D4ED8]">
                      Academic Qualifications
                    </h4>
                    <ul className="mt-3 space-y-2 text-sm">
                      {educationTimeline.map((edu) => (
                        <li key={edu.id} className="flex flex-wrap justify-between gap-2">
                          <span>
                            <strong className="text-[#0B1120]">{edu.degree}</strong> ({edu.specialization}) —{' '}
                            <span className="text-[#526071]">{edu.institution}</span>
                          </span>
                          <span className="font-mono text-xs text-[#1D4ED8] tabular-nums">
                            {edu.period}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="mt-7">
                    <h4 className="border-b border-[#0B1120]/12 pb-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#1D4ED8]">
                      Institutional Leadership &amp; Experience
                    </h4>
                    <div className="mt-3 space-y-4 text-sm">
                      {leadershipExperience.map((role) => (
                        <div key={role.id}>
                          <div className="flex flex-wrap justify-between gap-2">
                            <strong className="text-[#0B1120]">{role.position}</strong>
                            <span className="font-mono text-xs text-[#1D4ED8] tabular-nums">
                              {role.duration}
                            </span>
                          </div>
                          <p className="text-xs text-[#526071]">
                            {role.organization} · {role.location}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="mt-7">
                    <h4 className="border-b border-[#0B1120]/12 pb-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#1D4ED8]">
                      Selected Publications
                    </h4>
                    <ul className="mt-3 space-y-2 text-sm">
                      {publicationsCatalog.slice(0, 5).map((pub) => (
                        <li key={pub.id}>
                          <em className="font-medium text-[#0B1120]">{pub.title}</em> ({pub.year}) —{' '}
                          {pub.authors} · {pub.venue} ·{' '}
                          <span className="font-mono text-xs text-[#526071] tabular-nums">
                            {pub.identifierLabel}: {pub.identifierValue}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="mt-7">
                    <h4 className="border-b border-[#0B1120]/12 pb-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#1D4ED8]">
                      Doctoral Research Supervision
                    </h4>
                    <ul className="mt-3 space-y-1.5 text-sm">
                      {phdGuidanceRecords.map((scholar) => (
                        <li key={scholar.id} className="flex flex-wrap justify-between gap-2">
                          <span>
                            <strong className="text-[#0B1120]">{scholar.scholarName}</strong> —{' '}
                            <span className="text-[#526071]">{scholar.topic}</span>
                          </span>
                          <span className="font-mono text-xs text-[#1D4ED8] tabular-nums">
                            {scholar.status} · {scholar.yearOrStage}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </section>
                </article>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </CvModalContext.Provider>
  );
}
