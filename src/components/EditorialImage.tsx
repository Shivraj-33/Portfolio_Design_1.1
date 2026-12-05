import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  priority = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`${aspectClass} ${className} relative flex flex-col items-center justify-center rounded-xl bg-[#E6EBF3] border border-[#0B1120]/10 p-6 text-center`}
        role="img"
        aria-label={alt}
      >
        <BookOpen className="h-7 w-7 text-[#1D4ED8]/60 mb-3" strokeWidth={1.5} />
        <p className="font-serif text-sm text-[#1D4ED8] max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} overflow-hidden rounded-xl bg-[#E6EBF3] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setHasError(true)}
        className="h-full w-full object-cover transition-transform duration-500 ease-out"
      />
    </div>
  );
}
