import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, FileText } from 'lucide-react';
import { profileData } from '../data/profile';
import { PortraitFrame } from './PortraitFrame';
import { useCvModal } from './CvPreviewModal';

export function HeroSection() {
  const { openCvModal } = useCvModal();

  return (
    <section className="relative overflow-hidden border-b border-[#263F35]/12 bg-[#F7F5F0]">
      <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#263F35]">
              {profileData.kicker}
            </p>

            <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-[#14243A] sm:text-5xl lg:text-[3.35rem] leading-[1.09]">
              {profileData.fullName}
            </h1>

            <div className="mt-5 space-y-1.5 border-t border-[#263F35]/15 pt-5">
              <p className="text-base sm:text-lg font-medium text-[#263F35]">
                {profileData.primaryDesignation}
              </p>
              <p className="text-sm text-[#68717C]">
                {profileData.primaryInstitution} · {profileData.institutionLocation}
              </p>
              <p className="text-sm text-[#68717C]">{profileData.secondaryDesignation}</p>
            </div>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#25282D]/85">
              {profileData.heroSummary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2.5 bg-[#263F35] px-6 py-3 text-sm font-medium text-[#F7F5F0] transition-colors duration-150 hover:bg-[#14243A] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A65]"
              >
                <span>Explore My Profile</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={openCvModal}
                className="inline-flex items-center gap-2 border border-[#263F35]/30 bg-white px-6 py-3 text-sm font-medium text-[#14243A] transition-colors duration-150 hover:border-[#263F35] hover:bg-[#FBF9F5] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263F35]"
              >
                <FileText className="h-4 w-4 text-[#263F35]" aria-hidden="true" />
                <span>Preview &amp; Download CV</span>
              </button>
            </div>
          </motion.div>

          {/* Right Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -top-3 bottom-3 left-3 hidden border border-[#B69A65]/45 sm:block"
              />
              <div className="relative bg-[#F7F5F0]">
                <PortraitFrame variant="hero" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
