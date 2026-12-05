import { motion } from 'motion/react';
import { educationTimeline } from '../data/education';

interface EducationTimelineProps {
  limit?: number;
}

export function EducationTimeline({ limit }: EducationTimelineProps) {
  const items = limit ? educationTimeline.slice(0, limit) : educationTimeline;

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute bottom-2 left-[11px] top-2 w-px bg-[#263F35]/20"
      />
      <ol className="space-y-8">
        {items.map((item, idx) => (
          <motion.li
            key={item.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
            className="relative pl-10"
          >
            <span
              aria-hidden="true"
              className="absolute left-1.5 top-2 h-3 w-3 rotate-45 border border-[#263F35] bg-[#F7F5F0]"
            />
            <div className="border border-[#263F35]/12 bg-white p-6 sm:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-xl font-semibold text-[#14243A]">
                  {item.degree}
                </h3>
                <span className="font-mono text-xs text-[#263F35] tabular-nums">
                  {item.period}
                </span>
              </div>

              <p className="mt-1.5 text-sm font-medium text-[#68717C]">
                {item.specialization} <span aria-hidden="true">·</span> {item.institution}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#25282D]/85 max-w-3xl">
                {item.description}
              </p>

              {item.milestones.length > 0 && (
                <ul className="mt-4 space-y-1.5 border-t border-[#263F35]/10 pt-3.5 text-xs text-[#68717C]">
                  {item.milestones.map((milestone) => (
                    <li key={milestone} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-[#B69A65]">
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
