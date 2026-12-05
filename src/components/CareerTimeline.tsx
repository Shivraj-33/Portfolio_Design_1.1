import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { leadershipExperience } from '../data/experience';

export function CareerTimeline() {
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
          className="absolute bottom-2 left-[11px] top-2 w-px origin-top bg-[#1D4ED8]"
        />
      )}
      <ol className="space-y-6">
        {leadershipExperience.map((role, idx) => (
          <motion.li
            key={role.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.42, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="group relative pl-10"
          >
            <span
              aria-hidden="true"
              className="absolute left-1.5 top-6 h-3 w-3 rounded-xs bg-[#1D4ED8] transition-transform duration-200 group-hover:scale-125 group-hover:bg-[#0284C7]"
            />
            <article className="rounded-xl border border-[#0B1120]/10 bg-white p-6 sm:p-8 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-[#1D4ED8]/30 group-hover:shadow-[0_14px_32px_-18px_rgba(11,17,32,0.22)]">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#0B1120]/8 pb-4">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0B1120]">
                    {role.position}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#1D4ED8]">
                    {role.organization} <span aria-hidden="true">·</span> {role.location}
                  </p>
                </div>
                <span className="font-mono text-xs text-[#526071] tabular-nums">
                  {role.duration}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#526071]">
                    Key Responsibilities
                  </p>
                  <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#1E293B]/85">
                    {role.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0284C7]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5 lg:border-l lg:border-[#0B1120]/10 lg:pl-6">
                  <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#526071]">
                    Institutional Impact
                  </p>
                  <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#1E293B]/85">
                    {role.contributions.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span aria-hidden="true" className="text-[#1D4ED8]">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
