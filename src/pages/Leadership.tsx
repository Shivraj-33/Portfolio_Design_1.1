import { PageBanner } from '../components/PageBanner';
import { CareerTimeline } from '../components/CareerTimeline';
import { TiltSurface } from '../components/MotionPrimitives';

const institutionalPillars = [
  {
    number: '01',
    title: 'Directorate & Institutional Strategy',
    description:
      'Guiding academic operations, faculty mentoring, student placement readiness, and industry advisory engagement.',
  },
  {
    number: '02',
    title: 'Quality Council & Accreditation',
    description:
      'Chairing the Institutional Quality Council to align curriculum documentation, research metrics, and student progression with national benchmarks.',
  },
  {
    number: '03',
    title: 'Doctoral & Examination Governance',
    description:
      'Serving as Ph.D. Selection Committee Chairperson, Subject Expert, Paper Setter, and Moderator upholding academic standards.',
  },
];

export function Leadership() {
  return (
    <>
      <PageBanner
        kicker="Governance & Administration"
        title="Institutional Leadership"
        subtitle="Executive academic directorship, quality council stewardship, and university doctoral committee governance."
        meta="14+ Years Executive Academic Leadership"
      />

      <section className="border-b border-[#0B1120]/10 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {institutionalPillars.map((pillar) => (
              <TiltSurface key={pillar.number} maxTilt={4} roundedClass="rounded-xl">
                <article className="h-full rounded-xl border border-[#0B1120]/10 bg-[#F4F6FA]/65 p-6 sm:p-7">
                  <p className="font-mono text-xs text-[#0369A1] tabular-nums">
                    {pillar.number}. Governance Pillar
                  </p>
                  <h2 className="mt-2 font-serif text-xl font-semibold text-[#0B1120]">
                    {pillar.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#526071]">
                    {pillar.description}
                  </p>
                </article>
              </TiltSurface>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F4F6FA] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#1D4ED8]">
              Executive Timeline
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1120]">
              Senior Academic &amp; Administrative Mandates
            </h2>
          </div>
          <CareerTimeline />
        </div>
      </section>
    </>
  );
}
