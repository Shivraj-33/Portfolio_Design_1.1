import { profileData } from '../data/profile';

export function ProfileHighlights() {
  return (
    <section
      aria-label="Academic Highlights"
      className="border-b border-[#263F35]/12 bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 divide-y divide-[#263F35]/12 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {profileData.highlights.map((item, idx) => (
            <div
              key={item.label}
              className={`py-7 sm:px-6 ${idx === 0 ? 'lg:pl-0' : ''} ${
                idx === profileData.highlights.length - 1 ? 'lg:pr-0' : ''
              }`}
            >
              <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#68717C]">
                {item.label}
              </p>
              <p className="mt-2 font-serif text-xl font-semibold text-[#14243A] tabular-nums">
                {item.value}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#68717C]">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
