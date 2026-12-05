import { ReactNode } from 'react';

interface PageBannerProps {
  kicker: string;
  title: string;
  subtitle: string;
  meta?: string;
  children?: ReactNode;
}

export function PageBanner({ kicker, title, subtitle, meta, children }: PageBannerProps) {
  return (
    <section className="border-b border-[#263F35]/12 bg-[#FBF9F5] pt-14 pb-12 sm:pt-20 sm:pb-16">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#263F35]">
              {kicker}
            </p>
            <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#14243A] sm:text-4xl lg:text-5xl leading-[1.12]">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-[#68717C]">
              {subtitle}
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            {meta && (
              <p className="text-xs font-mono text-[#68717C] tabular-nums">{meta}</p>
            )}
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
