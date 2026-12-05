import { motion, useReducedMotion } from 'motion/react';
import { profileData } from '../data/profile';
import { AnimatedMetricValue } from './MotionPrimitives';

export function ProfileHighlights() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Academic Highlights"
      className="border-b border-[#0B1120]/10 bg-white"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 divide-y divide-[#0B1120]/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {profileData.highlights.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.42, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative py-8 sm:px-7 transition-colors duration-200 hover:bg-[#F4F6FA]/75 ${
                idx === 0 ? 'lg:pl-0' : ''
              } ${idx === profileData.highlights.length - 1 ? 'lg:pr-0' : ''}`}
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-[2.5px] w-0 bg-[#1D4ED8] transition-all duration-300 group-hover:w-full"
              />
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#526071]">
                  {item.label}
                </p>
                <span className="font-mono text-[11px] text-[#0369A1] tabular-nums">
                  0{idx + 1}
                </span>
              </div>
              <p className="mt-3 font-serif text-2xl sm:text-[1.65rem] font-semibold tracking-tight text-[#0B1120] tabular-nums">
                <AnimatedMetricValue value={item.value} />
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#526071]">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
