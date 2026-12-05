import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { profileData } from '../data/profile';
import { EditorialImage } from './EditorialImage';
import { TiltSurface } from './MotionPrimitives';

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="border-b border-[#0B1120]/10 bg-[#F4F6FA] py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Visual Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <figure>
              <TiltSurface
                maxTilt={4}
                roundedClass="rounded-2xl"
                className="rounded-2xl border border-[#0B1120]/10 bg-white p-2.5 shadow-[0_20px_42px_-26px_rgba(11,17,32,0.28)]"
              >
                <EditorialImage
                  src="/src/assets/images/academic_library_archive_1796142246102.jpg"
                  alt="Commerce and finance academic reading room representing scholarly research heritage"
                  aspectClass="aspect-[4/3]"
                />
              </TiltSurface>
              <figcaption className="mt-3.5 px-1 text-xs italic font-serif text-[#526071]">
                Fig. 01 — Scholarly Stewardship, Finance &amp; Management Education Archive
              </figcaption>
            </figure>
          </motion.div>

          {/* Right Narrative Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#1D4ED8]">
              01. Executive Profile
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#0B1120] sm:text-4xl leading-tight">
              {profileData.aboutHeading}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#1E293B]/90 max-w-2xl">
              <p className="editorial-dropcap">{profileData.aboutSummary[0]}</p>
              <p>{profileData.aboutSummary[1]}</p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#0B1120]/10 pt-6 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#526071]">
                  Academic Philosophy
                </p>
                <p className="mt-2 font-serif text-base italic text-[#0B1120] leading-relaxed">
                  &ldquo;{profileData.teachingPhilosophy.quote}&rdquo;
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#526071]">
                  Core Research Interests
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#1E293B]/85">
                  Banking &amp; Finance · Financial Management · Direct Taxation · Accountancy · Foreign Trade · Wealth-Tech Literacy
                </p>
              </div>
            </div>

            <div className="mt-8">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 rounded-lg border border-[#1D4ED8] px-5 py-2.5 text-sm font-medium text-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-[#F8FAFC] transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <span>Read Full Biography</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
