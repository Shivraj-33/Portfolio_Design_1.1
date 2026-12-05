import { Link } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { PortraitFrame } from '../components/PortraitFrame';
import { useCvModal } from '../components/CvPreviewModal';
import { profileData } from '../data/profile';
import { TiltSurface } from '../components/MotionPrimitives';

export function About() {
  const { openCvModal } = useCvModal();

  return (
    <>
      <PageBanner
        kicker="Profile & Biography"
        title={profileData.fullName}
        subtitle={`${profileData.primaryDesignation} at ${profileData.primaryInstitution}, ${profileData.secondaryDesignation}, and Author.`}
        meta="B.Com · M.Com · MBA · M.Phil · Ph.D."
      />

      <section className="border-b border-[#0B1120]/10 bg-[#F4F6FA] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <TiltSurface
                maxTilt={4}
                roundedClass="rounded-2xl"
                className="rounded-2xl border border-[#0B1120]/10 bg-white p-2.5 shadow-[0_20px_42px_-26px_rgba(11,17,32,0.28)]"
              >
                <PortraitFrame variant="about" />
              </TiltSurface>
              <div className="rounded-2xl border border-[#0B1120]/10 bg-white p-6">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#1D4ED8]">
                  Quick Dossier
                </p>
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="text-xs text-[#526071]">Current Institutional Role</dt>
                    <dd className="font-medium text-[#0B1120]">
                      {profileData.primaryDesignation}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#526071]">Institution</dt>
                    <dd className="text-[#1E293B]">{profileData.primaryInstitution}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#526071]">Research Governance</dt>
                    <dd className="text-[#1E293B]">{profileData.secondaryDesignation}</dd>
                  </div>
                </dl>
                <button
                  type="button"
                  onClick={openCvModal}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2.5 text-xs font-medium text-[#F4F6FA] hover:bg-[#0B1120] transition-colors cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Preview &amp; Download CV</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-10">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#1D4ED8]">
                  Professional Biography
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1120]">
                  {profileData.aboutHeading}
                </h2>
                <div className="mt-6 space-y-5 text-base leading-relaxed text-[#1E293B]/90 max-w-2xl">
                  {profileData.aboutSummary.map((paragraph, i) => (
                    <p key={i} className={i === 0 ? 'editorial-dropcap' : undefined}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* Teaching & Leadership Philosophies */}
              <div className="grid grid-cols-1 gap-6 border-t border-[#0B1120]/10 pt-8 sm:grid-cols-2">
                <TiltSurface maxTilt={3.5} roundedClass="rounded-xl">
                  <article className="h-full rounded-xl border border-[#0B1120]/10 bg-white p-6">
                    <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#1D4ED8]">
                      Teaching Philosophy
                    </p>
                    <h3 className="mt-2 font-serif text-xl font-semibold text-[#0B1120]">
                      {profileData.teachingPhilosophy.title}
                    </h3>
                    <blockquote className="mt-3 font-serif text-sm italic text-[#0B1120]/90 border-y border-[#0284C7]/40 py-3">
                      &ldquo;{profileData.teachingPhilosophy.quote}&rdquo;
                    </blockquote>
                    <p className="mt-3 text-sm leading-relaxed text-[#526071]">
                      {profileData.teachingPhilosophy.body}
                    </p>
                  </article>
                </TiltSurface>

                <TiltSurface maxTilt={3.5} roundedClass="rounded-xl">
                  <article className="h-full rounded-xl border border-[#0B1120]/10 bg-white p-6">
                    <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#1D4ED8]">
                      Leadership Philosophy
                    </p>
                    <h3 className="mt-2 font-serif text-xl font-semibold text-[#0B1120]">
                      {profileData.leadershipPhilosophy.title}
                    </h3>
                    <blockquote className="mt-3 font-serif text-sm italic text-[#0B1120]/90 border-y border-[#0284C7]/40 py-3">
                      &ldquo;{profileData.leadershipPhilosophy.quote}&rdquo;
                    </blockquote>
                    <p className="mt-3 text-sm leading-relaxed text-[#526071]">
                      {profileData.leadershipPhilosophy.body}
                    </p>
                  </article>
                </TiltSurface>
              </div>

              <div className="flex flex-wrap gap-4 border-t border-[#0B1120]/10 pt-8">
                <Link
                  to="/academic-journey"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-medium text-[#F4F6FA] hover:bg-[#0B1120] transition-colors"
                >
                  <span>View Academic Journey</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/publications"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#0B1120]/20 bg-white px-5 py-2.5 text-sm font-medium text-[#0B1120] hover:border-[#1D4ED8] transition-colors"
                >
                  <span>Browse Publications</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
