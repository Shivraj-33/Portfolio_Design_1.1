import { PageBanner } from '../components/PageBanner';
import { ResearchSection } from '../components/ResearchSection';
import { GuidanceSection } from '../components/GuidanceSection';

export function Research() {
  return (
    <>
      <PageBanner
        kicker="Inquiry & Doctoral Supervision"
        title="Research & Ph.D. Guidance"
        subtitle="Scholarly investigation in Banking, Financial Management, Direct Taxation, Wealth-Tech Literacy, and Doctoral Research Mentorship."
        meta="12 Doctoral Scholars · 4 Research Domains"
      />

      <section className="border-b border-[#0B1120]/10 bg-[#F4F6FA] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#1D4ED8]">
              Subject Expertise
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1120]">
              Core Research Domains &amp; Collaborative Themes
            </h2>
          </div>
          <ResearchSection animateImmediately />
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#1D4ED8]">
              University Supervision Registry
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1120]">
              Doctoral Guidance: Completed &amp; Ongoing
            </h2>
          </div>
          <GuidanceSection />
        </div>
      </section>
    </>
  );
}
