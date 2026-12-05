import { motion } from 'motion/react';
import { achievementsList } from '../data/achievements';

interface AchievementGridProps {
  limit?: number;
}

export function AchievementGrid({ limit }: AchievementGridProps) {
  const items = limit ? achievementsList.slice(0, limit) : achievementsList;

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item, idx) => (
        <motion.article
          key={item.id}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between border border-[#263F35]/12 bg-white p-6 sm:p-7"
        >
          <div>
            <p className="text-xs font-mono text-[#263F35] tabular-nums">
              {item.category} <span aria-hidden="true">·</span> {item.year}
            </p>
            <h3 className="mt-2.5 font-serif text-xl font-semibold text-[#14243A] leading-snug">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#68717C]">
              {item.description}
            </p>
          </div>

          <p className="mt-6 border-t border-[#263F35]/10 pt-4 text-xs font-medium text-[#25282D]/80">
            {item.institution}
          </p>
        </motion.article>
      ))}
    </div>
  );
}
