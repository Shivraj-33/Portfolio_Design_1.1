import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ExternalLink, Search, X } from 'lucide-react';
import {
  publicationsCatalog,
  type PublicationCategory,
  type PublicationItem,
} from '../data/publications';

interface PublicationListProps {
  isPreview?: boolean;
  limit?: number;
}

const categoryTabs: { label: string; value: 'All' | PublicationCategory }[] = [
  { label: 'All Works', value: 'All' },
  { label: 'Books & Textbooks', value: 'Book' },
  { label: 'Journal Articles', value: 'Journal' },
  { label: 'Conference Papers', value: 'Conference' },
];

export function PublicationList({ isPreview = false, limit = 4 }: PublicationListProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | PublicationCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePublication, setActivePublication] = useState<PublicationItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!activePublication) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePublication(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePublication]);

  const filteredPublications = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = publicationsCatalog.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.authors.toLowerCase().includes(query) ||
        item.venue.toLowerCase().includes(query) ||
        item.identifierValue.toLowerCase().includes(query) ||
        String(item.year).includes(query);
      return matchesCategory && matchesQuery;
    });
    return isPreview ? list.slice(0, limit) : list;
  }, [isPreview, limit, searchQuery, selectedCategory]);

  return (
    <div>
      {!isPreview && (
        <div className="mb-8 flex flex-col gap-4 border-b border-[#0B1120]/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter publications by category"
            className="flex flex-wrap items-center gap-1 rounded-xl bg-[#E6EBF3] p-1"
          >
            {categoryTabs.map((tab) => {
              const active = selectedCategory === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(tab.value)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'text-[#F8FAFC]' : 'text-[#526071] hover:text-[#0B1120]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="publications-active-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-[#1D4ED8]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            <div className="relative w-full sm:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526071]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, publisher, ISBN..."
                aria-label="Search publications by title, author, publisher, or ISBN"
                className="w-full rounded-lg border border-[#0B1120]/15 bg-white py-2 pl-9 pr-3 text-sm text-[#1E293B] placeholder:text-[#526071]/75 focus:border-[#1D4ED8] focus:outline-none transition-colors"
              />
            </div>
            <span className="hidden sm:inline font-mono text-xs text-[#526071] tabular-nums whitespace-nowrap">
              {filteredPublications.length} {filteredPublications.length === 1 ? 'entry' : 'entries'}
            </span>
          </div>
        </div>
      )}

      {filteredPublications.length === 0 ? (
        <div className="rounded-2xl border border-[#0B1120]/10 bg-white p-10 text-center">
          <p className="font-serif text-lg text-[#0B1120]">
            No publications matched your filter criteria.
          </p>
          <p className="mt-2 text-sm text-[#526071]">
            Clear the search term or select &ldquo;All Works&rdquo; to browse the complete archive.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="mt-5 rounded-lg border border-[#1D4ED8] px-4 py-2 text-xs font-medium text-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#0B1120]/10 bg-white divide-y divide-[#0B1120]/10">
          {filteredPublications.map((pub, idx) => (
            <motion.article
              key={pub.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={!isPreview ? { opacity: 1, y: 0 } : undefined}
              whileInView={isPreview ? { opacity: 1, y: 0 } : undefined}
              viewport={isPreview ? { once: true, amount: 'some' } : undefined}
              transition={{ duration: 0.28, delay: Math.min(idx * 0.03, 0.15), ease: [0.16, 1, 0.3, 1] }}
              className="group grid grid-cols-1 gap-4 p-6 transition-all duration-200 hover:bg-[#F4F6FA]/75 sm:p-7 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-2">
                <p className="font-mono text-sm font-medium text-[#1D4ED8] tabular-nums">
                  {pub.year}
                </p>
                <p className="mt-0.5 text-xs uppercase tracking-wider text-[#526071]">
                  {pub.category}
                </p>
              </div>

              <div className="min-w-0 lg:col-span-7">
                <h3 className="font-serif text-xl font-semibold text-[#0B1120] transition-colors group-hover:text-[#1D4ED8]">
                  {pub.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#1E293B]/85">{pub.authors}</p>
                <p className="mt-1.5 text-xs text-[#526071] font-mono tabular-nums break-words">
                  {pub.venue} <span aria-hidden="true">·</span> {pub.identifierLabel}:{' '}
                  {pub.identifierValue}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 lg:col-span-3 lg:justify-end">
                <button
                  type="button"
                  onClick={() => setActivePublication(pub)}
                  className="rounded-lg border border-[#0B1120]/20 px-4 py-2 text-xs font-medium text-[#0B1120] hover:border-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-[#F8FAFC] transition-all duration-150 whitespace-nowrap cursor-pointer"
                >
                  View Publication
                </button>
                <a
                  href={pub.referenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open bibliographic record for ${pub.title} in new tab`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:text-[#0B1120] whitespace-nowrap"
                >
                  <span>Catalog</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      {/* Publication Dossier Modal */}
      <AnimatePresence>
        {activePublication && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="publication-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-[#0B1120]/60 backdrop-blur-xs"
              onClick={() => setActivePublication(null)}
            />
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#0B1120]/15 bg-[#F4F6FA] p-5 sm:p-9 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#0B1120]/10 pb-5">
                <div className="min-w-0">
                  <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#1D4ED8] tabular-nums">
                    {activePublication.category} · {activePublication.year}
                  </p>
                  <h3
                    id="publication-modal-title"
                    className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#0B1120]"
                  >
                    {activePublication.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePublication(null)}
                  aria-label="Close publication details"
                  className="flex h-11 w-11 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg border border-[#0B1120]/15 bg-white text-[#1E293B] hover:bg-[#E6EBF3] transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <dl className="mt-6 grid grid-cols-1 gap-4 border-b border-[#0B1120]/10 pb-6 sm:grid-cols-2 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#526071]">Authors</dt>
                  <dd className="mt-1 font-medium text-[#1E293B]">{activePublication.authors}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#526071]">
                    Publisher / Venue
                  </dt>
                  <dd className="mt-1 font-medium text-[#1E293B]">{activePublication.venue}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#526071]">
                    {activePublication.identifierLabel}
                  </dt>
                  <dd className="mt-1 font-mono text-[#1D4ED8] tabular-nums">
                    {activePublication.identifierValue}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#526071]">
                    Publication Status
                  </dt>
                  <dd className="mt-1 text-[#1E293B]">Peer-Reviewed Academic Record</dd>
                </div>
              </dl>

              <div className="mt-6">
                <p className="text-xs uppercase tracking-wider text-[#526071]">Scope &amp; Summary</p>
                <p className="mt-2 text-sm leading-relaxed text-[#1E293B]/90">
                  {activePublication.abstract}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={activePublication.referenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-xs font-medium text-[#F8FAFC] hover:bg-[#0B1120] transition-colors"
                >
                  <span>Open Bibliographic Lookup</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setActivePublication(null)}
                  className="rounded-lg border border-[#0B1120]/20 bg-white px-5 py-2.5 text-xs font-medium text-[#1E293B] hover:bg-[#E6EBF3] transition-colors cursor-pointer"
                >
                  Close Dossier
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
