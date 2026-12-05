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
        className={`relative w-full overflow-hidden border border-[#263F35]/20 bg-[#14243A] ${
          variant === 'hero' ? 'aspect-[4/5] max-h-[540px]' : 'aspect-[4/5]'
        }`}
      >
        {hasError ? (
          <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center text-[#F7F5F0]">
            <User className="h-10 w-10 text-[#B69A65] mb-4" strokeWidth={1.5} />
            <p className="font-serif text-xl font-medium">{profileData.fullName}</p>
            <p className="mt-2 text-xs text-[#F7F5F0]/75">{profileData.primaryDesignation}</p>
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

      <figcaption className="mt-3 flex items-center justify-between text-xs text-[#68717C]">
        <span>{caption}</span>
        <span className="font-mono text-[11px] text-[#68717C]/80">
          {profileData.primaryInstitution.split('(')[0].trim()}
        </span>
      </figcaption>
    </figure>
  );
}
