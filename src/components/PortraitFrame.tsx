import { useState } from 'react';
import { User } from 'lucide-react';
import { profileData } from '../data/profile';

interface PortraitFrameProps {
  caption?: string;
  variant?: 'hero' | 'about';
}

export function PortraitFrame({
  caption = profileData.portraitCaption,
  variant = 'hero',
}: PortraitFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="relative w-full">
      <div
        className={`relative w-full overflow-hidden rounded-xl bg-[#0B1120] ${
          variant === 'hero' ? 'aspect-[4/5] max-h-[520px]' : 'aspect-[4/5]'
        }`}
      >
        {hasError ? (
          <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center text-[#F8FAFC]">
            <User className="h-10 w-10 text-[#38BDF8] mb-4" strokeWidth={1.5} />
            <p className="font-serif text-xl font-medium">{profileData.fullName}</p>
            <p className="mt-2 text-xs text-[#F8FAFC]/75">{profileData.primaryDesignation}</p>
          </div>
        ) : (
          <img
            src={profileData.portraitUrl}
            alt={profileData.portraitAlt}
            referrerPolicy="no-referrer"
            loading="eager"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover object-top"
          />
        )}
      </div>

      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-1 pb-1 text-xs text-[#526071]">
        <span>{caption}</span>
        <span className="font-mono text-[11px] text-[#1D4ED8] shrink-0">
          {profileData.primaryInstitution.split('(')[0].trim()}
        </span>
      </figcaption>
    </figure>
  );
}
