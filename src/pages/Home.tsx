import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { ProfileHighlights } from '../components/ProfileHighlights';
import { EditorialMarquee } from '../components/MotionPrimitives';
import { AboutSection } from '../components/AboutSection';
import { EducationTimeline } from '../components/EducationTimeline';
import { CareerTimeline } from '../components/CareerTimeline';
import { ResearchSection } from '../components/ResearchSection';
import { PublicationList } from '../components/PublicationList';
import { GuidanceSection } from '../components/GuidanceSection';
import { AchievementGrid } from '../components/AchievementGrid';
import { EventGallery } from '../components/EventGallery';
import { ContactSection } from '../components/ContactSection';

export function Home() {
  return (
    <>
      <HeroSection />
      <ProfileHighlights />
      <EditorialMarquee />
      <AboutSection />

      {/* Chapter 02: Asymmetric Sticky-Rail Academic Journey */}
      <section className="border-b border-[#0B1120]/10 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#1D4ED8]">
                02. Academic Qualifications
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#0B1120] sm:text-4xl leading-tight">
                Academic Journey &amp; Degrees
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#526071]">
                Chronological progression from foundational commerce studies through postgraduate
                management and doctoral scholarship in Banking and Finance.
              </p>
              <Link
                to="/academic-journey"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#1D4ED8] hover:text-[#0B1120] transition-colors whitespace-nowrap"
              >
                <span>Full Academic Journey</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
            <div className="lg:col-span-8">
              <EducationTimeline limit={3} />
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 03: Asymmetric Sticky-Rail Leadership & Governance */}
      <section className="border-b border-[#0B1120]/10 bg-[#F4F6FA] py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#1D4ED8]">
                03. Executive &amp; Institutional Roles
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#0B1120] sm:text-4xl leading-tight">
                Leadership &amp; Governance
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#526071]">
                Stewarding institutional quality benchmarks, accreditation frameworks, and
                university doctoral selection committees.
              </p>
              <Link
                to="/leadership"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#1D4ED8] hover:text-[#0B1120] transition-colors whitespace-nowrap"
              >
                <span>Explore Leadership</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
            <div className="lg:col-span-8">
              <CareerTimeline />
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 04: Research & Expertise Bento */}
      <section className="border-b border-[#0B1120]/10 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#1D4ED8]">
                04. Scholarship &amp; Subject Expertise
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1120] sm:text-4xl">
                Research &amp; Domain Focus
              </h2>
            </div>
            <Link
              to="/research"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#1D4ED8] hover:text-[#0B1120] transition-colors whitespace-nowrap"
            >
              <span>Research &amp; Supervision</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
          <ResearchSection />
        </div>
      </section>

      {/* Chapter 05: Publications Archive */}
      <section className="border-b border-[#0B1120]/10 bg-[#F4F6FA] py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#1D4ED8]">
                05. Books, Textbooks &amp; Papers
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1120] sm:text-4xl">
                Selected Publications Archive
              </h2>
            </div>
            <Link
              to="/publications"
              className="group inline-flex items-center gap-2 rounded-lg border border-[#1D4ED8] px-5 py-2.5 text-sm font-medium text-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-[#F4F6FA] transition-colors whitespace-nowrap"
            >
              <span>View All Publications</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
          <PublicationList isPreview limit={4} />
        </div>
      </section>

      {/* Chapter 06: Ph.D. Guidance & Research Supervision */}
      <section className="border-b border-[#0B1120]/10 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#1D4ED8]">
              06. Doctoral Mentorship
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1120] sm:text-4xl">
              Ph.D. Guidance &amp; Research Supervision
            </h2>
          </div>
          <GuidanceSection />
        </div>
      </section>

      {/* Chapter 07: Awards & Achievements */}
      <section className="border-b border-[#0B1120]/10 bg-[#F4F6FA] py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#1D4ED8]">
                07. Honors &amp; Institutional Service
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1120] sm:text-4xl">
                Recognitions &amp; Achievements
              </h2>
            </div>
            <Link
              to="/achievements"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#1D4ED8] hover:text-[#0B1120] transition-colors whitespace-nowrap"
            >
              <span>All Achievements</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
          <AchievementGrid limit={3} />
        </div>
      </section>

      {/* Chapter 08: Academic Activities Gallery */}
      <section className="border-b border-[#0B1120]/10 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#1D4ED8]">
                08. Conferences, Seminars &amp; Academic Life
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1120] sm:text-4xl">
                Academic Activities Gallery
              </h2>
            </div>
            <Link
              to="/gallery"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#1D4ED8] hover:text-[#0B1120] transition-colors whitespace-nowrap"
            >
              <span>Open Full Gallery</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
          <EventGallery showFilters={false} />
        </div>
      </section>

      {/* Chapter 09: Contact & Professional Connections */}
      <section className="bg-[#F4F6FA] py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#1D4ED8]">
              09. Academic Correspondence
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1120] sm:text-4xl">
              Contact &amp; Professional Connections
            </h2>
          </div>
          <ContactSection />
        </div>
      </section>
    </>
  );
}
