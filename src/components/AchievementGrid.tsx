import { motion, useReducedMotion } from 'motion/react';
import { achievementsList } from '../data/achievements';
import { TiltSurface } from './MotionPrimitives';

interface AchievementGridProps {
  limit?: number;
}

export function AchievementGrid({ limit }: AchievementGridProps) {
  const items = limit ? achievementsList.slice(0, limit) : achievementsList;
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item, idx) => (
        <motion.div
          key={item.id}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.42, delay: idx * 0.045, ease: [0.16, 1, 0.3, 1] }}
        >
          <TiltSurface maxTilt={4.5} roundedClass="rounded-xl" className="h-full">
            <article className="flex h-full flex-col justify-between rounded-xl border border-[#0B1120]/10 bg-white p-6 sm:p-7 transition-colors duration-200 hover:border-[#1D4ED8]/30">
              <div>
                <p className="text-xs font-mono text-[#1D4ED8] tabular-nums">
                  {item.category} <span aria-hidden="true">·</span> {item.year}
                </p>
                <h3 className="mt-3 font-serif text-xl font-semibold text-[#0B1120] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#526071]">
                  {item.description}
                </p>
              </div>

              <p className="mt-6 border-t border-[#0B1120]/8 pt-4 text-xs font-medium text-[#1E293B]/80">
                {item.institution}
              </p>
            </article>
          </TiltSurface>
        </motion.div>
      ))}
    </div>
  );
}
