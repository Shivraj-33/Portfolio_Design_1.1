import { phdGuidanceRecords } from '../data/experience';

export function GuidanceSection() {
  const completed = phdGuidanceRecords.filter((item) => item.status === 'Completed');
  const ongoing = phdGuidanceRecords.filter((item) => item.status === 'Ongoing');

  return (
    <div className="space-y-8">
      <div className="border border-[#263F35]/15 bg-[#14243A] p-6 sm:p-8 text-[#F7F5F0]">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#B69A65]">
              Faculty of Commerce &amp; Management · Approved Ph.D. Guide
            </p>
            <h3 className="mt-2 font-serif text-2xl font-semibold">
              Doctoral Research Supervision &amp; Mentorship
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#F7F5F0]/80 max-w-2xl">
              Supervising doctoral dissertations across Banking &amp; Finance, Accountancy,
              Financial Management, and Foreign Trade, fostering rigorous empirical inquiry and
              peer-reviewed scholarly publishing.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-xs uppercase tracking-wider text-[#B69A65]">Authorized Domains</p>
            <p className="mt-1.5 text-sm text-[#F7F5F0]/90">
              Banking &amp; Finance · Accountancy · Financial Management · Foreign Trade
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Completed Supervision */}
        <section aria-labelledby="completed-guidance-heading">
          <div className="flex items-baseline justify-between border-b border-[#263F35]/15 pb-3">
            <h4
              id="completed-guidance-heading"
              className="font-serif text-xl font-semibold text-[#14243A]"
            >
              Completed Ph.D. Guidance
            </h4>
            <span className="font-mono text-xs text-[#263F35] tabular-nums">
              {completed.length} Awarded
            </span>
          </div>

          <div className="mt-4 space-y-4">
            {completed.map((item) => (
              <article
                key={item.id}
                className="border border-[#263F35]/12 bg-white p-5 sm:p-6"
              >
                <p className="text-xs font-mono text-[#263F35] tabular-nums">
                  Completed · {item.researchArea} · {item.yearOrStage}
                </p>
                <h5 className="mt-2 font-serif text-lg font-semibold text-[#14243A]">
                  {item.topic}
                </h5>
                <p className="mt-2 text-xs text-[#68717C]">
                  {item.scholarName} · {item.university}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Ongoing Supervision */}
        <section aria-labelledby="ongoing-guidance-heading">
          <div className="flex items-baseline justify-between border-b border-[#263F35]/15 pb-3">
            <h4
              id="ongoing-guidance-heading"
              className="font-serif text-xl font-semibold text-[#14243A]"
            >
              Ongoing Doctoral Supervision
            </h4>
            <span className="font-mono text-xs text-[#68717C] tabular-nums">
              {ongoing.length} In Progress
            </span>
          </div>

          <div className="mt-4 space-y-4">
            {ongoing.map((item) => (
              <article
                key={item.id}
                className="border border-[#263F35]/12 bg-[#FBF9F5] p-5 sm:p-6"
              >
                <p className="text-xs font-mono text-[#68717C] tabular-nums">
                  Ongoing · {item.researchArea} · {item.yearOrStage}
                </p>
                <h5 className="mt-2 font-serif text-lg font-semibold text-[#14243A]">
                  {item.topic}
                </h5>
                <p className="mt-2 text-xs text-[#68717C]">
                  {item.scholarName} · {item.university}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
