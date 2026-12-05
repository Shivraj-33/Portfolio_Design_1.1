import { motion } from 'motion/react';
import { leadershipExperience } from '../data/experience';

export function CareerTimeline() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute bottom-2 left-[11px] top-2 w-px bg-[#14243A]/20"
      />
      <ol className="space-y-8">
        {leadershipExperience.map((role, idx) => (
          <motion.li
            key={role.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="relative pl-10"
          >
            <span
              aria-hidden="true"
              className="absolute left-1.5 top-2 h-3 w-3 bg-[#263F35]"
            />
            <article className="border border-[#263F35]/12 bg-[#FBF9F5] p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#263F35]/10 pb-4">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#14243A]">
                    {role.position}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#263F35]">
                    {role.organization} <span aria-hidden="true">·</span> {role.location}
                  </p>
                </div>
                <span className="font-mono text-xs text-[#68717C] tabular-nums">
                  {role.duration}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#68717C]">
                    Key Responsibilities
                  </p>
                  <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#25282D]/85">
                    {role.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#B69A65]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5 lg:border-l lg:border-[#263F35]/10 lg:pl-6">
                  <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#68717C]">
                    Institutional Impact
                  </p>
                  <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#25282D]/85">
                    {role.contributions.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span aria-hidden="true" className="text-[#263F35]">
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
