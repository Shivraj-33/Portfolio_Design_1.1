import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { educationTimeline } from '../data/education';

interface EducationTimelineProps {
  limit?: number;
}

export function EducationTimeline({ limit }: EducationTimelineProps) {
  const items = limit ? educationTimeline.slice(0, limit) : educationTimeline;
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 60%'],
  });
  const spineScaleY = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  return (
    <div ref={containerRef} className="relative">
      <div
        aria-hidden="true"
        className="absolute bottom-2 left-[11px] top-2 w-px bg-[#0B1120]/12"
      />
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleY: spineScaleY }}
          className="absolute bottom-2 left-[11px] top-2 w-px origin-top bg-[#0284C7]"
        />
      )}
      <ol className="space-y-6">
        {items.map((item, idx) => (
          <motion.li
            key={item.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.42, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="group relative pl-10"
          >
            <span
              aria-hidden="true"
              className="absolute left-1.5 top-6 h-3 w-3 rotate-45 rounded-[2px] border border-[#1D4ED8] bg-[#F4F6FA] transition-colors duration-200 group-hover:bg-[#0284C7]"
            />
            <div className="rounded-xl border border-[#0B1120]/10 bg-white p-6 sm:p-7 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-[#1D4ED8]/30 group-hover:shadow-[0_14px_30px_-18px_rgba(11,17,32,0.22)]">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-xl font-semibold text-[#0B1120]">
                  {item.degree}
                </h3>
                <span className="font-mono text-xs text-[#1D4ED8] tabular-nums">
                  {item.period}
                </span>
              </div>

              <p className="mt-1.5 text-sm font-medium text-[#526071]">
                {item.specialization} <span aria-hidden="true">·</span> {item.institution}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#1E293B]/85 max-w-3xl">
                {item.description}
              </p>

              {item.milestones.length > 0 && (
                <ul className="mt-4 space-y-1.5 border-t border-[#0B1120]/8 pt-3.5 text-xs text-[#526071]">
                  {item.milestones.map((milestone) => (
                    <li key={milestone} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-[#0284C7]">
                        —
                      </span>
                      <span>{milestone}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
