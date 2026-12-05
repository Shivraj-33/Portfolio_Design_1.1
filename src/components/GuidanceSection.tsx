import { motion, useReducedMotion } from 'motion/react';
import { phdGuidanceRecords } from '../data/experience';
import { EditorialReveal } from './MotionPrimitives';

export function GuidanceSection() {
  const completed = phdGuidanceRecords.filter((item) => item.status === 'Completed');
  const ongoing = phdGuidanceRecords.filter((item) => item.status === 'Ongoing');
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="space-y-8">
      <EditorialReveal>
        <div className="rounded-2xl border border-[#38BDF8]/20 bg-[#0B1120] p-7 sm:p-10 text-[#F8FAFC] shadow-[0_24px_48px_-28px_rgba(11,17,32,0.45)]">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#60A5FA]">
                Faculty of Commerce &amp; Management · Approved Ph.D. Guide
              </p>
              <h3 className="mt-2.5 font-serif text-2xl sm:text-3xl font-semibold">
                Doctoral Research Supervision &amp; Mentorship
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F8FAFC]/80 max-w-2xl">
                Supervising doctoral dissertations across Banking &amp; Finance, Accountancy,
                Financial Management, and Foreign Trade, fostering rigorous empirical inquiry and
                peer-reviewed scholarly publishing.
              </p>
            </div>
            <div className="lg:col-span-4 lg:border-l lg:border-[#F8FAFC]/15 lg:pl-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#60A5FA]">
                Authorized Domains
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#F8FAFC]/90">
                Banking &amp; Finance · Accountancy · Financial Management · Foreign Trade
              </p>
            </div>
          </div>
        </div>
      </EditorialReveal>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Completed Supervision */}
        <section aria-labelledby="completed-guidance-heading">
          <div className="flex items-baseline justify-between border-b border-[#0B1120]/12 pb-3">
            <h4
              id="completed-guidance-heading"
              className="font-serif text-xl font-semibold text-[#0B1120]"
            >
              Completed Ph.D. Guidance
            </h4>
            <span className="font-mono text-xs text-[#1D4ED8] tabular-nums">
              {completed.length} Awarded
            </span>
          </div>

          <div className="mt-5 space-y-4">
            {completed.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.38, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl border border-[#0B1120]/10 bg-white p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1D4ED8]/30 hover:shadow-[0_12px_28px_-18px_rgba(11,17,32,0.2)]"
              >
                <p className="text-xs font-mono text-[#1D4ED8] tabular-nums">
                  Completed · {item.researchArea} · {item.yearOrStage}
                </p>
                <h5 className="mt-2 font-serif text-lg font-semibold text-[#0B1120]">
                  {item.topic}
                </h5>
                <p className="mt-2 text-xs text-[#526071]">
                  {item.scholarName} · {item.university}
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Ongoing Supervision */}
        <section aria-labelledby="ongoing-guidance-heading">
          <div className="flex items-baseline justify-between border-b border-[#0B1120]/12 pb-3">
            <h4
              id="ongoing-guidance-heading"
              className="font-serif text-xl font-semibold text-[#0B1120]"
            >
              Ongoing Doctoral Supervision
            </h4>
            <span className="font-mono text-xs text-[#526071] tabular-nums">
              {ongoing.length} In Progress
            </span>
          </div>

          <div className="mt-5 space-y-4">
            {ongoing.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.38, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl border border-[#0B1120]/10 bg-[#F4F6FA]/75 p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1D4ED8]/30 hover:bg-white hover:shadow-[0_12px_28px_-18px_rgba(11,17,32,0.2)]"
              >
                <p className="text-xs font-mono text-[#526071] tabular-nums">
                  Ongoing · {item.researchArea} · {item.yearOrStage}
                </p>
                <h5 className="mt-2 font-serif text-lg font-semibold text-[#0B1120]">
                  {item.topic}
                </h5>
                <p className="mt-2 text-xs text-[#526071]">
                  {item.scholarName} · {item.university}
                </p>
              </motion.article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
