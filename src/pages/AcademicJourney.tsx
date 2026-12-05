import { PageBanner } from '../components/PageBanner';
import { EducationTimeline } from '../components/EducationTimeline';
import { professionalDevelopment } from '../data/education';

export function AcademicJourney() {
  return (
    <>
      <PageBanner
        kicker="Qualifications & Training"
        title="Academic Journey"
        subtitle="Chronological progression across commerce, management, research methodology, and doctoral scholarship in Banking and Finance."
        meta="Ph.D. · M.Phil. · M.B.A. · M.Com. · B.Com."
      />

      <section className="border-b border-[#263F35]/12 bg-[#F7F5F0] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#263F35]">
              Chronological Record
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#14243A]">
              Academic Degrees &amp; Qualifications
            </h2>
          </div>
          <EducationTimeline />
        </div>
      </section>

      <section className="bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#263F35]">
              Continuous Academic Service
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#14243A]">
              Professional Development &amp; Quality Assurance
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {professionalDevelopment.map((item) => (
              <article
                key={item.id}
                className="border border-[#263F35]/12 bg-[#FBF9F5] p-6 sm:p-7"
              >
                <p className="text-xs font-mono text-[#263F35]">{item.category}</p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#14243A]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#68717C]">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
