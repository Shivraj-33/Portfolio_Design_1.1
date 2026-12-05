import { Link } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { PortraitFrame } from '../components/PortraitFrame';
import { useCvModal } from '../components/CvPreviewModal';
import { profileData } from '../data/profile';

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

      <section className="border-b border-[#263F35]/12 bg-[#F7F5F0] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <PortraitFrame variant="about" />
              <div className="mt-6 border border-[#263F35]/12 bg-white p-6">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#263F35]">
                  Quick Dossier
                </p>
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="text-xs text-[#68717C]">Current Institutional Role</dt>
                    <dd className="font-medium text-[#14243A]">
                      {profileData.primaryDesignation}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#68717C]">Institution</dt>
                    <dd className="text-[#25282D]">{profileData.primaryInstitution}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#68717C]">Research Governance</dt>
                    <dd className="text-[#25282D]">{profileData.secondaryDesignation}</dd>
                  </div>
                </dl>
                <button
                  type="button"
                  onClick={openCvModal}
                  className="mt-6 flex w-full items-center justify-center gap-2 bg-[#263F35] px-4 py-2.5 text-xs font-medium text-[#F7F5F0] hover:bg-[#14243A] transition-colors cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Preview &amp; Print CV</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-10">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#263F35]">
                  Professional Biography
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#14243A]">
                  {profileData.aboutHeading}
                </h2>
                <div className="mt-6 space-y-5 text-base leading-relaxed text-[#25282D]/90 max-w-2xl">
                  {profileData.aboutSummary.map((paragraph, i) => (
                    <p key={i} className={i === 0 ? 'editorial-dropcap' : undefined}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* Teaching & Leadership Philosophies */}
              <div className="grid grid-cols-1 gap-6 border-t border-[#263F35]/12 pt-8 sm:grid-cols-2">
                <article className="border border-[#263F35]/12 bg-white p-6">
                  <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#263F35]">
                    Teaching Philosophy
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#14243A]">
                    {profileData.teachingPhilosophy.title}
                  </h3>
                  <blockquote className="mt-3 font-serif text-sm italic text-[#14243A]/90 border-y border-[#B69A65]/35 py-3">
                    &ldquo;{profileData.teachingPhilosophy.quote}&rdquo;
                  </blockquote>
                  <p className="mt-3 text-sm leading-relaxed text-[#68717C]">
                    {profileData.teachingPhilosophy.body}
                  </p>
                </article>

                <article className="border border-[#263F35]/12 bg-white p-6">
                  <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#263F35]">
                    Leadership Philosophy
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#14243A]">
                    {profileData.leadershipPhilosophy.title}
                  </h3>
                  <blockquote className="mt-3 font-serif text-sm italic text-[#14243A]/90 border-y border-[#B69A65]/35 py-3">
                    &ldquo;{profileData.leadershipPhilosophy.quote}&rdquo;
                  </blockquote>
                  <p className="mt-3 text-sm leading-relaxed text-[#68717C]">
                    {profileData.leadershipPhilosophy.body}
                  </p>
                </article>
              </div>

              <div className="flex flex-wrap gap-4 border-t border-[#263F35]/12 pt-8">
                <Link
                  to="/academic-journey"
                  className="inline-flex items-center gap-2 bg-[#263F35] px-5 py-2.5 text-sm font-medium text-[#F7F5F0] hover:bg-[#14243A] transition-colors"
                >
                  <span>View Academic Journey</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/publications"
                  className="inline-flex items-center gap-2 border border-[#263F35]/30 bg-white px-5 py-2.5 text-sm font-medium text-[#14243A] hover:border-[#263F35] transition-colors"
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
