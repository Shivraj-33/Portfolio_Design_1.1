import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { profileData } from '../data/profile';
import { EditorialImage } from './EditorialImage';

export function AboutSection() {
  return (
    <section className="border-b border-[#263F35]/12 bg-[#F7F5F0] py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Visual Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <figure>
              <div className="border border-[#263F35]/15 p-2 bg-white">
                <EditorialImage
                  src="/src/assets/images/academic_library_archive_1796142246102.jpg"
                  alt="Commerce and finance academic reading room representing scholarly research heritage"
                  aspectClass="aspect-[4/3]"
                />
              </div>
              <figcaption className="mt-3 text-xs italic font-serif text-[#68717C]">
                Scholarly Stewardship — Finance, Banking &amp; Management Education Archive
              </figcaption>
            </figure>
          </motion.div>

          {/* Right Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#263F35]">
              About Me
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#14243A] sm:text-4xl leading-tight">
              {profileData.aboutHeading}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#25282D]/90 max-w-2xl">
              <p className="editorial-dropcap">{profileData.aboutSummary[0]}</p>
              <p>{profileData.aboutSummary[1]}</p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#263F35]/12 pt-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#68717C]">
                  Academic Philosophy
                </p>
                <p className="mt-2 font-serif text-base italic text-[#14243A] leading-relaxed">
                  &ldquo;{profileData.teachingPhilosophy.quote}&rdquo;
                </p>
              </div>
              <div>
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#68717C]">
                  Core Research Interests
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#25282D]/85">
                  Banking &amp; Finance · Financial Management · Direct Taxation · Accountancy · Foreign Trade · Wealth-Tech Literacy
                </p>
              </div>
            </div>

            <div className="mt-8">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 border border-[#263F35] px-5 py-2.5 text-sm font-medium text-[#263F35] hover:bg-[#263F35] hover:text-[#F7F5F0] transition-colors whitespace-nowrap"
              >
                <span>Read Full Biography</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
