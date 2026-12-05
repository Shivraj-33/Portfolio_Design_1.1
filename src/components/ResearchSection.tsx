import { motion, useReducedMotion } from 'motion/react';
import { profileData } from '../data/profile';
import { TiltSurface } from './MotionPrimitives';

interface ResearchSectionProps {
  animateImmediately?: boolean;
}

export function ResearchSection({ animateImmediately = false }: ResearchSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {profileData.researchDomains.map((domain, index) => (
        <motion.div
          key={domain.title}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={animateImmediately ? { opacity: 1, y: 0 } : undefined}
          whileInView={animateImmediately ? undefined : { opacity: 1, y: 0 }}
          viewport={animateImmediately ? undefined : { once: true, amount: 'some' }}
          transition={{ duration: 0.36, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
        >
          <TiltSurface maxTilt={4} roundedClass="rounded-xl" className="h-full">
            <article className="group flex h-full flex-col justify-between rounded-xl border border-[#0B1120]/10 bg-[#F4F6FA]/65 p-6 sm:p-8 transition-colors duration-200 hover:border-[#1D4ED8]/30 hover:bg-white">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-xs text-[#0369A1] tabular-nums">
                    0{index + 1}. Research Domain
                  </p>
                  <span
                    aria-hidden="true"
                    className="h-px w-10 bg-[#0B1120]/15 transition-all duration-300 group-hover:w-16 group-hover:bg-[#1D4ED8]"
                  />
                </div>
                <h3 className="mt-3 font-serif text-xl sm:text-2xl font-semibold text-[#0B1120]">
                  {domain.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#526071]">
                  {domain.summary}
                </p>
              </div>

              <p className="mt-6 border-t border-[#0B1120]/10 pt-4 text-xs font-medium text-[#1D4ED8]">
                {domain.focusAreas.join(' · ')}
              </p>
            </article>
          </TiltSurface>
        </motion.div>
      ))}
    </div>
  );
}
