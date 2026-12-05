import { motion } from 'motion/react';
import { profileData } from '../data/profile';

export function ResearchSection() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {profileData.researchDomains.map((domain, index) => (
        <motion.article
          key={domain.title}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between border border-[#263F35]/12 bg-white p-6 sm:p-8"
        >
          <div>
            <p className="font-mono text-xs text-[#B69A65] tabular-nums">
              0{index + 1}. Research Domain
            </p>
            <h3 className="mt-2 font-serif text-xl font-semibold text-[#14243A]">
              {domain.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#68717C]">
              {domain.summary}
            </p>
          </div>

          <p className="mt-6 border-t border-[#263F35]/10 pt-4 text-xs font-medium text-[#263F35]">
            {domain.focusAreas.join(' · ')}
          </p>
        </motion.article>
      ))}
    </div>
  );
}
