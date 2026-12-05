import { useEffect, useMemo, useState } from 'react';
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
        <div className="mb-8 flex flex-col gap-4 border-b border-[#263F35]/12 pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter publications by category"
            className="flex flex-wrap items-center gap-1 bg-[#EDE9E0] p-1"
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
                  className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#263F35] text-[#F7F5F0]'
                      : 'text-[#68717C] hover:text-[#14243A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            <div className="relative w-full sm:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#68717C]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, publisher, ISBN..."
                aria-label="Search publications by title, author, publisher, or ISBN"
                className="w-full border border-[#263F35]/20 bg-white py-2 pl-9 pr-3 text-sm text-[#25282D] placeholder:text-[#68717C]/75 focus:border-[#263F35] focus:outline-none"
              />
            </div>
            <span className="hidden sm:inline font-mono text-xs text-[#68717C] tabular-nums whitespace-nowrap">
              {filteredPublications.length} {filteredPublications.length === 1 ? 'entry' : 'entries'}
            </span>
          </div>
        </div>
      )}

      {filteredPublications.length === 0 ? (
        <div className="border border-[#263F35]/12 bg-white p-10 text-center">
          <p className="font-serif text-lg text-[#14243A]">
            No publications matched your filter criteria.
          </p>
          <p className="mt-2 text-sm text-[#68717C]">
            Clear the search term or select &ldquo;All Works&rdquo; to browse the complete archive.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="mt-5 border border-[#263F35] px-4 py-2 text-xs font-medium text-[#263F35] hover:bg-[#263F35] hover:text-[#F7F5F0] transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="divide-y divide-[#263F35]/12 border-y border-[#263F35]/12 bg-white">
          {filteredPublications.map((pub) => (
            <article
              key={pub.id}
              className="grid grid-cols-1 gap-4 p-6 transition-colors hover:bg-[#FBF9F5] sm:p-7 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-2">
                <p className="font-mono text-sm font-medium text-[#263F35] tabular-nums">
                  {pub.year}
                </p>
                <p className="mt-0.5 text-xs uppercase tracking-wider text-[#68717C]">
                  {pub.category}
                </p>
              </div>

              <div className="lg:col-span-7">
                <h3 className="font-serif text-xl font-semibold text-[#14243A]">
                  {pub.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#25282D]/85">{pub.authors}</p>
                <p className="mt-1.5 text-xs text-[#68717C] font-mono tabular-nums">
                  {pub.venue} <span aria-hidden="true">·</span> {pub.identifierLabel}:{' '}
                  {pub.identifierValue}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 lg:col-span-3 lg:justify-end">
                <button
                  type="button"
                  onClick={() => setActivePublication(pub)}
                  className="border border-[#263F35]/30 px-4 py-2 text-xs font-medium text-[#14243A] hover:border-[#263F35] hover:bg-[#263F35] hover:text-[#F7F5F0] transition-colors whitespace-nowrap cursor-pointer"
                >
                  View Publication
                </button>
                <a
                  href={pub.referenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open bibliographic record for ${pub.title} in new tab`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#263F35] hover:text-[#14243A] whitespace-nowrap"
                >
                  <span>Catalog</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Publication Dossier Modal */}
      {activePublication && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="publication-modal-title"
        >
          <div
            className="fixed inset-0 bg-[#14243A]/55 backdrop-blur-[1px]"
            onClick={() => setActivePublication(null)}
          />
          <div className="relative z-10 w-full max-w-2xl border border-[#263F35]/20 bg-[#F7F5F0] p-6 sm:p-9 shadow-xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#263F35]/12 pb-5">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#263F35] tabular-nums">
                  {activePublication.category} · {activePublication.year}
                </p>
                <h3
                  id="publication-modal-title"
                  className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#14243A]"
                >
                  {activePublication.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePublication(null)}
                aria-label="Close publication details"
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#263F35]/20 text-[#25282D] hover:bg-[#EDE9E0] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <dl className="mt-6 grid grid-cols-1 gap-4 border-b border-[#263F35]/12 pb-6 sm:grid-cols-2 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-wider text-[#68717C]">Authors</dt>
                <dd className="mt-1 font-medium text-[#25282D]">{activePublication.authors}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-[#68717C]">
                  Publisher / Venue
                </dt>
                <dd className="mt-1 font-medium text-[#25282D]">{activePublication.venue}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-[#68717C]">
                  {activePublication.identifierLabel}
                </dt>
                <dd className="mt-1 font-mono text-[#263F35] tabular-nums">
                  {activePublication.identifierValue}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-[#68717C]">
                  Publication Status
                </dt>
                <dd className="mt-1 text-[#25282D]">Peer-Reviewed Academic Record</dd>
              </div>
            </dl>

            <div className="mt-6">
              <p className="text-xs uppercase tracking-wider text-[#68717C]">Scope &amp; Summary</p>
              <p className="mt-2 text-sm leading-relaxed text-[#25282D]/90">
                {activePublication.abstract}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <a
                href={activePublication.referenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#263F35] px-5 py-2.5 text-xs font-medium text-[#F7F5F0] hover:bg-[#14243A] transition-colors"
              >
                <span>Open Bibliographic Lookup</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setActivePublication(null)}
                className="border border-[#263F35]/25 px-5 py-2.5 text-xs font-medium text-[#25282D] hover:bg-white transition-colors cursor-pointer"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
