import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, FileText } from 'lucide-react';
import { profileData } from '../data/profile';
import { PortraitFrame } from './PortraitFrame';
import { useCvModal } from './CvPreviewModal';
import { TiltSurface } from './MotionPrimitives';

export function HeroSection() {
  const { openCvModal } = useCvModal();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const frameParallaxY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[#0B1120]/10 bg-[#F4F6FA]"
    >
      {/* Subtle architectural drafting dot matrix */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.36]"
        style={{
          backgroundImage: 'radial-gradient(rgba(11, 17, 32, 0.14) 0.75px, transparent 0.75px)',
          backgroundSize: '26px 26px',
        }}
      />

      <div className="relative mx-auto max-w-[1280px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Typography */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs font-medium tracking-[0.2em] uppercase text-[#1D4ED8]"
            >
              {profileData.kicker}
            </motion.p>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 font-serif text-4xl font-semibold tracking-tight text-[#0B1120] sm:text-5xl lg:text-[3.75rem] leading-[1.06]"
            >
              {profileData.fullName}
            </motion.h1>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 grid grid-cols-1 gap-3 border-y border-[#0B1120]/12 py-5 sm:grid-cols-2 sm:gap-6"
            >
              <div>
                <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#526071]">
                  Executive Appointment
                </p>
                <p className="mt-1 text-sm sm:text-base font-semibold text-[#1D4ED8]">
                  {profileData.primaryDesignation}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#526071]">
                  Institution &amp; Mandate
                </p>
                <p className="mt-1 text-sm text-[#1E293B]">
                  {profileData.primaryInstitution} · {profileData.institutionLocation}
                </p>
                <p className="mt-0.5 text-xs text-[#526071]">{profileData.secondaryDesignation}</p>
              </div>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-xl text-base sm:text-[1.0625rem] leading-relaxed text-[#1E293B]/85"
            >
              {profileData.heroSummary}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/about"
                className="group inline-flex items-center gap-2.5 rounded-lg bg-[#1D4ED8] px-6 py-3.5 text-sm font-medium text-[#F8FAFC] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#0B1120] hover:shadow-lg whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9]"
              >
                <span>Explore Profile</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <button
                type="button"
                onClick={openCvModal}
                className="group inline-flex items-center gap-2 rounded-lg border border-[#0B1120]/18 bg-white px-6 py-3.5 text-sm font-medium text-[#0B1120] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#1D4ED8] hover:bg-[#F8FAFC] hover:shadow-sm whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <FileText
                  className="h-4 w-4 text-[#1D4ED8] transition-transform duration-150 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span>Preview &amp; Download CV</span>
              </button>
            </motion.div>
          </motion.div>

          {/* Right Portrait Gallery Frame */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative">
              <motion.div
                aria-hidden="true"
                style={prefersReducedMotion ? undefined : { y: frameParallaxY }}
                className="pointer-events-none absolute -bottom-4 -right-4 top-4 left-4 hidden rounded-2xl border border-[#0284C7]/45 bg-[#E6EBF3]/60 sm:block"
              />
              <TiltSurface
                maxTilt={4}
                roundedClass="rounded-2xl"
                className="relative bg-white p-2.5 shadow-[0_24px_48px_-26px_rgba(11,17,32,0.32)] border border-[#0B1120]/10 rounded-2xl"
              >
                <PortraitFrame variant="hero" />
              </TiltSurface>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
