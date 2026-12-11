import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { academicEvents, type AcademicEventItem, type EventCategory } from '../data/events';
import { EditorialImage } from './EditorialImage';
import { TiltSurface } from './MotionPrimitives';

interface EventGalleryProps {
  showFilters?: boolean;
}

const categories: EventCategory[] = [
  'All',
  'Conferences',
  'Seminars & FDPs',
  'Publications',
  'Institutional Events',
];

export function EventGallery({ showFilters = true }: EventGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const visibleEvents =
    selectedCategory === 'All'
      ? academicEvents
      : academicEvents.filter((item) => item.category === selectedCategory);

  const activeItem: AcademicEventItem | null =
    lightboxIndex !== null ? visibleEvents[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleEvents.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleEvents.length) % visibleEvents.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visibleEvents.length]);

  return (
    <div>
      {showFilters && (
        <div
          role="tablist"
          aria-label="Filter academic gallery by activity category"
          className="mb-8 flex flex-wrap items-center gap-1 rounded-xl bg-[#E6EBF3] p-1 w-fit"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`relative rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'text-[#F8FAFC]' : 'text-[#526071] hover:text-[#0B1120]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="gallery-active-tab"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-lg bg-[#1D4ED8]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {visibleEvents.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={showFilters ? { opacity: 1, y: 0 } : undefined}
            whileInView={showFilters ? undefined : { opacity: 1, y: 0 }}
            viewport={showFilters ? undefined : { once: true, amount: 'some' }}
            transition={{ duration: 0.36, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
            className={idx === 0 && visibleEvents.length % 2 === 1 ? 'md:col-span-2' : ''}
          >
            <TiltSurface maxTilt={3.5} roundedClass="rounded-2xl" className="h-full">
              <figure className="group h-full rounded-2xl border border-[#0B1120]/10 bg-white p-4 sm:p-5 transition-colors duration-200 hover:border-[#1D4ED8]/30">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-xl"
                  aria-label={`Inspect ${item.title} in lightbox`}
                >
                  <div className="overflow-hidden rounded-xl">
                    <EditorialImage
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      aspectClass={
                        idx === 0 && visibleEvents.length % 2 === 1
                          ? 'aspect-[16/9]'
                          : 'aspect-[4/3]'
                      }
                      className="group-hover:scale-[1.025] transition-transform duration-500"
                    />
                  </div>
                  <figcaption className="mt-4 px-1">
                    <p className="text-xs font-mono text-[#1D4ED8] tabular-nums">
                      {item.category} <span aria-hidden="true">·</span> {item.dateLabel}
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#0B1120] group-hover:text-[#1D4ED8] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#526071]">
                      {item.description}
                    </p>
                    <p className="mt-3 font-serif text-xs italic text-[#526071]/90">
                      {item.caption}
                    </p>
                  </figcaption>
                </button>
              </figure>
            </TiltSurface>
          </motion.div>
        ))}
      </div>

      {/* Keyboard-Accessible Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-[#0B1120]/85 backdrop-blur-xs"
              onClick={() => setLightboxIndex(null)}
            />
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#F8FAFC]/15 bg-[#F4F6FA] p-5 sm:p-7 shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-mono text-[#1D4ED8]">
                    {activeItem.category} · {activeItem.location}
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0B1120]">
                    {activeItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="flex h-11 w-11 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg border border-[#0B1120]/15 bg-white text-[#0B1120] hover:bg-[#E6EBF3] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <EditorialImage
                src={activeItem.imageUrl}
                alt={activeItem.imageAlt}
                aspectClass="aspect-[16/10]"
              />

              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-[#526071] max-w-xl">{activeItem.description}</p>
                {visibleEvents.length > 1 && (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (prev) =>
                            prev === null
                              ? 0
                              : (prev - 1 + visibleEvents.length) % visibleEvents.length
                        )
                      }
                      aria-label="Previous plate"
                      className="flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-[#0B1120]/20 bg-white text-[#0B1120] hover:bg-[#E6EBF3] cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((prev) =>
                          prev === null ? 0 : (prev + 1) % visibleEvents.length
                        )
                      }
                      aria-label="Next plate"
                      className="flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-[#0B1120]/20 bg-white text-[#0B1120] hover:bg-[#E6EBF3] cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
