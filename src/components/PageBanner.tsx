import { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface PageBannerProps {
  kicker: string;
  title: string;
  subtitle: string;
  meta?: string;
  children?: ReactNode;
}

export function PageBanner({ kicker, title, subtitle, meta, children }: PageBannerProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-[#0B1120]/10 bg-[#F4F6FA] pt-14 pb-12 sm:pt-20 sm:pb-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.28]"
        style={{
          backgroundImage: 'radial-gradient(rgba(11, 17, 32, 0.14) 0.75px, transparent 0.75px)',
          backgroundSize: '26px 26px',
        }}
      />
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#1D4ED8]">
              {kicker}
            </p>
            <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#0B1120] sm:text-4xl lg:text-5xl leading-[1.1]">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-[#526071]">
              {subtitle}
            </p>
          </motion.div>
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 lg:text-right"
          >
            {meta && (
              <p className="inline-block border-b border-[#0284C7]/45 pb-1.5 text-xs font-mono text-[#0B1120]/75 tabular-nums">
                {meta}
              </p>
            )}
            {children}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
