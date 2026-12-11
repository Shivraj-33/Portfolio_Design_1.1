import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Mail } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { ProfileHighlights } from '../components/ProfileHighlights';
import { EditorialMarquee, EditorialReveal, TiltSurface } from '../components/MotionPrimitives';
import { AboutSection } from '../components/AboutSection';
import { useCvModal } from '../components/CvPreviewModal';
import { profileData } from '../data/profile';
import { educationTimeline } from '../data/education';
import { leadershipExperience, phdGuidanceRecords } from '../data/experience';
import { publicationsCatalog } from '../data/publications';
import { achievementsList } from '../data/achievements';
import { academicEvents } from '../data/events';

export function Home() {
  const { openCvModal } = useCvModal();

  const flagshipPublications = publicationsCatalog.slice(0, 2);
  const completedScholarsCount = phdGuidanceRecords.filter(
    (scholar) => scholar.status === 'Completed'
  ).length;
  const ongoingScholarsCount = phdGuidanceRecords.filter(
    (scholar) => scholar.status === 'Ongoing'
  ).length;

  const curatedPillars = [
    {
      index: '01',
      label: 'Academic Journey',
      headline: educationTimeline[0]?.degree ?? 'Doctor of Philosophy (Ph.D.)',
      detail: `${educationTimeline.length} verified commerce & management degrees from B.Com. through Ph.D. in Banking & Finance.`,
      to: '/academic-journey',
      cta: 'View Qualifications',
    },
    {
      index: '02',
      label: 'Leadership & Governance',
      headline: 'Director & Quality Council Chair',
      detail: `${leadershipExperience.length} senior academic & accreditation mandates across institutional stewardship and university boards.`,
      to: '/leadership',
      cta: 'Explore Leadership',
    },
    {
      index: '03',
      label: 'Honors & Recognition',
      headline: achievementsList[0]?.title ?? 'Distinguished Educator Award',
      detail: `${achievementsList.length} national awards, quality citations, editorial advisory boards, and academic fellowships.`,
      to: '/achievements',
      cta: 'View Achievements',
    },
    {
      index: '04',
      label: 'Academic Gallery',
      headline: 'Symposia, Seminars & Book Launches',
      detail: `${academicEvents.length} curated editorial plates capturing academic conferences, faculty colloquia, and senate reviews.`,
      to: '/gallery',
      cta: 'Open Gallery',
    },
  ];

  return (
    <>
      <HeroSection />
      <ProfileHighlights />
      <EditorialMarquee />
      <AboutSection />

      {/* Curated Executive Overview & Portfolio Directory */}
      <section className="border-b border-[#0B1120]/10 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#1D4ED8]">
                02. Curated Portfolio Overview
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1120] sm:text-4xl">
                Scholarship, Supervision &amp; Institutional Impact
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#526071]">
              Explore highlights below or visit each dedicated section for complete timelines,
              searchable catalogs, and doctoral records.
            </p>
          </div>

          {/* Lead Asymmetric Spotlight: Flagship Books + Research Supervision */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <EditorialReveal className="lg:col-span-7">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#0B1120]/10 bg-[#F4F6FA]/75 p-6 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0B1120]/10 pb-4">
                    <div>
                      <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#1D4ED8]">
                        Selected Publications
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-semibold text-[#0B1120]">
                        Flagship Volumes &amp; Research
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-[#0369A1] tabular-nums">
                      {publicationsCatalog.length} Cataloged Works
                    </span>
                  </div>

                  <div className="mt-5 divide-y divide-[#0B1120]/10">
                    {flagshipPublications.map((pub) => (
                      <article key={pub.id} className="py-4 first:pt-1 last:pb-1">
                        <p className="font-mono text-xs text-[#1D4ED8] tabular-nums">
                          {pub.year} <span aria-hidden="true">·</span> {pub.category}{' '}
                          <span aria-hidden="true">·</span> {pub.identifierLabel}:{' '}
                          {pub.identifierValue}
                        </p>
                        <h4 className="mt-1.5 font-serif text-lg sm:text-xl font-semibold text-[#0B1120]">
                          {pub.title}
                        </h4>
                        <p className="mt-1 text-sm text-[#526071]">
                          {pub.authors} <span aria-hidden="true">·</span> {pub.venue}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#0B1120]/10 pt-5">
                  <p className="text-xs text-[#526071]">
                    Includes peer-reviewed textbooks, journal articles &amp; proceedings
                  </p>
                  <Link
                    to="/publications"
                    className="group inline-flex items-center gap-2 rounded-lg border border-[#1D4ED8] bg-white px-4 py-2 text-xs font-medium text-[#1D4ED8] transition-colors hover:bg-[#1D4ED8] hover:text-[#F8FAFC] whitespace-nowrap shrink-0"
                  >
                    <span>Browse All Publications</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.06} className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#38BDF8]/20 bg-[#0B1120] p-6 sm:p-8 text-[#F8FAFC] shadow-[0_24px_48px_-28px_rgba(11,17,32,0.45)]">
                <div>
                  <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#60A5FA]">
                    Research &amp; Ph.D. Mentorship
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#F8FAFC]">
                    Approved Doctoral Research Guide
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F8FAFC]/80">
                    Supervising empirical doctoral dissertations across{' '}
                    {profileData.researchDomains.length} core domains:{' '}
                    {profileData.researchDomains.map((d) => d.title).join(', ')}.
                  </p>

                  <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-[#F8FAFC]/15 py-4">
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.14em] text-[#60A5FA]">
                        Research Domains
                      </dt>
                      <dd className="mt-1 font-serif text-2xl font-semibold text-[#F8FAFC] tabular-nums">
                        {profileData.researchDomains.length} Focus Areas
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.14em] text-[#60A5FA]">
                        Featured Scholars
                      </dt>
                      <dd className="mt-1 font-serif text-2xl font-semibold text-[#F8FAFC] tabular-nums">
                        {completedScholarsCount} Awarded · {ongoingScholarsCount} Active
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6">
                  <Link
                    to="/research"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-3 text-xs font-medium text-[#F8FAFC] transition-colors hover:bg-[#1E3A8A] whitespace-nowrap"
                  >
                    <span>Explore Research &amp; Ph.D. Guidance</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </EditorialReveal>
          </div>

          {/* 4-Pillar Curated Navigation Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {curatedPillars.map((pillar, idx) => (
              <EditorialReveal key={pillar.to} delay={idx * 0.04}>
                <TiltSurface maxTilt={4} roundedClass="rounded-xl" className="h-full">
                  <article className="group flex h-full flex-col justify-between rounded-xl border border-[#0B1120]/10 bg-[#F4F6FA]/65 p-6 transition-colors duration-200 hover:border-[#1D4ED8]/35 hover:bg-white">
                    <div>
                      <p className="font-mono text-xs text-[#0369A1] tabular-nums">
                        {pillar.index}. {pillar.label}
                      </p>
                      <h3 className="mt-2.5 font-serif text-xl font-semibold text-[#0B1120] leading-snug">
                        {pillar.headline}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#526071]">
                        {pillar.detail}
                      </p>
                    </div>

                    <Link
                      to={pillar.to}
                      className="mt-6 inline-flex items-center gap-2 border-t border-[#0B1120]/10 pt-4 text-xs font-medium text-[#1D4ED8] transition-colors group-hover:text-[#0B1120] whitespace-nowrap"
                    >
                      <span>{pillar.cta}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </article>
                </TiltSurface>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Streamlined Academic Correspondence Callout */}
      <section className="bg-[#F4F6FA] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <EditorialReveal>
            <div className="rounded-2xl border border-[#0B1120]/10 bg-white p-7 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#1D4ED8]">
                    03. Academic &amp; Institutional Correspondence
                  </p>
                  <h2 className="mt-2.5 font-serif text-2xl sm:text-3xl font-semibold text-[#0B1120]">
                    Collaborations, Keynotes &amp; Doctoral Inquiries
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#526071]">
                    Available for university doctoral advisory boards, institutional accreditation
                    reviews, academic publishing collaborations, and executive keynotes.
                  </p>
                  <p className="mt-4 font-mono text-xs text-[#1E293B] break-words">
                    {profileData.primaryInstitution} · {profileData.institutionLocation} ·{' '}
                    <span className="text-[#1D4ED8]">{profileData.contact.officialEmail.value}</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3.5 lg:col-span-5 lg:justify-end">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-3 text-sm font-medium text-[#F8FAFC] transition-colors hover:bg-[#0B1120] whitespace-nowrap shrink-0"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Open Contact Form</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>

                  <button
                    type="button"
                    onClick={openCvModal}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#0B1120]/18 bg-[#F4F6FA] px-5 py-3 text-sm font-medium text-[#0B1120] transition-colors hover:border-[#1D4ED8] hover:bg-white whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <FileText className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                    <span>Preview &amp; Download CV</span>
                  </button>
                </div>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>
    </>
  );
}
