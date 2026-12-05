import { PageBanner } from '../components/PageBanner';
import { EducationTimeline } from '../components/EducationTimeline';
import { professionalDevelopment } from '../data/education';
import { TiltSurface } from '../components/MotionPrimitives';

export function AcademicJourney() {
  return (
    <>
      <PageBanner
        kicker="Qualifications & Training"
        title="Academic Journey"
        subtitle="Chronological progression across commerce, management, research methodology, and doctoral scholarship in Banking and Finance."
        meta="Ph.D. · M.Phil. · M.B.A. · M.Com. · B.Com."
      />

      <section className="border-b border-[#0B1120]/10 bg-[#F4F6FA] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#1D4ED8]">
              Chronological Record
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1120]">
              Academic Degrees &amp; Qualifications
            </h2>
          </div>
          <EducationTimeline />
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#1D4ED8]">
              Continuous Academic Service
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1120]">
              Professional Development &amp; Quality Assurance
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {professionalDevelopment.map((item) => (
              <TiltSurface key={item.id} maxTilt={4} roundedClass="rounded-xl">
                <article className="h-full rounded-xl border border-[#0B1120]/10 bg-[#F4F6FA]/65 p-6 sm:p-7">
                  <p className="text-xs font-mono text-[#1D4ED8]">{item.category}</p>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#0B1120]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#526071]">{item.body}</p>
                </article>
              </TiltSurface>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
