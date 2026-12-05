import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { ProfileHighlights } from '../components/ProfileHighlights';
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
      <AboutSection />

      {/* Section 5: Academic Journey */}
      <section className="border-b border-[#263F35]/12 bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#263F35]">
                Academic Qualifications
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#14243A] sm:text-4xl">
                Academic Journey &amp; Degrees
              </h2>
            </div>
            <Link
              to="/academic-journey"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#263F35] hover:text-[#14243A] transition-colors whitespace-nowrap"
            >
              <span>Full Academic Journey</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <EducationTimeline limit={3} />
        </div>
      </section>

      {/* Section 6: Leadership & Experience */}
      <section className="border-b border-[#263F35]/12 bg-[#F7F5F0] py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#263F35]">
                Executive &amp; Institutional Roles
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#14243A] sm:text-4xl">
                Leadership &amp; Governance
              </h2>
            </div>
            <Link
              to="/leadership"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#263F35] hover:text-[#14243A] transition-colors whitespace-nowrap"
            >
              <span>Explore Leadership</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <CareerTimeline />
        </div>
      </section>

      {/* Section 7: Research & Expertise */}
      <section className="border-b border-[#263F35]/12 bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#263F35]">
                Scholarship &amp; Subject Expertise
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#14243A] sm:text-4xl">
                Research &amp; Domain Focus
              </h2>
            </div>
            <Link
              to="/research"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#263F35] hover:text-[#14243A] transition-colors whitespace-nowrap"
            >
              <span>Research &amp; Supervision</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ResearchSection />
        </div>
      </section>

      {/* Section 8: Publications Archive */}
      <section className="border-b border-[#263F35]/12 bg-[#F7F5F0] py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#263F35]">
                Books, Textbooks &amp; Papers
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#14243A] sm:text-4xl">
                Selected Publications Archive
              </h2>
            </div>
            <Link
              to="/publications"
              className="inline-flex items-center gap-2 border border-[#263F35] px-5 py-2.5 text-sm font-medium text-[#263F35] hover:bg-[#263F35] hover:text-[#F7F5F0] transition-colors whitespace-nowrap"
            >
              <span>View All Publications</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <PublicationList isPreview limit={4} />
        </div>
      </section>

      {/* Section 9: Ph.D. Guidance & Research Supervision */}
      <section className="border-b border-[#263F35]/12 bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#263F35]">
              Doctoral Mentorship
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#14243A] sm:text-4xl">
              Ph.D. Guidance &amp; Research Supervision
            </h2>
          </div>
          <GuidanceSection />
        </div>
      </section>

      {/* Section 10: Awards & Achievements */}
      <section className="border-b border-[#263F35]/12 bg-[#F7F5F0] py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#263F35]">
                Honors &amp; Institutional Service
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#14243A] sm:text-4xl">
                Recognitions &amp; Achievements
              </h2>
            </div>
            <Link
              to="/achievements"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#263F35] hover:text-[#14243A] transition-colors whitespace-nowrap"
            >
              <span>All Achievements</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <AchievementGrid limit={3} />
        </div>
      </section>

      {/* Section 11: Academic Activities Gallery */}
      <section className="border-b border-[#263F35]/12 bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#263F35]">
                Conferences, Seminars &amp; Academic Life
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#14243A] sm:text-4xl">
                Academic Activities Gallery
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#263F35] hover:text-[#14243A] transition-colors whitespace-nowrap"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <EventGallery showFilters={false} />
        </div>
      </section>

      {/* Section 12: Contact & Professional Connections */}
      <section className="bg-[#F7F5F0] py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#263F35]">
              Academic Correspondence
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#14243A] sm:text-4xl">
              Contact &amp; Professional Connections
            </h2>
          </div>
          <ContactSection />
        </div>
      </section>
    </>
  );
}
